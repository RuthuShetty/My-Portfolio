import React from 'react';
import { ASSETS } from '../config/assets';

export function SiteLogo({ size = 24, className = '' }) {
  const sharedStyle = { width: size, height: size, objectFit: 'contain', flexShrink: 0 };
  return (
    <>
      <img
        src={ASSETS.siteLogo.src}
        alt=""
        aria-hidden="true"
        width={size}
        height={size}
        className={`pixel-img site-logo-img site-logo-img--light ${className}`.trim()}
        style={sharedStyle}
      />
      <img
        src={ASSETS.siteLogoDark.src}
        alt=""
        aria-hidden="true"
        width={size}
        height={size}
        className={`pixel-img site-logo-img site-logo-img--dark ${className}`.trim()}
        style={sharedStyle}
      />
    </>
  );
}

export function PokeballIcon({ size = 22, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      className={className}
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="10.5" fill="#FFFFFF" stroke="#17143C" strokeWidth="2.2" />
      <path d="M2 12a10 10 0 0 1 20 0Z" fill="#FF4B72" stroke="#17143C" strokeWidth="2.2" />
      <rect x="2" y="10.8" width="20" height="2.4" fill="#17143C" />
      <circle cx="12" cy="12" r="3.4" fill="#FFFFFF" stroke="#17143C" strokeWidth="2.2" />
      <circle cx="12" cy="12" r="1.2" fill="#FFD8E8" />
    </svg>
  );
}

export function PixelHeart({ size = 16, fill = '#FF69B4', className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 14"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M4 1h3v2h2V1h3v2h2v4l-6 6-6-6V3h2V1z"
        fill={fill}
        stroke="#17143C"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <rect x="4" y="3" width="2" height="2" fill="#FFFFFF" opacity="0.65" />
    </svg>
  );
}

export function PixelPin({ size = 16, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 18"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M8 1C4.7 1 2 3.6 2 6.8c0 4.2 6 10 6 10s6-5.8 6-10C14 3.6 11.3 1 8 1z"
        fill="#FF5C8D"
        stroke="#17143C"
        strokeWidth="1.6"
      />
      <circle cx="8" cy="6.8" r="2.2" fill="#FFFFFF" />
    </svg>
  );
}

