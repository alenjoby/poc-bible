import type { Testament } from '../types';

export interface OxfordSvgProps {
  className?: string;
}

export interface OxfordChapterEmblemProps {
  testament: Testament;
  className?: string;
}

/**
 * 40x40 leather-bound Oxford navy folio with brass corner brackets, stamped brass cross, and ivory page edge.
 */
export function OxfordBibleLogoSvg({ className }: OxfordSvgProps) {
  return (
    <svg
      width="40"
      height="40"
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      {/* Tailored brass bookmark ribbon beneath the folio */}
      <path
        d="M23.5 30V37.5L26 35.4L28.5 37.5V30H23.5Z"
        fill="#C5A059"
        stroke="#8C6D32"
        strokeWidth="1.25"
        strokeLinejoin="round"
      />

      {/* Ivory page block peeking at right and bottom edges */}
      <path
        d="M9.5 32.5H31.5C32.6 32.5 33.5 31.6 33.5 30.5V8.5C33.5 7.4 32.6 6.5 31.5 6.5H29.5"
        fill="#F1EFEA"
        stroke="#8C6D32"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M12 30.2H31.5"
        stroke="#CBD5E1"
        strokeWidth="1.2"
        strokeLinecap="round"
      />

      {/* Deep Oxford Navy leather folio cover */}
      <rect
        x="6.5"
        y="4.5"
        width="24"
        height="26.5"
        rx="2"
        fill="#131D31"
        stroke="#C5A059"
        strokeWidth="1.6"
      />

      {/* Architectural spine band */}
      <rect
        x="6.5"
        y="4.5"
        width="4.5"
        height="26.5"
        rx="1.5"
        fill="#0D1524"
        stroke="#C5A059"
        strokeWidth="1.4"
      />

      {/* Brass corner brackets on right corners */}
      <path
        d="M26 4.5H30.5V9"
        stroke="#E2C483"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M26 31H30.5V26.5"
        stroke="#E2C483"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Stamped antique brass Latin cross */}
      <path
        d="M21 11.2V24.2"
        stroke="#E2C483"
        strokeWidth="1.9"
        strokeLinecap="round"
      />
      <path
        d="M16.2 15.8H25.8"
        stroke="#E2C483"
        strokeWidth="1.9"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * 64x64 classic brass and navy compass rose with cross needle and dawn star rays.
 */
export function OxfordMorningCompassSvg({ className }: OxfordSvgProps) {
  return (
    <svg
      width="64"
      height="64"
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      {/* Outer Oxford navy dial and brass bezel */}
      <circle
        cx="32"
        cy="32"
        r="26"
        fill="#131D31"
        stroke="#C5A059"
        strokeWidth="1.8"
      />
      <circle
        cx="32"
        cy="32"
        r="21.5"
        stroke="#8C6D32"
        strokeWidth="1.2"
        strokeDasharray="2.5 3.5"
      />

      {/* Dawn star intercardinal rays */}
      <path
        d="M17.5 17.5L23.5 23.5M46.5 17.5L40.5 23.5M17.5 46.5L23.5 40.5M46.5 46.5L40.5 40.5"
        stroke="#C5A059"
        strokeWidth="1.4"
        strokeLinecap="round"
        opacity="0.7"
      />

      {/* Cardinal architectural ticks */}
      <path
        d="M32 7.5V12.5M32 51.5V56.5M7.5 32H12.5M51.5 32H56.5"
        stroke="#E2C483"
        strokeWidth="1.6"
        strokeLinecap="round"
      />

      {/* Faceted brass cross needle */}
      <path
        d="M32 13L35.5 28.5L32 32L28.5 28.5L32 13Z"
        fill="#E2C483"
        stroke="#C5A059"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <path
        d="M32 51L35.5 35.5L32 32L28.5 35.5L32 51Z"
        fill="#1B2840"
        stroke="#C5A059"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <path
        d="M15 32L28.5 28.5L32 32L28.5 35.5L15 32Z"
        fill="#8C6D32"
        stroke="#C5A059"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <path
        d="M49 32L35.5 28.5L32 32L35.5 35.5L49 32Z"
        fill="#E2C483"
        stroke="#C5A059"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />

      {/* Centered ivory pivot jewel */}
      <circle
        cx="32"
        cy="32"
        r="2.6"
        fill="#F1EFEA"
        stroke="#C5A059"
        strokeWidth="1.4"
      />
    </svg>
  );
}

/**
 * 180x24 architectural brass hairline rule with centered faceted cross-diamond ornament.
 */
export function OxfordRuleDividerSvg({ className }: OxfordSvgProps) {
  return (
    <svg
      width="180"
      height="24"
      viewBox="0 0 180 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      {/* Left and right architectural hairlines with terminal stops */}
      <path
        d="M10 12H72M108 12H170"
        stroke="#C5A059"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M10 9.5V14.5M170 9.5V14.5"
        stroke="#8C6D32"
        strokeWidth="1.4"
        strokeLinecap="round"
      />

      {/* Flanking brass diamond pips */}
      <path
        d="M76 9.5L78.5 12L76 14.5L73.5 12L76 9.5Z"
        fill="#C5A059"
      />
      <path
        d="M104 9.5L106.5 12L104 14.5L101.5 12L104 9.5Z"
        fill="#C5A059"
      />

      {/* Centered faceted diamond medallion */}
      <path
        d="M90 3L99 12L90 21L81 12L90 3Z"
        fill="#131D31"
        stroke="#C5A059"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />

      {/* Crisp cross inside diamond */}
      <path
        d="M90 6.8V17.2M84.8 12H95.2"
        stroke="#E2C483"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <circle cx="90" cy="12" r="1.4" fill="#F1EFEA" />
    </svg>
  );
}

/**
 * 28x40 tailored navy and brass grosgrain bookmark ribbon with subtle cross stitch.
 */
export function OxfordBookmarkRibbonSvg({ className }: OxfordSvgProps) {
  return (
    <svg
      width="28"
      height="40"
      viewBox="0 0 28 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      {/* Top brass keeper bar */}
      <rect
        x="6"
        y="3"
        width="16"
        height="3.5"
        rx="1"
        fill="#C5A059"
        stroke="#8C6D32"
        strokeWidth="1.2"
      />

      {/* Tailored navy grosgrain ribbon */}
      <path
        d="M8 6.5H20V35.5L14 30.5L8 35.5V6.5Z"
        fill="#131D31"
        stroke="#C5A059"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />

      {/* Subtle edge stitching */}
      <path
        d="M10.4 9V31.5M17.6 9V31.5"
        stroke="#64748B"
        strokeWidth="1"
        strokeDasharray="1.8 1.8"
        strokeLinecap="round"
      />

      {/* Centered brass cross stitch */}
      <path
        d="M14 13V23.5M10.5 16.5H17.5"
        stroke="#E2C483"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * 36x36 minimalist brass and dark sapphire rosary beads with crisp cross.
 */
export function OxfordRosaryMiniSvg({ className }: OxfordSvgProps) {
  return (
    <svg
      width="36"
      height="36"
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      {/* Brass wire loop and drop stem */}
      <circle
        cx="18"
        cy="13.5"
        r="9.2"
        stroke="#8C6D32"
        strokeWidth="1.3"
      />
      <path
        d="M18 22.7V26.8"
        stroke="#8C6D32"
        strokeWidth="1.3"
        strokeLinecap="round"
      />

      {/* Dark sapphire and brass beads along the loop */}
      <circle cx="18" cy="4.3" r="1.8" fill="#E2C483" stroke="#8C6D32" strokeWidth="1" />
      <circle cx="23.4" cy="6.1" r="1.6" fill="#1B2840" stroke="#64748B" strokeWidth="1" />
      <circle cx="26.8" cy="10.7" r="1.6" fill="#1B2840" stroke="#64748B" strokeWidth="1" />
      <circle cx="26.8" cy="16.3" r="1.6" fill="#1B2840" stroke="#64748B" strokeWidth="1" />
      <circle cx="23.4" cy="20.9" r="1.6" fill="#C5A059" stroke="#8C6D32" strokeWidth="1" />
      <circle cx="12.6" cy="20.9" r="1.6" fill="#C5A059" stroke="#8C6D32" strokeWidth="1" />
      <circle cx="9.2" cy="16.3" r="1.6" fill="#1B2840" stroke="#64748B" strokeWidth="1" />
      <circle cx="9.2" cy="10.7" r="1.6" fill="#1B2840" stroke="#64748B" strokeWidth="1" />
      <circle cx="12.6" cy="6.1" r="1.6" fill="#1B2840" stroke="#64748B" strokeWidth="1" />

      {/* Center junction medal */}
      <circle cx="18" cy="22.7" r="2" fill="#E2C483" stroke="#8C6D32" strokeWidth="1.1" />

      {/* Crisp brass Latin cross */}
      <path
        d="M18 26.8V34M14.8 29.3H21.2"
        stroke="#E2C483"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * 64x64 architectural hanging brass sanctuary lamp with warm amber flame glow.
 */
export function OxfordSanctuaryLampSvg({ className }: OxfordSvgProps) {
  return (
    <svg
      width="64"
      height="64"
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      {/* Ambient brass flame glow */}
      <circle cx="32" cy="25" r="11" fill="#E2C483" opacity="0.16" />
      <circle cx="32" cy="25" r="6.5" fill="#E2C483" opacity="0.28" />

      {/* Ceiling suspension ring and chains */}
      <circle
        cx="32"
        cy="7"
        r="2.2"
        stroke="#C5A059"
        strokeWidth="1.5"
      />
      <path
        d="M32 9.2V20M30.5 9L21 31M33.5 9L43 31"
        stroke="#8C6D32"
        strokeWidth="1.4"
        strokeLinecap="round"
      />

      {/* Glass sanctuary oil cup */}
      <path
        d="M27 23H37L35.5 31H28.5L27 23Z"
        fill="#1B2840"
        stroke="#CBD5E1"
        strokeWidth="1.2"
        strokeLinejoin="round"
        opacity="0.85"
      />

      {/* Warm amber flame */}
      <path
        d="M32 18.5C32 18.5 34.8 21.8 34.8 24C34.8 25.6 33.5 26.8 32 26.8C30.5 26.8 29.2 25.6 29.2 24C29.2 21.8 32 18.5 32 18.5Z"
        fill="#E2C483"
      />
      <circle cx="32" cy="24.2" r="1.1" fill="#F1EFEA" />

      {/* Architectural brass lamp basin and finial */}
      <path
        d="M19.5 31H44.5L40.5 38.5H23.5L19.5 31Z"
        fill="#131D31"
        stroke="#C5A059"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      <path
        d="M25 38.5H39L35 45H29L25 38.5Z"
        fill="#8C6D32"
        stroke="#C5A059"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M32 45V52M30.2 52L32 55L33.8 52H30.2Z"
        stroke="#E2C483"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * 64x64 refined architectural Christian crest with brass Jerusalem cross and geometric frame.
 */
export function OxfordShieldCrossSvg({ className }: OxfordSvgProps) {
  return (
    <svg
      width="64"
      height="64"
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      {/* Outer Oxford navy architectural shield */}
      <path
        d="M13 10H51V30.5C51 43.8 32 54.5 32 54.5C32 54.5 13 43.8 13 30.5V10Z"
        fill="#131D31"
        stroke="#C5A059"
        strokeWidth="1.85"
        strokeLinejoin="round"
      />

      {/* Inner hairline crest border */}
      <path
        d="M17 14H47V30C47 40.5 32 49.5 32 49.5C32 49.5 17 40.5 17 30V14Z"
        stroke="#8C6D32"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />

      {/* Brass Jerusalem cross */}
      <path
        d="M32 18.5V41.5M22 27.5H42"
        stroke="#E2C483"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M29 18.5H35M29 41.5H35M22 24.5V30.5M42 24.5V30.5"
        stroke="#E2C483"
        strokeWidth="1.6"
        strokeLinecap="round"
      />

      {/* Four subtle quadrant crosslets */}
      <path
        d="M25.5 20.5V23.5M24 22H27M38.5 20.5V23.5M37 22H40M25.5 32.5V35.5M24 34H27M38.5 32.5V35.5M37 34H40"
        stroke="#C5A059"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * 64x64 architectural open codex folio with brass clasp and subtle cross watermark.
 */
export function OxfordCodexBookSvg({ className }: OxfordSvgProps) {
  return (
    <svg
      width="64"
      height="64"
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      {/* Navy bookmark tail beneath center spine */}
      <path
        d="M30 49V57L32 55.2L34 57V49H30Z"
        fill="#C5A059"
        stroke="#8C6D32"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />

      {/* Outer Oxford navy leather boards */}
      <rect
        x="7"
        y="13"
        width="50"
        height="36"
        rx="2"
        fill="#131D31"
        stroke="#C5A059"
        strokeWidth="1.7"
      />

      {/* Left and right warm ivory folio pages */}
      <rect
        x="10.5"
        y="16.5"
        width="20.5"
        height="29"
        fill="#F1EFEA"
        stroke="#CBD5E1"
        strokeWidth="1.1"
      />
      <rect
        x="33"
        y="16.5"
        width="20.5"
        height="29"
        fill="#F1EFEA"
        stroke="#CBD5E1"
        strokeWidth="1.1"
      />

      {/* Center spine crease */}
      <path
        d="M32 14.5V47.5"
        stroke="#64748B"
        strokeWidth="1.4"
      />

      {/* Subtle cross watermark on left folio */}
      <path
        d="M20.8 24.5V36.5M16.3 29H25.3"
        stroke="#CBD5E1"
        strokeWidth="1.6"
        strokeLinecap="round"
      />

      {/* Architectural ruled lines on right folio */}
      <path
        d="M37 23H49.5M37 28H49.5M37 33H49.5M37 38H46"
        stroke="#64748B"
        strokeWidth="1.4"
        strokeLinecap="round"
        opacity="0.65"
      />

      {/* Brass fore-edge clasp */}
      <rect
        x="53.5"
        y="27"
        width="5.5"
        height="8"
        rx="1"
        fill="#C5A059"
        stroke="#8C6D32"
        strokeWidth="1.3"
      />
    </svg>
  );
}

/**
 * 64x64 architectural testament emblem: OT (brass tablets), DC (scroll and seal), NT (cross and halo).
 */
export function OxfordChapterEmblemSvg({
  testament,
  className,
}: OxfordChapterEmblemProps) {
  return (
    <svg
      width="64"
      height="64"
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      {/* Shared Oxford navy and antique brass medallion frame */}
      <circle
        cx="32"
        cy="32"
        r="26"
        fill="#131D31"
        stroke="#C5A059"
        strokeWidth="1.8"
      />
      <circle
        cx="32"
        cy="32"
        r="22"
        stroke="#8C6D32"
        strokeWidth="1.1"
      />

      {testament === 'OT' && (
        <>
          {/* Twin brass tablets of the Law */}
          <path
            d="M19.5 23.5C19.5 20.5 22 18.5 25 18.5C28 18.5 30.5 20.5 30.5 23.5V42.5H19.5V23.5Z"
            fill="#1B2840"
            stroke="#E2C483"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M33.5 23.5C33.5 20.5 36 18.5 39 18.5C42 18.5 44.5 20.5 44.5 23.5V42.5H33.5V23.5Z"
            fill="#1B2840"
            stroke="#E2C483"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          {/* Engraved commandment lines */}
          <path
            d="M22.5 25.5H27.5M22.5 30H27.5M22.5 34.5H27.5M36.5 25.5H41.5M36.5 30H41.5M36.5 34.5H41.5"
            stroke="#C5A059"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          {/* Base plinth */}
          <path
            d="M17 44.5H47"
            stroke="#C5A059"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </>
      )}

      {testament === 'DC' && (
        <>
          {/* Architectural scroll body */}
          <rect
            x="21"
            y="18"
            width="22"
            height="28"
            rx="1.5"
            fill="#F1EFEA"
            stroke="#C5A059"
            strokeWidth="1.6"
          />
          {/* Rolled top and bottom cylinders */}
          <rect
            x="18.5"
            y="16.5"
            width="27"
            height="4"
            rx="2"
            fill="#1B2840"
            stroke="#E2C483"
            strokeWidth="1.4"
          />
          <rect
            x="18.5"
            y="43.5"
            width="27"
            height="4"
            rx="2"
            fill="#1B2840"
            stroke="#E2C483"
            strokeWidth="1.4"
          />
          {/* Scroll ruled lines */}
          <path
            d="M25.5 25.5H38.5M25.5 30.5H38.5M25.5 35.5H33"
            stroke="#64748B"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          {/* Antique brass seal */}
          <circle
            cx="39"
            cy="39"
            r="4.5"
            fill="#C5A059"
            stroke="#8C6D32"
            strokeWidth="1.3"
          />
          <path
            d="M39 37V41M37 39H41"
            stroke="#131D31"
            strokeWidth="1.3"
            strokeLinecap="round"
          />
        </>
      )}

      {testament === 'NT' && (
        <>
          {/* Radiant halo ring */}
          <circle
            cx="32"
            cy="29"
            r="11.5"
            stroke="#C5A059"
            strokeWidth="1.4"
            opacity="0.8"
          />
          {/* Crisp brass Latin cross */}
          <path
            d="M32 16.5V47.5M22 27.5H42"
            stroke="#E2C483"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
          {/* Architectural serif terminals */}
          <path
            d="M29.5 16.5H34.5M29.5 47.5H34.5M22 25V30M42 25V30"
            stroke="#C5A059"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </>
      )}
    </svg>
  );
}
