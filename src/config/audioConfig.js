/**
 * CENTRAL AUDIO CONFIGURATION
 * ------------------------------------------------------------
 * Background music: `/music/background-music.mp3`
 * Button click SFX: Synthesized retro Web Audio triangle blip
 */

export const AUDIO_CONFIG = {
  music: {
    background: '/music/background-music.mp3',
  },
  storageKey: 'ruthu_portfolio_audio_prefs_v1',
  defaults: {
    musicVolume: 0.2, // 20% default background music volume
    sfxVolume: 0.35, // 35% default SFX volume
    clickCooldownMs: 90, // Prevent overlapping rapid click audio
  },
};