export function PixelStar({ size = 16, fill = '#FFD83D', className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M8 1l1.8 4.4L14.5 6l-3.5 3.2.9 4.8L8 11.6 4.1 14l.9-4.8L1.5 6l4.7-.6L8 1z"
        fill={fill}
        stroke="#17143C"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function PixelPaw({ size = 18, fill = '#FF78B8', className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 18 18"
      className={className}
      aria-hidden="true"
    >
      <circle cx="4.5" cy="6.5" r="1.8" fill={fill} stroke="#17143C" strokeWidth="1.2" />
      <circle cx="9" cy="4.8" r="1.8" fill={fill} stroke="#17143C" strokeWidth="1.2" />
      <circle cx="13.5" cy="6.5" r="1.8" fill={fill} stroke="#17143C" strokeWidth="1.2" />
      <ellipse cx="9" cy="12" rx="4.2" ry="3.2" fill={fill} stroke="#17143C" strokeWidth="1.3" />
    </svg>
  );
}

export function PixelCloud({ width = 110, className = '' }) {
  return (
    <svg
      width={width}
      height={Math.round(width * 0.48)}
      viewBox="0 0 110 52"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M22 44h66a12 12 0 0 0 2-23.8A18 18 0 0 0 56 10a15 15 0 0 0-27 8.5A12.5 12.5 0 0 0 22 44z"
        fill="#FFFFFF"
        stroke="#5C8BE0"
        strokeWidth="2.5"
      />
      <path
        d="M20 40h70a8 8 0 0 0 6-3c-2 4-7 6-12 6H22c-6 0-11-3-12-7a10 10 0 0 0 10 4z"
        fill="#D6ECFF"
      />
    </svg>
  );
}

export function CherryBlossomTreeSvg({ className = '' }) {
  return (
    <svg viewBox="0 0 240 270" className={className} aria-hidden="true">
      {/* Trunk and branches */}
      <path
        d="M52 265V155c0-18-10-32-24-44l14-12c12 10 20 22 24 36 8-22 24-38 46-48l10 14c-18 10-30 24-36 44 16-6 34-8 50-4l-4 15c-18-4-36 0-48 12v97H52z"
        fill="#6D3F2A"
        stroke="#17143C"
        strokeWidth="4"
        strokeLinejoin="round"
      />
      {/* Blossom canopy */}
      <g stroke="#17143C" strokeWidth="3.5">
        <circle cx="52" cy="96" r="46" fill="#FF92C2" />
        <circle cx="110" cy="86" r="48" fill="#FFB3D9" />
        <circle cx="164" cy="112" r="40" fill="#FF92C2" />
        <circle cx="76" cy="48" r="42" fill="#FFC9E5" />
        <circle cx="132" cy="48" r="38" fill="#FF9FC9" />
        <circle cx="32" cy="134" r="32" fill="#FFB3D9" />
      </g>
      {/* Blossom highlights */}
      <circle cx="68" cy="42" r="14" fill="#FFE8F4" />
      <circle cx="118" cy="76" r="16" fill="#FFE8F4" />
      <circle cx="160" cy="105" r="12" fill="#FFD6EC" />
      <circle cx="48" cy="92" r="12" fill="#FFD6EC" />
    </svg>
  );
}

export function MountainsLakeSvg({ className = '' }) {
  return (
    <svg viewBox="0 0 1200 150" preserveAspectRatio="none" className={className} aria-hidden="true">
      {/* Distant periwinkle mountains */}
      <path
        d="M0 105 L95 45 L195 92 L310 38 L440 88 L560 50 L680 90 L810 42 L945 86 L1080 48 L1200 90 L1200 110 L0 110 Z"
        fill="#6E82DA"
        stroke="#36449E"
        strokeWidth="3"
      />
      {/* Bangalore-inspired skyline across the lake */}
      <g fill="#B3C6F7" stroke="#3E50AA" strokeWidth="2">
        <rect x="470" y="64" width="22" height="40" />
        <rect x="496" y="54" width="18" height="50" />
        <rect x="520" y="28" width="14" height="76" />
        <polygon points="527,16 533,28 521,28" fill="#FFD83D" />
        <rect x="542" y="58" width="24" height="46" />
        <rect x="572" y="48" width="20" height="56" />
        <rect x="600" y="66" width="26" height="38" />
        <rect x="632" y="52" width="18" height="52" />
      </g>
      {/* Lake surface */}
      <rect x="0" y="102" width="1200" height="48" fill="#5CA6FA" />
      <rect x="0" y="102" width="1200" height="4" fill="#2E4A9E" />
      {/* Pixel water shimmer lines */}
      <g fill="#DDF1FF" opacity="0.85">
        <rect x="450" y="112" width="110" height="4" rx="2" />
        <rect x="515" y="122" width="90" height="4" rx="2" />
        <rect x="480" y="132" width="140" height="4" rx="2" />
        <rect x="260" y="118" width="75" height="4" rx="2" />
        <rect x="740" y="116" width="85" height="4" rx="2" />
      </g>
    </svg>
  );
}

export function PokeCenterSvg({ className = '' }) {
  return (
    <svg viewBox="0 0 250 210" className={className} aria-hidden="true">
      {/* Greenery behind building */}
      <g stroke="#17143C" strokeWidth="3">
        <circle cx="150" cy="64" r="32" fill="#46A84C" />
        <circle cx="195" cy="54" r="36" fill="#5CC256" />
        <circle cx="228" cy="74" r="28" fill="#46A84C" />
      </g>
      {/* Flagpole with Pokéball banner */}
      <rect x="42" y="56" width="5" height="144" fill="#6E7AC4" stroke="#17143C" strokeWidth="2.5" />
      <rect x="16" y="68" width="24" height="36" rx="4" fill="#D9538E" stroke="#17143C" strokeWidth="2.5" />
      <circle cx="28" cy="86" r="7" fill="#FFFFFF" stroke="#17143C" strokeWidth="2" />
      {/* Main building body */}
      <path
        d="M72 198V110c0-32 32-56 76-56s76 24 76 56v88H72z"
        fill="#FFF5EE"
        stroke="#17143C"
        strokeWidth="4"
      />
      {/* Red/magenta roof */}
      <path
        d="M66 112c0-36 36-62 82-62s82 26 82 62H66z"
        fill="#D93D5C"
        stroke="#17143C"
        strokeWidth="4"
      />
      {/* Sign emblem */}
      <circle cx="148" cy="106" r="22" fill="#FFFFFF" stroke="#17143C" strokeWidth="3.5" />
      <path d="M127 106a21 21 0 0 1 42 0Z" fill="#D93D5C" stroke="#17143C" strokeWidth="3" />
      <rect x="127" y="104" width="42" height="4" fill="#17143C" />
      <circle cx="148" cy="106" r="6" fill="#FFFFFF" stroke="#17143C" strokeWidth="3" />
      {/* Double glass doors */}
      <rect x="118" y="142" width="60" height="56" rx="4" fill="#7AB8FF" stroke="#17143C" strokeWidth="3.5" />
      <line x1="148" y1="142" x2="148" y2="198" stroke="#17143C" strokeWidth="3" />
      <rect x="124" y="150" width="12" height="36" fill="#BCE0FF" opacity="0.7" />
      <rect x="154" y="150" width="12" height="36" fill="#BCE0FF" opacity="0.7" />
    </svg>
  );
}

export function FlowerCluster({ color = '#FF8DC7' }) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
      <rect x="11" y="12" width="2" height="10" fill="#2E7D32" />
      <circle cx="12" cy="7" r="3" fill={color} stroke="#17143C" strokeWidth="1.5" />
      <circle cx="8" cy="10" r="3" fill={color} stroke="#17143C" strokeWidth="1.5" />
      <circle cx="16" cy="10" r="3" fill={color} stroke="#17143C" strokeWidth="1.5" />
      <circle cx="12" cy="12" r="2.5" fill="#FFD83D" stroke="#17143C" strokeWidth="1.3" />
    </svg>
  );
}

