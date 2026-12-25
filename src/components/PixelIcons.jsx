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
