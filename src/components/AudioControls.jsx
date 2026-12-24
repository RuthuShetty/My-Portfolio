import React, { useEffect, useRef, useState } from 'react';
import {
  Music,
  Pause,
  Play,
  SlidersHorizontal,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { audioManager } from '../utils/audioManager';

export function AudioControls() {
  const [audioState, setAudioState] = useState(() => audioManager.getState());
  const [mixerOpen, setMixerOpen] = useState(false);
  const wrapRef = useRef(null);

  useEffect(() => {
    return audioManager.subscribe(setAudioState);
  }, []);

  useEffect(() => {
    if (!mixerOpen) return;
    const handleOutside = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) {
        setMixerOpen(false);
      }
    };
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setMixerOpen(false);
      }
    };
    document.addEventListener('pointerdown', handleOutside);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handleOutside);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mixerOpen]);

  const musicPct = Math.round(audioState.musicVolume * 100);
  const sfxPct = Math.round(audioState.sfxVolume * 100);
  const isActivelyPlaying = audioState.isPlaying && !audioState.musicMuted;

  return (
    <div ref={wrapRef} className="audio-controls-wrap">
      <div className="audio-controls-bar" role="group" aria-label="Music and sound controls">
        {/* Play / Pause background music */}
        <button
          type="button"
          className={`audio-ctrl-btn audio-ctrl-btn--play ${audioState.isPlaying ? 'is-playing' : ''}`}
          onClick={() => audioManager.toggleMusic()}
          data-music-toggle="true"
          aria-label={audioState.isPlaying ? 'Pause background music' : 'Play background music'}
          aria-pressed={audioState.isPlaying}
          title={audioState.isPlaying ? 'Pause music' : 'Play music'}
        >
          {audioState.isPlaying ? (
            <Pause size={14} aria-hidden="true" />
          ) : (
            <Play size={14} aria-hidden="true" />
          )}
          <Music size={13} aria-hidden="true" />
          {isActivelyPlaying && (
            <span className="audio-eq-bars" aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
          )}
        </button>

        {/* Mute / Unmute background music */}
        <button
          type="button"
          className={`audio-ctrl-btn ${audioState.musicMuted ? 'is-muted' : ''}`}
          onClick={() => audioManager.toggleMusicMute()}
          aria-label={audioState.musicMuted ? 'Unmute background music' : 'Mute background music'}
          aria-pressed={audioState.musicMuted}
          title={audioState.musicMuted ? 'Unmute music' : 'Mute music'}
        >
          {audioState.musicMuted || musicPct === 0 ? (
            <VolumeX size={14} aria-hidden="true" />
          ) : (
            <Volume2 size={14} aria-hidden="true" />
          )}
        </button>

        {/* Inline Music Volume slider (desktop) */}
        <input
          type="range"
          min="0"
          max="1"
          step="0.01"
          value={audioState.musicVolume}
          onChange={(e) => audioManager.setMusicVolume(parseFloat(e.target.value))}
          aria-label="Background music volume"
          title={`Music volume: ${musicPct}%`}
          className="audio-range-inline"
        />

        {/* Independent SFX Mute / Unmute toggle */}
        <button
          type="button"
          className={`audio-ctrl-btn audio-ctrl-btn--sfx ${audioState.sfxMuted ? 'is-muted' : ''}`}
          onClick={() => {
            const wasMuted = audioState.sfxMuted;
            audioManager.toggleSfxMute();
            if (wasMuted) {
              audioManager.playClick();
            }
          }}
          data-sfx-skip="true"
          aria-label={audioState.sfxMuted ? 'Unmute button sound effects' : 'Mute button sound effects'}
          aria-pressed={audioState.sfxMuted}
          title={audioState.sfxMuted ? 'Unmute click SFX' : 'Mute click SFX'}
        >
          <span>{audioState.sfxMuted ? 'SFX✕' : 'SFX'}</span>
        </button>

        {/* Sound Mixer Popover Toggle (Music + SFX independent volume controls) */}
        <button
          type="button"
          className={`audio-ctrl-btn ${mixerOpen ? 'is-active' : ''}`}
          onClick={() => setMixerOpen((prev) => !prev)}
          aria-label="Audio volume settings"
          aria-expanded={mixerOpen}
          title="Volume settings"
        >
          <SlidersHorizontal size={13} aria-hidden="true" />
        </button>
      </div>

      {mixerOpen && (
        <div
          className="audio-mixer-popover pixel-popover-enter"
          role="dialog"
          aria-label="Audio volume settings"
        >
          <div className="audio-mixer-row">
            <div className="audio-mixer-label-row">
              <span>Music</span>
              <span>{audioState.musicMuted ? 'Muted' : `${musicPct}%`}</span>
            </div>
            <input
              type="range"
              min="0"
              max="1"
              step="0.01"
              value={audioState.musicVolume}
              onChange={(e) => audioManager.setMusicVolume(parseFloat(e.target.value))}
              aria-label="Music volume slider"
              className="audio-range-mixer"
            />
          </div>

          <div className="audio-mixer-row">
            <div className="audio-mixer-label-row">
              <span>Click SFX</span>
              <span>{audioState.sfxMuted ? 'Muted' : `${sfxPct}%`}</span>
            </div>
            <input
              type="range"
              min="0"
              max="1"
              step="0.01"
              value={audioState.sfxVolume}
              onChange={(e) => audioManager.setSfxVolume(parseFloat(e.target.value))}
              aria-label="Sound effects volume slider"
              className="audio-range-mixer"
            />
          </div>
        </div>
      )}
    </div>
  );
}