export function HandheldConsoleSvg({ className = '' }) {
  return (
    <svg viewBox="0 0 88 122" className={className} aria-hidden="true">
      {/* Body */}
      <rect
        x="6"
        y="6"
        width="76"
        height="110"
        rx="12"
        fill="#E94E6E"
        stroke="#17143C"
        strokeWidth="4"
      />
      <rect x="12" y="12" width="64" height="98" rx="8" fill="#FF6E8B" />
      {/* Screen bezel */}
      <rect
        x="16"
        y="16"
        width="56"
        height="48"
        rx="6"
        fill="#39326B"
        stroke="#17143C"
        strokeWidth="3"
      />
      {/* Screen */}
      <rect x="22" y="22" width="44" height="36" rx="3" fill="#7EB6FF" />
      {/* Mini Jigglypuff icon on screen */}
      <circle cx="44" cy="40" r="10" fill="#FFC2DE" stroke="#17143C" strokeWidth="2" />
      <circle cx="40" cy="39" r="2" fill="#17143C" />
      <circle cx="48" cy="39" r="2" fill="#17143C" />
      {/* D-pad */}
      <path
        d="M27 74h7v7h7v7h-7v7h-7v-7h-7v-7h7v-7z"
        fill="#2B2452"
        stroke="#17143C"
        strokeWidth="2"
      />
      {/* A / B buttons */}
      <circle cx="64" cy="80" r="5" fill="#FFD83D" stroke="#17143C" strokeWidth="2" />
      <circle cx="53" cy="88" r="5" fill="#FFD83D" stroke="#17143C" strokeWidth="2" />
      {/* Start / Select */}
      <rect x="34" y="100" width="8" height="3" rx="1.5" fill="#17143C" />
      <rect x="46" y="100" width="8" height="3" rx="1.5" fill="#17143C" />
    </svg>
  );
}

