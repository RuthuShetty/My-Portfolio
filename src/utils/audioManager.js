import { AUDIO_CONFIG } from '../config/audioConfig.js';

/**
 * Find exact active audio bounds (trimming leading/trailing digital silence)
 * and snap to nearest zero-crossings so looping has no click or silence gap.
 */
function computeSeamlessLoopBounds(audioBuffer) {
  const sr = audioBuffer.sampleRate;
  const length = audioBuffer.length;
  const ch0 = audioBuffer.getChannelData(0);
  const ch1 = audioBuffer.numberOfChannels > 1 ? audioBuffer.getChannelData(1) : ch0;
  const threshold = 0.002;

  let firstSample = 0;
  for (let i = 0; i < length; i++) {
    if (Math.abs(ch0[i]) > threshold || Math.abs(ch1[i]) > threshold) {
      firstSample = i;
      break;
    }
  }

  let lastSample = length - 1;
  for (let i = length - 1; i > firstSample; i--) {
    if (Math.abs(ch0[i]) > threshold || Math.abs(ch1[i]) > threshold) {
      lastSample = i;
      break;
    }
  }

  // Snap forward/backward slightly to nearest zero-crossing on ch0
  const searchRadius = Math.min(256, Math.floor(sr * 0.006));
  for (let i = firstSample; i < Math.min(length - 1, firstSample + searchRadius); i++) {
    if ((ch0[i] <= 0 && ch0[i + 1] >= 0) || (ch0[i] >= 0 && ch0[i + 1] <= 0)) {
      firstSample = i;
      break;
    }
  }
  for (let i = lastSample; i > Math.max(firstSample + 1, lastSample - searchRadius); i--) {
    if ((ch0[i] <= 0 && ch0[i - 1] >= 0) || (ch0[i] >= 0 && ch0[i - 1] <= 0)) {
      lastSample = i;
      break;
    }
  }

  const loopStart = firstSample / sr;
  const loopEnd = Math.max(loopStart + 0.5, lastSample / sr);
  return { loopStart, loopEnd };
}

class PortfolioAudioManager {
  constructor() {
    this.listeners = new Set();
    this.lastClickAt = 0;
    this.audioCtx = null;

    this.unlockBound = false;
    this._onFirstGesture = this._onFirstGesture.bind(this);
    this._onVisibilityOrShow = this._onVisibilityOrShow.bind(this);

    // Web Audio gapless music state
    this.musicBuffer = null;
    this.musicDecodePromise = null;
    this.musicGain = null;
    this.musicSource = null;
    this.musicStartedAtCtxTime = 0;
    this.musicStartOffset = 0;
    this.loopStartSec = 0;
    this.loopEndSec = 0;
    this.pausedOffset = null;
    this._startingMusic = false;

    const saved = this._loadPreferences();

    this.state = {
      isPlaying: false,
      musicEnabled: saved.musicEnabled,
      musicMuted: saved.musicMuted,
      musicVolume: saved.musicVolume,
      sfxMuted: saved.sfxMuted,
      sfxVolume: saved.sfxVolume,
      musicUnavailable: false,
      sfxUnavailable: false,
      sfxIsPlaceholder: true,
    };

    this.sfxAudio = null;
    this.musicAudio = null;

    if (typeof window !== 'undefined' && typeof Audio !== 'undefined') {
      this._initAudioElements();
    }
  }

  _loadPreferences() {
    const fallback = {
      musicEnabled: true,
      musicMuted: false,
      musicVolume: AUDIO_CONFIG.defaults.musicVolume,
      sfxMuted: false,
      sfxVolume: AUDIO_CONFIG.defaults.sfxVolume,
    };

    if (typeof window === 'undefined' || !window.localStorage) {
      return fallback;
    }

    try {
      const raw = window.localStorage.getItem(AUDIO_CONFIG.storageKey);
      if (!raw) return fallback;
      const parsed = JSON.parse(raw);

      const clamp = (val, def) => {
        const num = Number(val);
        return Number.isFinite(num) ? Math.min(1, Math.max(0, num)) : def;
      };

      let musicEnabled = fallback.musicEnabled;
      if (typeof parsed.musicEnabled === 'boolean') {
        musicEnabled = parsed.musicEnabled;
      } else if (typeof parsed.musicPausedByUser === 'boolean') {
        musicEnabled = !parsed.musicPausedByUser;
      }

      return {
        musicEnabled,
        musicMuted: Boolean(parsed.musicMuted),
        musicVolume: clamp(parsed.musicVolume, fallback.musicVolume),
        sfxMuted: Boolean(parsed.sfxMuted),
        sfxVolume: clamp(parsed.sfxVolume, fallback.sfxVolume),
      };
    } catch {
      return fallback;
    }
  }

