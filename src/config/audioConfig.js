/**
 * CENTRAL AUDIO CONFIGURATION
 * ------------------------------------------------------------
 * Background music: `/music/background-music.mp3`
 * Button click SFX: `/sounds/button-click.mp3`
 */

export const AUDIO_CONFIG = {
  sfx: {
    buttonClick: '/sounds/button-click.mp3',
  },
  music: {
    background: '/music/background-music.mp3',
  },
  storageKey: 'ruthu_portfolio_audio_prefs_v1',
  defaults: {
    musicVolume: 0.2, // 20% default background music volume
    sfxVolume: 0.35, // 35% default SFX volume
    clickCooldownMs: 90, // Prevent overlapping rapid click audio
    placeholderByteLimit: 12000, // Silent placeholder SFX detection threshold
  },
};