const BADGE_ICON_MAP = {
  'first-steps': () => (
    <>
      <rect x="5" y="15" width="7" height="5" fill="#FF78B8" stroke="#17143C" strokeWidth="1.5" />
      <rect x="5" y="18" width="9" height="3" fill="#FFD83D" stroke="#17143C" strokeWidth="1.5" />
      <rect x="13" y="9" width="6" height="5" fill="#B78BFF" stroke="#17143C" strokeWidth="1.5" />
      <rect x="13" y="12" width="8" height="3" fill="#FFD83D" stroke="#17143C" strokeWidth="1.5" />
      <path d="M9 3l1 2.2 2.4.3-1.8 1.6.4 2.3L9 8.2 7 9.4l.4-2.3L5.6 5.5 8 5.2z" fill="#FFD83D" stroke="#17143C" strokeWidth="1.2" />
    </>
  ),
  'code-explorer': () => (
    <>
      <rect x="3" y="4" width="18" height="16" rx="2" fill="#438CF5" stroke="#17143C" strokeWidth="1.6" />
      <rect x="5" y="6" width="14" height="12" fill="#17143C" />
      <path d="M9 9.5L6.8 12 9 14.5M15 9.5L17.2 12 15 14.5M13 8.8l-2 6.4" stroke="#FFD83D" strokeWidth="1.6" strokeLinecap="square" fill="none" />
    </>
  ),
  'data-detective': () => (
    <>
      <rect x="4" y="14" width="3" height="6" fill="#FF78B8" stroke="#17143C" strokeWidth="1.4" />
      <rect x="8.5" y="10" width="3" height="10" fill="#B78BFF" stroke="#17143C" strokeWidth="1.4" />
      <rect x="13" y="12" width="3" height="8" fill="#616FE6" stroke="#17143C" strokeWidth="1.4" />
      <circle cx="13" cy="8.5" r="4.5" fill="#DDF1FF" stroke="#17143C" strokeWidth="1.6" />
      <line x1="16.4" y1="11.8" x2="20.5" y2="16" stroke="#17143C" strokeWidth="2.4" strokeLinecap="square" />
    </>
  ),
  'project-builder': () => (
    <>
      <rect x="4" y="8" width="16" height="12" rx="2" fill="#FFD83D" stroke="#17143C" strokeWidth="1.6" />
      <rect x="7" y="11" width="10" height="6" fill="#FFE0F0" stroke="#17143C" strokeWidth="1.3" />
      <rect x="9" y="4" width="6" height="4" fill="#FF78B8" stroke="#17143C" strokeWidth="1.5" />
      <rect x="11" y="12.5" width="2" height="3" fill="#A93B91" />
    </>
  ),
  'team-player': () => (
    <>
      <circle cx="8" cy="8" r="3" fill="#FF78B8" stroke="#17143C" strokeWidth="1.5" />
      <path d="M3.5 18c0-3 2-5 4.5-5s4.5 2 4.5 5z" fill="#FF99CB" stroke="#17143C" strokeWidth="1.5" />
      <circle cx="16" cy="8" r="3" fill="#B78BFF" stroke="#17143C" strokeWidth="1.5" />
      <path d="M11.5 18c0-3 2-5 4.5-5s4.5 2 4.5 5z" fill="#D2B6FF" stroke="#17143C" strokeWidth="1.5" />
      <path d="M12 4.2l.8 1.5 1.6.2-1.2 1.1.3 1.6L12 7.8l-1.5.8.3-1.6-1.2-1.1 1.6-.2z" fill="#FFD83D" stroke="#17143C" strokeWidth="1.1" />
    </>
  ),
  'creative-mind': () => (
    <>
      <path d="M12 3C6.8 3 3 6.8 3 11.8c0 4.5 3.6 8.2 8.2 8.2 1.6 0 2.6-1 2.6-2.2 0-.9-.5-1.6-.5-2.3 0-.9.7-1.6 1.8-1.6h1.6c2.6 0 4.3-1.8 4.3-4.4C21 5.8 17 3 12 3z" fill="#FFE6B3" stroke="#17143C" strokeWidth="1.6" />
      <circle cx="8" cy="9" r="1.5" fill="#FF4B72" stroke="#17143C" strokeWidth="1" />
      <circle cx="12" cy="7" r="1.5" fill="#FFD83D" stroke="#17143C" strokeWidth="1" />
      <circle cx="16" cy="9" r="1.5" fill="#616FE6" stroke="#17143C" strokeWidth="1" />
      <circle cx="8.5" cy="13.5" r="1.5" fill="#5DE88A" stroke="#17143C" strokeWidth="1" />
    </>
  ),
  'community-contributor': () => (
    <>
      <rect x="11" y="10" width="2" height="10" fill="#2E7D32" stroke="#17143C" strokeWidth="1" />
      <path d="M11 14c-3.2 0-5.5-2-5.5-4.5 2.6 0 4.8 1.4 5.5 4.5z" fill="#5CC256" stroke="#17143C" strokeWidth="1.4" />
      <path d="M13 13c3.2 0 5.5-2 5.5-4.5-2.6 0-4.8 1.4-5.5 4.5z" fill="#5CC256" stroke="#17143C" strokeWidth="1.4" />
      <path d="M12 3.5c1.1-1.3 3.2-1.2 4.1.1.8 1.2.4 2.8-.8 3.9L12 10.4 8.7 7.5C7.5 6.4 7.1 4.8 7.9 3.6c.9-1.3 3-1.4 4.1-.1z" fill="#FF78B8" stroke="#17143C" strokeWidth="1.4" />
    </>
  ),
};