  _savePreferences() {
    if (typeof window === 'undefined' || !window.localStorage) return;
    try {
      window.localStorage.setItem(
        AUDIO_CONFIG.storageKey,
        JSON.stringify({
          musicEnabled: this.state.musicEnabled,
          musicMuted: this.state.musicMuted,
          musicVolume: this.state.musicVolume,
          sfxMuted: this.state.sfxMuted,
          sfxVolume: this.state.sfxVolume,
        })
      );
    } catch {
      // Ignore storage restrictions
    }
  }

  _ensureAudioContext() {
    if (typeof window === 'undefined') return null;
    if (!this.audioCtx) {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextClass) return null;
      this.audioCtx = new AudioContextClass();
    }
    if (!this.musicGain && this.audioCtx) {
      this.musicGain = this.audioCtx.createGain();
      this._syncWebAudioGain();
      this.musicGain.connect(this.audioCtx.destination);
    }
    return this.audioCtx;
  }

  _syncWebAudioGain() {
    if (!this.musicGain || !this.audioCtx) return;
    const targetGain = this.state.musicMuted ? 0 : this.state.musicVolume;
    this.musicGain.gain.setValueAtTime(targetGain, this.audioCtx.currentTime);
  }

  async _loadAndDecodeMusicBuffer() {
    if (this.musicBuffer) return this.musicBuffer;
    if (this.musicDecodePromise) return this.musicDecodePromise;

    const ctx = this._ensureAudioContext();
    if (!ctx || typeof fetch !== 'function') return null;

    this.musicDecodePromise = (async () => {
      try {
        const res = await fetch(AUDIO_CONFIG.music.background);
        if (!res.ok) {
          this.state.musicUnavailable = true;
          this._emit();
          return null;
        }
        const arrayBuf = await res.arrayBuffer();
        const decoded = await ctx.decodeAudioData(arrayBuf);
        const { loopStart, loopEnd } = computeSeamlessLoopBounds(decoded);
        this.musicBuffer = decoded;
        this.loopStartSec = loopStart;
        this.loopEndSec = loopEnd;
        return decoded;
      } catch {
        return null;
      }
    })();

    return this.musicDecodePromise;
  }

  _stopWebAudioSource(saveOffset = false) {
    if (!this.musicSource) return;
    try {
      if (saveOffset && this.audioCtx && this.loopEndSec > this.loopStartSec) {
        const elapsed = Math.max(0, this.audioCtx.currentTime - this.musicStartedAtCtxTime);
        const loopSpan = this.loopEndSec - this.loopStartSec;
        const relativeStart = Math.max(0, this.musicStartOffset - this.loopStartSec);
        this.pausedOffset = this.loopStartSec + ((relativeStart + elapsed) % loopSpan);
      }
      this.musicSource.onended = null;
      this.musicSource.stop();
      this.musicSource.disconnect();
    } catch {
      // Ignore already-stopped source
    }
    this.musicSource = null;
  }

  _initAudioElements() {
    // Preload single reusable click SFX audio instance
    try {
      const sfx = new Audio(AUDIO_CONFIG.sfx.buttonClick);
      sfx.preload = 'auto';
      sfx.volume = this.state.sfxVolume;
      sfx.addEventListener('error', () => {
        this.state.sfxUnavailable = true;
        this._emit();
      });
      this.sfxAudio = sfx;
    } catch {
      this.state.sfxUnavailable = true;
    }

    // Initialize single reusable native HTMLAudioElement fallback
    try {
      const music = new Audio(AUDIO_CONFIG.music.background);
      music.loop = true;
      music.preload = 'auto';
      music.volume = this.state.musicVolume;
      music.muted = this.state.musicMuted;
      music.addEventListener('error', () => {
        this.state.musicUnavailable = true;
        this.state.isPlaying = false;
        this._detachUnlockListeners();
        this._emit();
      });
      music.addEventListener('ended', () => {
        if (this.state.isPlaying && this.state.musicEnabled && !this.musicSource) {
          music.currentTime = 0;
          music.play().catch(() => {});
        }
      });
      this.musicAudio = music;
    } catch {
      this.state.musicUnavailable = true;
    }

    this._inspectAssetSize(AUDIO_CONFIG.sfx.buttonClick, 'sfxIsPlaceholder', 'sfxUnavailable');

    window.addEventListener('pageshow', this._onVisibilityOrShow);
    document.addEventListener('visibilitychange', this._onVisibilityOrShow);

    // Attempt autoplay whenever music is enabled in preferences
    if (this.state.musicEnabled) {
      this._attemptAutoplayOrUnlock();
    }
  }

  _onVisibilityOrShow() {
    if (
      document.visibilityState === 'visible' &&
      this.state.musicEnabled &&
      !this.state.isPlaying &&
      !this.state.musicUnavailable
    ) {
      this._attemptAutoplayOrUnlock();
    }
  }

  async _attemptAutoplayOrUnlock() {
    if (!this.state.musicEnabled || this.state.musicUnavailable || this.state.isPlaying) {
      return;
    }
    const started = await this._startMusicPlayback();
    if (!started && this.state.musicEnabled && !this.state.musicUnavailable) {
      this._attachUnlockListeners();
    }
  }

  _attachUnlockListeners() {
    if (this.unlockBound || typeof window === 'undefined') return;
    this.unlockBound = true;
    window.addEventListener('pointerdown', this._onFirstGesture, { capture: true, passive: true });
    window.addEventListener('pointerup', this._onFirstGesture, { capture: true, passive: true });
    window.addEventListener('touchend', this._onFirstGesture, { capture: true, passive: true });
    window.addEventListener('click', this._onFirstGesture, { capture: true, passive: true });
    window.addEventListener('keydown', this._onFirstGesture, { capture: true, passive: true });
  }

  _detachUnlockListeners() {
    if (!this.unlockBound || typeof window === 'undefined') return;
    this.unlockBound = false;
    window.removeEventListener('pointerdown', this._onFirstGesture, { capture: true });
    window.removeEventListener('pointerup', this._onFirstGesture, { capture: true });
    window.removeEventListener('touchend', this._onFirstGesture, { capture: true });
    window.removeEventListener('click', this._onFirstGesture, { capture: true });
    window.removeEventListener('keydown', this._onFirstGesture, { capture: true });
  }

  async _onFirstGesture(e) {
    if (!this.state.musicEnabled) {
      this._detachUnlockListeners();
      return;
    }
    if (e?.target?.closest?.('[data-music-toggle="true"]')) {
      return;
    }

    // If native <audio> started earlier during autoplay, seamlessly upgrade to gapless Web Audio on first gesture
    if (this.state.isPlaying && this.musicSource) {
      this._detachUnlockListeners();
      return;
    }

    const started = await this._startMusicPlayback();
    if (started && (this.musicSource || !this.audioCtx || this.audioCtx.state === 'running')) {
      this._detachUnlockListeners();
    }
  }

  async _inspectAssetSize(url, placeholderKey, unavailableKey) {
    if (typeof fetch !== 'function') return;
    try {
      const res = await fetch(url, { method: 'HEAD' });
      if (!res.ok) {
        this.state[unavailableKey] = true;
        this._emit();
        return;
      }
      const len = Number(res.headers.get('content-length') || '0');
      if (len > AUDIO_CONFIG.defaults.placeholderByteLimit) {
        this.state[placeholderKey] = false;
        this._emit();
      }
    } catch {
      // Ignore HEAD failures gracefully
    }
  }

  _emit() {
    const snapshot = this.getState();
    this.listeners.forEach((cb) => cb(snapshot));
  }

  getState() {
    return { ...this.state };
  }

  subscribe(listener) {
    this.listeners.add(listener);
    listener(this.getState());
    return () => this.listeners.delete(listener);
  }

  _playRetroBlipFallback() {
    if (typeof window === 'undefined') return;
    const ctx = this._ensureAudioContext();
    if (!ctx) return;

    try {
      if (ctx.state === 'suspended') {
        ctx.resume().catch(() => {});
      }

      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(784, now);
      osc.frequency.setValueAtTime(1046.5, now + 0.022);

      const peak = Math.max(0.01, this.state.sfxVolume * 0.16);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.exponentialRampToValueAtTime(peak, now + 0.008);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.065);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.07);
    } catch {
      // Audio playback must never break UI
    }
  }

  playClick() {
    if (this.state.sfxMuted || this.state.sfxVolume <= 0) {
      return;
    }

    const now = Date.now();
    if (now - this.lastClickAt < AUDIO_CONFIG.defaults.clickCooldownMs) {
      return;
    }
    this.lastClickAt = now;

    if (this.sfxAudio && !this.state.sfxUnavailable && !this.state.sfxIsPlaceholder) {
      try {
        this.sfxAudio.volume = this.state.sfxVolume;
        this.sfxAudio.currentTime = 0;
        const p = this.sfxAudio.play();
        if (p && typeof p.catch === 'function') {
          p.catch(() => {});
        }
        return;
      } catch {
        // Fall through gracefully
      }
    }

    this._playRetroBlipFallback();
  }

  async _startMusicPlayback() {
    if (this.state.musicUnavailable || this._startingMusic) {
      return this.state.isPlaying;
    }
    if (this.musicSource && this.state.isPlaying) {
      return true;
    }

    this._startingMusic = true;
    try {
      // Try seamless zero-gap Web Audio loop first
      const ctx = this._ensureAudioContext();
      if (ctx) {
        if (ctx.state === 'suspended') {
          await ctx.resume().catch(() => {});
        }
        if (ctx.state === 'running') {
          const buf = await this._loadAndDecodeMusicBuffer();
          // Re-check musicEnabled in case user paused while decoding
          if (buf && this.state.musicEnabled && !this.musicSource) {
            let offset =
              this.pausedOffset !== null ? this.pausedOffset : this.loopStartSec;
            if (this.musicAudio && !this.musicAudio.paused) {
              const nativeTime = this.musicAudio.currentTime;
              this.musicAudio.pause();
              if (nativeTime >= this.loopStartSec && nativeTime < this.loopEndSec) {
                offset = nativeTime;
              }
            }
            this._syncWebAudioGain();
            const source = ctx.createBufferSource();
            source.buffer = buf;
            source.loop = true;
            source.loopStart = this.loopStartSec;
            source.loopEnd = this.loopEndSec;
            source.connect(this.musicGain);
            source.start(0, offset);

            this.musicSource = source;
            this.musicStartedAtCtxTime = ctx.currentTime;
            this.musicStartOffset = offset;
            this.pausedOffset = null;
            this.state.isPlaying = true;
            this._emit();
            return true;
          }
        }
      }

      // Fallback to native HTMLAudioElement loop if Web Audio context isn't running yet
      if (this.musicAudio && this.state.musicEnabled && !this.state.isPlaying) {
        this.musicAudio.loop = true;
        this.musicAudio.volume = this.state.musicVolume;
        this.musicAudio.muted = this.state.musicMuted;
        if (this.pausedOffset !== null && Number.isFinite(this.pausedOffset)) {
          try {
            this.musicAudio.currentTime = this.pausedOffset;
          } catch {
            // Ignore seek before metadata loaded
          }
        }
        await this.musicAudio.play();
        this.state.isPlaying = true;
        this._emit();
        // Keep unlock listeners attached until Web Audio gapless source takes over on gesture
        if (this.audioCtx && this.audioCtx.state !== 'running') {
          this._attachUnlockListeners();
        }
        return true;
      }

      return this.state.isPlaying;
    } catch {
      this.state.isPlaying = false;
      this._emit();
      return false;
    } finally {
      this._startingMusic = false;
    }
  }

  async playMusic() {
    this.state.musicEnabled = true;
    this._savePreferences();
    this._detachUnlockListeners();
    const started = await this._startMusicPlayback();
    if (!started && this.state.musicEnabled && !this.state.musicUnavailable) {
      this._attachUnlockListeners();
    }
    return started;
  }

  pauseMusic() {
    this.state.musicEnabled = false;
    this._savePreferences();
    this._detachUnlockListeners();

    if (this.musicSource) {
      this._stopWebAudioSource(true);
    }

    if (this.musicAudio) {
      try {
        if (!this.musicAudio.paused && Number.isFinite(this.musicAudio.currentTime)) {
          this.pausedOffset = this.musicAudio.currentTime;
        }
        this.musicAudio.pause();
      } catch {
        // Ignore
      }
    }

    this.state.isPlaying = false;
    this._emit();
  }

  async toggleMusic() {
    if (this.state.isPlaying) {
      this.pauseMusic();
      return false;
    }
    return this.playMusic();
  }

  setMusicMuted(muted) {
    this.state.musicMuted = Boolean(muted);
    this._syncWebAudioGain();
    if (this.musicAudio) {
      this.musicAudio.muted = this.state.musicMuted;
    }
    this._savePreferences();
    this._emit();
  }

  toggleMusicMute() {
    this.setMusicMuted(!this.state.musicMuted);
  }

  setMusicVolume(volume) {
    const clamped = Math.min(1, Math.max(0, Number(volume)));
    this.state.musicVolume = Number.isFinite(clamped) ? clamped : AUDIO_CONFIG.defaults.musicVolume;
    this._syncWebAudioGain();
    if (this.musicAudio) {
      this.musicAudio.volume = this.state.musicVolume;
    }
    this._savePreferences();
    this._emit();
  }

  setSfxMuted(muted) {
    this.state.sfxMuted = Boolean(muted);
    this._savePreferences();
    this._emit();
  }

  toggleSfxMute() {
    this.setSfxMuted(!this.state.sfxMuted);
  }

  setSfxVolume(volume) {
    const clamped = Math.min(1, Math.max(0, Number(volume)));
    this.state.sfxVolume = Number.isFinite(clamped) ? clamped : AUDIO_CONFIG.defaults.sfxVolume;
    if (this.sfxAudio) {
      this.sfxAudio.volume = this.state.sfxVolume;
    }
    this._savePreferences();
    this._emit();
  }
}

export const audioManager = new PortfolioAudioManager();