export function AchievementBadgeIcon({ iconId, size = 32, className = '' }) {
  const renderArt = BADGE_ICON_MAP[iconId] || BADGE_ICON_MAP['first-steps'];
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      shapeRendering="crispEdges"
      className={className}
      aria-hidden="true"
    >
      {renderArt()}
    </svg>
  );
}

/**
 * 12x10 true pixel-grid status heart (exclusively for the TO-DO-LIST card):
 * - 'full'  : fully filled pink heart
 * - 'half'  : half pink (left), half white (right)
 * - 'empty' : outlined empty white heart
 */
export function TodoPixelHeart({ status = 'half', size = 20, className = '' }) {
  const isLeftPink = status === 'full' || status === 'half';
  const isRightPink = status === 'full';
  const leftFill = isLeftPink ? '#FF78B8' : '#FFFFFF';
  const rightFill = isRightPink ? '#FF78B8' : '#FFFFFF';
  const height = Math.round((size * 10) / 12);

  return (
    <svg
      width={size}
      height={height}
      viewBox="0 0 12 10"
      shapeRendering="crispEdges"
      className={className}
      aria-hidden="true"
    >
      {/* Left half fill */}
      <rect x="2" y="1" width="2" height="1" fill={leftFill} />
      <rect x="1" y="2" width="4" height="1" fill={leftFill} />
      <rect x="1" y="3" width="5" height="2" fill={leftFill} />
      <rect x="2" y="5" width="4" height="1" fill={leftFill} />
      <rect x="3" y="6" width="3" height="1" fill={leftFill} />
      <rect x="4" y="7" width="2" height="1" fill={leftFill} />
      <rect x="5" y="8" width="1" height="1" fill={leftFill} />

      {/* Right half fill */}
      <rect x="8" y="1" width="2" height="1" fill={rightFill} />
      <rect x="7" y="2" width="4" height="1" fill={rightFill} />
      <rect x="6" y="3" width="5" height="2" fill={rightFill} />
      <rect x="6" y="5" width="4" height="1" fill={rightFill} />
      <rect x="6" y="6" width="3" height="1" fill={rightFill} />
      <rect x="6" y="7" width="2" height="1" fill={rightFill} />
      <rect x="6" y="8" width="1" height="1" fill={rightFill} />

      {/* Pixel shine on pink highlight & subtle inner rim */}
      {isLeftPink && <rect x="2" y="2" width="1" height="1" fill="#FFE6F3" />}
      {isLeftPink && <rect x="2" y="3" width="1" height="1" fill="#FFD1E8" />}

      {/* Stepped dark navy-purple pixel outline */}
      <rect x="2" y="0" width="2" height="1" fill="#17143C" />
      <rect x="8" y="0" width="2" height="1" fill="#17143C" />
      <rect x="1" y="1" width="1" height="1" fill="#17143C" />
      <rect x="4" y="1" width="1" height="1" fill="#17143C" />
      <rect x="7" y="1" width="1" height="1" fill="#17143C" />
      <rect x="10" y="1" width="1" height="1" fill="#17143C" />
      <rect x="0" y="2" width="1" height="3" fill="#17143C" />
      <rect x="5" y="2" width="2" height="1" fill="#17143C" />
      <rect x="11" y="2" width="1" height="3" fill="#17143C" />
      <rect x="1" y="5" width="1" height="1" fill="#17143C" />
      <rect x="10" y="5" width="1" height="1" fill="#17143C" />
      <rect x="2" y="6" width="1" height="1" fill="#17143C" />
      <rect x="9" y="6" width="1" height="1" fill="#17143C" />
      <rect x="3" y="7" width="1" height="1" fill="#17143C" />
      <rect x="8" y="7" width="1" height="1" fill="#17143C" />
      <rect x="4" y="8" width="1" height="1" fill="#17143C" />
      <rect x="7" y="8" width="1" height="1" fill="#17143C" />
      <rect x="5" y="9" width="2" height="1" fill="#17143C" />
    </svg>
  );
}

export function PixelMoon({ size = 28, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 14 14"
      shapeRendering="crispEdges"
      className={className}
      aria-hidden="true"
    >
      {/* Crisp dark outline */}
      <rect x="5" y="1" width="5" height="1" fill="#10152F" />
      <rect x="3" y="2" width="2" height="1" fill="#10152F" />
      <rect x="9" y="2" width="2" height="1" fill="#10152F" />
      <rect x="2" y="3" width="1" height="2" fill="#10152F" />
      <rect x="7" y="3" width="2" height="1" fill="#10152F" />
      <rect x="1" y="5" width="1" height="4" fill="#10152F" />
      <rect x="6" y="4" width="1" height="4" fill="#10152F" />
      <rect x="7" y="8" width="2" height="1" fill="#10152F" />
      <rect x="9" y="9" width="3" height="1" fill="#10152F" />
      <rect x="2" y="9" width="1" height="2" fill="#10152F" />
      <rect x="11" y="10" width="1" height="1" fill="#10152F" />
      <rect x="3" y="11" width="2" height="1" fill="#10152F" />
      <rect x="9" y="11" width="2" height="1" fill="#10152F" />
      <rect x="5" y="12" width="5" height="1" fill="#10152F" />
      {/* Crescent fill */}
      <rect x="5" y="2" width="4" height="1" fill="#DDE8FF" />
      <rect x="3" y="3" width="4" height="1" fill="#DDE8FF" />
      <rect x="3" y="4" width="3" height="5" fill="#DDE8FF" />
      <rect x="2" y="5" width="1" height="4" fill="#B8C9F0" />
      <rect x="3" y="9" width="6" height="2" fill="#DDE8FF" />
      <rect x="5" y="11" width="4" height="1" fill="#B8C9F0" />
      <rect x="7" y="10" width="3" height="1" fill="#B8C9F0" />
      <rect x="4" y="4" width="1" height="3" fill="#FFFFFF" />
    </svg>
  );
}
