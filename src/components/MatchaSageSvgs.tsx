export interface MatchaSvgProps {
  className?: string;
}

export interface MatchaChapterEmblemProps {
  category?: string;
  className?: string;
}

/**
 * 26x26 calm sage-green linen Bible with gold cross and honey-gold bookmark ribbon.
 */
export function MatchaBibleLogoSvg({ className }: MatchaSvgProps) {
  return (
    <svg
      width="26"
      height="26"
      viewBox="0 0 26 26"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      {/* Honey-gold bookmark ribbon peeking beneath the pages */}
      <path
        d="M15.2 19.4V24.6L17.1 23.1L19 24.6V19.4H15.2Z"
        fill="#E3BA62"
        stroke="#C28532"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />

      {/* Oat cream page block giving linen-bound book depth */}
      <path
        d="M6.2 20.8H20.4C21.2 20.8 21.8 20.2 21.8 19.4V6.2C21.8 5.4 21.2 4.8 20.4 4.8H19.2"
        fill="#FCFDF9"
        stroke="#2B4F37"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M8.5 19.3H20.2"
        stroke="#CBE0C8"
        strokeWidth="1"
        strokeLinecap="round"
      />

      {/* Eucalyptus sage linen cover */}
      <rect
        x="4.2"
        y="3.2"
        width="15.8"
        height="17.2"
        rx="2.6"
        fill="#3E6B4C"
        stroke="#2B4F37"
        strokeWidth="1.35"
      />

      {/* Deep forest-sage spine binding */}
      <path
        d="M7.6 3.5V20.1"
        stroke="#2B4F37"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <rect
        x="4.6"
        y="3.6"
        width="2.6"
        height="16.4"
        rx="1.2"
        fill="#2B4F37"
      />

      {/* Gold embossed Latin cross on the cover */}
      <path
        d="M13.5 7.4V15.2"
        stroke="#E3BA62"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
      <path
        d="M10.7 10.2H16.3"
        stroke="#E3BA62"
        strokeWidth="1.75"
        strokeLinecap="round"
      />

      {/* Subtle linen corner highlight */}
      <circle cx="17.2" cy="5.8" r="0.8" fill="#9ACAA6" />
    </svg>
  );
}

/**
 * 50x36 morning honey sun rising behind a delicate pressed eucalyptus and olive branch sprig.
 */
export function MatchaOliveMorningSvg({ className }: MatchaSvgProps) {
  return (
    <svg
      width="50"
      height="36"
      viewBox="0 0 50 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      {/* Soft morning mist halo */}
      <circle cx="25" cy="18" r="13.5" fill="#F3F6EF" />
      <circle
        cx="25"
        cy="18"
        r="10.2"
        fill="#FCFDF9"
        stroke="#CBE0C8"
        strokeWidth="1"
      />

      {/* Morning honey sun */}
      <circle
        cx="25"
        cy="17.5"
        r="6.2"
        fill="#E3BA62"
        stroke="#C28532"
        strokeWidth="1.1"
      />

      {/* Gentle sun rays */}
      <path
        d="M25 7.6V9.3M17.2 10.6L18.4 11.8M32.8 10.6L31.6 11.8M14.2 17.5H15.9M34.1 17.5H35.8"
        stroke="#C28532"
        strokeWidth="1.15"
        strokeLinecap="round"
      />

      {/* Delicate arching olive/eucalyptus stem */}
      <path
        d="M9.5 28.5C15.8 26.8 24.5 22.8 39.2 13.8"
        stroke="#2B4F37"
        strokeWidth="1.35"
        strokeLinecap="round"
      />

      {/* Pressed eucalyptus and olive leaves along the sprig */}
      <path
        d="M15.8 26.2C14.2 22.4 16.4 19.6 19.8 20.4C20.3 23.8 18.4 25.8 15.8 26.2Z"
        fill="#9ACAA6"
        stroke="#2B4F37"
        strokeWidth="1.1"
        strokeLinejoin="round"
      />
      <path
        d="M18.6 25.4C21.8 26.8 23.6 29.4 21.2 31.2C18.5 30.8 17.4 28.1 18.6 25.4Z"
        fill="#CBE0C8"
        stroke="#2B4F37"
        strokeWidth="1.1"
        strokeLinejoin="round"
      />
      <path
        d="M24.2 22.4C22.9 18.8 25.4 16.2 28.5 17.4C28.8 20.6 26.9 22.2 24.2 22.4Z"
        fill="#7AAE87"
        stroke="#2B4F37"
        strokeWidth="1.1"
        strokeLinejoin="round"
      />
      <path
        d="M27.6 20.6C30.8 21.8 32.5 24.4 30.2 26.2C27.5 25.8 26.4 23.1 27.6 20.6Z"
        fill="#9ACAA6"
        stroke="#2B4F37"
        strokeWidth="1.1"
        strokeLinejoin="round"
      />
      <path
        d="M32.4 17.8C31.5 14.4 33.8 12.1 36.8 13.2C37.1 16.1 35.1 17.6 32.4 17.8Z"
        fill="#CBE0C8"
        stroke="#2B4F37"
        strokeWidth="1.1"
        strokeLinejoin="round"
      />
      <path
        d="M38.8 14C40.4 11.4 43.2 11.2 44.2 13.4C42.6 15.4 40.3 15.6 38.8 14Z"
        fill="#7AAE87"
        stroke="#2B4F37"
        strokeWidth="1.1"
        strokeLinejoin="round"
      />

      {/* Tiny honey-gold olive fruit */}
      <ellipse
        cx="22.8"
        cy="24.2"
        rx="1.6"
        ry="2.1"
        transform="rotate(24 22.8 24.2)"
        fill="#E3BA62"
        stroke="#C28532"
        strokeWidth="1"
      />
    </svg>
  );
}

/**
 * 160x18 minimalist pressed olive branch divider with sage leaves and honey-gold olive.
 */
export function MatchaBranchDividerSvg({ className }: MatchaSvgProps) {
  return (
    <svg
      width="160"
      height="18"
      viewBox="0 0 160 18"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      {/* Left and right hairline rules */}
      <path
        d="M6 9H54"
        stroke="#CBE0C8"
        strokeWidth="1.1"
        strokeLinecap="round"
      />
      <path
        d="M106 9H154"
        stroke="#CBE0C8"
        strokeWidth="1.1"
        strokeLinecap="round"
      />

      {/* Central pressed stem */}
      <path
        d="M58 9C69 9.8 91 8.2 102 9"
        stroke="#3E6B4C"
        strokeWidth="1.25"
        strokeLinecap="round"
      />

      {/* Left sage leaves */}
      <path
        d="M68 8.9C65.4 5.8 68.2 3.2 71.8 4.8C72.2 7.2 70.3 8.8 68 8.9Z"
        fill="#9ACAA6"
        stroke="#2B4F37"
        strokeWidth="1"
        strokeLinejoin="round"
      />
      <path
        d="M71.5 9.1C69.2 12.2 71.8 14.8 75.2 13.1C75.6 10.8 73.8 9.2 71.5 9.1Z"
        fill="#CBE0C8"
        stroke="#2B4F37"
        strokeWidth="1"
        strokeLinejoin="round"
      />

      {/* Center honey-gold olive */}
      <ellipse
        cx="80"
        cy="9"
        rx="2.6"
        ry="1.9"
        fill="#E3BA62"
        stroke="#C28532"
        strokeWidth="1.05"
      />

      {/* Right sage leaves */}
      <path
        d="M88.5 8.9C86.2 5.8 88.8 3.2 92.2 4.9C92.6 7.2 90.8 8.8 88.5 8.9Z"
        fill="#CBE0C8"
        stroke="#2B4F37"
        strokeWidth="1"
        strokeLinejoin="round"
      />
      <path
        d="M92 9.1C89.4 12.2 92.2 14.8 95.8 13.2C96.2 10.8 94.3 9.2 92 9.1Z"
        fill="#9ACAA6"
        stroke="#2B4F37"
        strokeWidth="1"
        strokeLinejoin="round"
      />

      {/* Terminal leaf buds */}
      <circle cx="56" cy="9" r="1.2" fill="#7AAE87" />
      <circle cx="104" cy="9" r="1.2" fill="#7AAE87" />
    </svg>
  );
}

/**
 * 20x26 deep forest-sage notched bookmark ribbon with honey-gold leaf and cross emblem.
 */
export function MatchaBookmarkRibbonSvg({ className }: MatchaSvgProps) {
  return (
    <svg
      width="20"
      height="26"
      viewBox="0 0 20 26"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      {/* Deep forest-sage notched bookmark ribbon */}
      <path
        d="M4.2 2.4C4.2 1.85 4.65 1.4 5.2 1.4H14.8C15.35 1.4 15.8 1.85 15.8 2.4V23.6L10 19.4L4.2 23.6V2.4Z"
        fill="#3E6B4C"
        stroke="#2B4F37"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />

      {/* Subtle stitched inner border */}
      <path
        d="M6.2 3.4H13.8V19.6L10 16.9L6.2 19.6V3.4Z"
        stroke="#9ACAA6"
        strokeWidth="0.85"
        strokeDasharray="1.8 1.4"
        strokeLinejoin="round"
      />

      {/* Honey-gold cross emblem */}
      <path
        d="M10 6.4V12.6"
        stroke="#E3BA62"
        strokeWidth="1.45"
        strokeLinecap="round"
      />
      <path
        d="M7.6 8.8H12.4"
        stroke="#E3BA62"
        strokeWidth="1.45"
        strokeLinecap="round"
      />

      {/* Small pressed leaf accent below cross */}
      <path
        d="M10 14.8C8.6 13.8 8.7 12.2 10 11.8C11.3 12.2 11.4 13.8 10 14.8Z"
        fill="#E3BA62"
      />
    </svg>
  );
}

/**
 * 16x16 olive-wood sage rosary beads arch and honey-gold cross.
 */
export function MatchaRosaryMiniSvg({ className }: MatchaSvgProps) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      {/* Delicate cord arch */}
      <path
        d="M3.2 8.2C2.8 4.6 5 2.2 8 2.2C11 2.2 13.2 4.6 12.8 8.2C12.5 10.2 10.6 11.4 8 11.4C5.4 11.4 3.5 10.2 3.2 8.2Z"
        stroke="#2B4F37"
        strokeWidth="1"
      />

      {/* Olive-wood sage beads */}
      <circle cx="8" cy="2.2" r="1.15" fill="#7AAE87" stroke="#2B4F37" strokeWidth="0.75" />
      <circle cx="4.8" cy="3.4" r="1.1" fill="#9ACAA6" stroke="#2B4F37" strokeWidth="0.75" />
      <circle cx="11.2" cy="3.4" r="1.1" fill="#9ACAA6" stroke="#2B4F37" strokeWidth="0.75" />
      <circle cx="3.2" cy="6.4" r="1.1" fill="#7AAE87" stroke="#2B4F37" strokeWidth="0.75" />
      <circle cx="12.8" cy="6.4" r="1.1" fill="#7AAE87" stroke="#2B4F37" strokeWidth="0.75" />
      <circle cx="4.8" cy="9.7" r="1.1" fill="#9ACAA6" stroke="#2B4F37" strokeWidth="0.75" />
      <circle cx="11.2" cy="9.7" r="1.1" fill="#9ACAA6" stroke="#2B4F37" strokeWidth="0.75" />

      {/* Centerpiece medal */}
      <circle cx="8" cy="11.4" r="1.25" fill="#E3BA62" stroke="#C28532" strokeWidth="0.8" />

      {/* Honey-gold cross */}
      <path
        d="M8 12.6V15.3M6.6 13.8H9.4"
        stroke="#C28532"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * 44x44 warm glowing brass and honey sanctuary oil lamp with subtle olive-leaf wreath.
 */
export function MatchaSanctuaryLampSvg({ className }: MatchaSvgProps) {
  return (
    <svg
      width="44"
      height="44"
      viewBox="0 0 44 44"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      {/* Oat cream sanctuary halo */}
      <circle cx="22" cy="22" r="19" fill="#F3F6EF" stroke="#CBE0C8" strokeWidth="1.1" />

      {/* Subtle olive-leaf wreath framing the bottom */}
      <path
        d="M11.2 29.8C13.8 34.4 17.6 36.8 22 36.8C26.4 36.8 30.2 34.4 32.8 29.8"
        stroke="#3E6B4C"
        strokeWidth="1.15"
        strokeLinecap="round"
      />
      <path
        d="M12.2 30.8C10.4 28.8 10.8 26.4 12.8 26.4C14 27.6 13.8 29.6 12.2 30.8Z"
        fill="#9ACAA6"
        stroke="#2B4F37"
        strokeWidth="0.95"
      />
      <path
        d="M16.2 34.6C14.2 33.4 14 31 15.9 30.4C17.4 31.2 17.6 33.1 16.2 34.6Z"
        fill="#7AAE87"
        stroke="#2B4F37"
        strokeWidth="0.95"
      />
      <path
        d="M31.8 30.8C33.6 28.8 33.2 26.4 31.2 26.4C30 27.6 30.2 29.6 31.8 30.8Z"
        fill="#9ACAA6"
        stroke="#2B4F37"
        strokeWidth="0.95"
      />
      <path
        d="M27.8 34.6C29.8 33.4 30 31 28.1 30.4C26.6 31.2 26.4 33.1 27.8 34.6Z"
        fill="#7AAE87"
        stroke="#2B4F37"
        strokeWidth="0.95"
      />

      {/* Lamp suspension chains */}
      <path
        d="M22 6.8V11.2M22 11.2L16.4 22.6M22 11.2L27.6 22.6"
        stroke="#C28532"
        strokeWidth="1.15"
        strokeLinecap="round"
      />
      <circle cx="22" cy="11.2" r="1.3" fill="#E3BA62" stroke="#C28532" strokeWidth="0.9" />

      {/* Warm glowing flame */}
      <path
        d="M22 14.5C23.8 16.8 24.4 18.6 23.8 20.1C23.3 21.1 22.7 21.6 22 21.6C21.3 21.6 20.7 21.1 20.2 20.1C19.6 18.6 20.2 16.8 22 14.5Z"
        fill="#E3BA62"
        stroke="#C28532"
        strokeWidth="1"
        strokeLinejoin="round"
      />
      <circle cx="22" cy="19.3" r="1.1" fill="#FCFDF9" />

      {/* Glass sanctuary vessel */}
      <path
        d="M17.4 20.8H26.6L25.5 25.4H18.5L17.4 20.8Z"
        fill="#FCFDF9"
        stroke="#C28532"
        strokeWidth="1.15"
        strokeLinejoin="round"
      />

      {/* Brass/honey lamp bowl and finial */}
      <path
        d="M15.4 24.4H28.6C28.1 27.4 25.4 29.4 22 29.4C18.6 29.4 15.9 27.4 15.4 24.4Z"
        fill="#E3BA62"
        stroke="#C28532"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <path
        d="M22 29.4V31.6"
        stroke="#C28532"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
      <circle cx="22" cy="32.4" r="1.2" fill="#E3BA62" stroke="#C28532" strokeWidth="0.9" />
    </svg>
  );
}

/**
 * 28x28 delicate olive wreath enclosing a clean cross and tiny honey leaf.
 */
export function MatchaBotanicalHeartSvg({ className }: MatchaSvgProps) {
  return (
    <svg
      width="28"
      height="28"
      viewBox="0 0 28 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      {/* Soft oat cream medallion */}
      <circle cx="14" cy="14" r="12.2" fill="#F3F6EF" stroke="#CBE0C8" strokeWidth="1" />

      {/* Left and right olive wreath arcs */}
      <path
        d="M12.2 22.8C7.6 21.6 5.2 17.6 5.4 12.8C5.6 9.4 7.6 6.6 10.6 5.2"
        stroke="#2B4F37"
        strokeWidth="1.15"
        strokeLinecap="round"
      />
      <path
        d="M15.8 22.8C20.4 21.6 22.8 17.6 22.6 12.8C22.4 9.4 20.4 6.6 17.4 5.2"
        stroke="#2B4F37"
        strokeWidth="1.15"
        strokeLinecap="round"
      />

      {/* Pressed olive leaves around wreath */}
      <path
        d="M6.2 16.4C4.2 15.2 4.2 12.8 6.4 12.4C7.6 13.6 7.4 15.4 6.2 16.4Z"
        fill="#9ACAA6"
        stroke="#2B4F37"
        strokeWidth="0.95"
      />
      <path
        d="M7.8 9.8C6 8.2 6.6 6 8.8 6.2C9.8 7.4 9.3 9 7.8 9.8Z"
        fill="#CBE0C8"
        stroke="#2B4F37"
        strokeWidth="0.95"
      />
      <path
        d="M21.8 16.4C23.8 15.2 23.8 12.8 21.6 12.4C20.4 13.6 20.6 15.4 21.8 16.4Z"
        fill="#9ACAA6"
        stroke="#2B4F37"
        strokeWidth="0.95"
      />
      <path
        d="M20.2 9.8C22 8.2 21.4 6 19.2 6.2C18.2 7.4 18.7 9 20.2 9.8Z"
        fill="#CBE0C8"
        stroke="#2B4F37"
        strokeWidth="0.95"
      />

      {/* Clean center cross */}
      <path
        d="M14 8.6V18.4"
        stroke="#2B4F37"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M10.8 11.8H17.2"
        stroke="#2B4F37"
        strokeWidth="1.5"
        strokeLinecap="round"
      />

      {/* Tiny honey leaf at base of wreath */}
      <path
        d="M14 23.8C12.4 22.6 12.5 20.6 14 20C15.5 20.6 15.6 22.6 14 23.8Z"
        fill="#E3BA62"
        stroke="#C28532"
        strokeWidth="0.9"
      />
    </svg>
  );
}

/**
 * 28x28 open botanical study Bible with pressed sage leaf and bookmark ribbon.
 */
export function MatchaHerbariumBookSvg({ className }: MatchaSvgProps) {
  return (
    <svg
      width="28"
      height="28"
      viewBox="0 0 28 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      {/* Sage cover backing */}
      <rect
        x="2.2"
        y="6.2"
        width="23.6"
        height="16.4"
        rx="2.2"
        fill="#3E6B4C"
        stroke="#2B4F37"
        strokeWidth="1.2"
      />

      {/* Left oat cream page */}
      <path
        d="M4 6.6C7.6 5.6 11.2 6.2 14 7.8V21.2C11.2 19.8 7.6 19.4 4 20.4V6.6Z"
        fill="#FCFDF9"
        stroke="#2B4F37"
        strokeWidth="1.15"
        strokeLinejoin="round"
      />

      {/* Right oat cream page */}
      <path
        d="M24 6.6C20.4 5.6 16.8 6.2 14 7.8V21.2C16.8 19.8 20.4 19.4 24 20.4V6.6Z"
        fill="#F3F6EF"
        stroke="#2B4F37"
        strokeWidth="1.15"
        strokeLinejoin="round"
      />

      {/* Fine scripture lines on left page */}
      <path
        d="M6.4 10.2H11.4M6.4 13H11.4M6.4 15.8H10.2"
        stroke="#CBE0C8"
        strokeWidth="1.1"
        strokeLinecap="round"
      />

      {/* Pressed sage leaf specimen on right page */}
      <path
        d="M19 16.8V10.4"
        stroke="#2B4F37"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <path
        d="M19 15.2C16.8 14.2 16.6 11.4 19 10C21.4 11.4 21.2 14.2 19 15.2Z"
        fill="#9ACAA6"
        stroke="#2B4F37"
        strokeWidth="1"
        strokeLinejoin="round"
      />

      {/* Honey-gold bookmark ribbon */}
      <path
        d="M13 20.6V25.6L14.2 24.4L15.4 25.6V20.6H13Z"
        fill="#E3BA62"
        stroke="#C28532"
        strokeWidth="1"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * 64x58 calm flat botanical scripture scenes by Bible category.
 * Supports: 'psalms' (default), 'gospels', 'pentateuch', 'prophets', 'epistles', 'wisdom'.
 */
export function MatchaChapterEmblemSvg({
  category = 'psalms',
  className,
}: MatchaChapterEmblemProps) {
  const key = category.toLowerCase();

  return (
    <svg
      width="64"
      height="58"
      viewBox="0 0 64 58"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      {/* Pressed herbarium specimen card frame */}
      <rect
        x="2"
        y="2"
        width="60"
        height="54"
        rx="10"
        fill="#FCFDF9"
        stroke="#CBE0C8"
        strokeWidth="1.2"
      />
      <rect x="5" y="5" width="54" height="48" rx="7.5" fill="#F3F6EF" />

      {key === 'gospels' && (
        <g>
          {/* Olive Garden Dawn: morning sun, simple cross silhouette, olive tree */}
          <circle
            cx="44"
            cy="17"
            r="6.2"
            fill="#E3BA62"
            stroke="#C28532"
            strokeWidth="1.1"
          />
          <path
            d="M5 42C16 35 30 34 59 41V46.5C59 50.1 56.1 53 52.5 53H11.5C7.9 53 5 50.1 5 46.5V42Z"
            fill="#9ACAA6"
          />
          <path
            d="M5 45.5C22 41 42 41.5 59 45.5V46.5C59 50.1 56.1 53 52.5 53H11.5C7.9 53 5 50.1 5 46.5V45.5Z"
            fill="#7AAE87"
          />
          {/* Olive tree trunk and canopy */}
          <path
            d="M19.5 42V29.5M19.5 34L15.5 30.5M19.5 32.5L23.2 29.8"
            stroke="#2B4F37"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <circle
            cx="15"
            cy="26.5"
            r="5.5"
            fill="#7AAE87"
            stroke="#2B4F37"
            strokeWidth="1.1"
          />
          <circle
            cx="23.5"
            cy="26"
            r="5"
            fill="#9ACAA6"
            stroke="#2B4F37"
            strokeWidth="1.1"
          />
          <circle
            cx="19.5"
            cy="22"
            r="5.5"
            fill="#CBE0C8"
            stroke="#2B4F37"
            strokeWidth="1.1"
          />
          {/* Simple cross silhouette on the hill */}
          <path
            d="M41.5 24.5V39.5M36.5 29H46.5"
            stroke="#2B4F37"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </g>
      )}

      {key === 'pentateuch' && (
        <g>
          {/* Desert Mountains, Stone Tablets & Warm Sun */}
          <circle
            cx="46.5"
            cy="15.5"
            r="5.5"
            fill="#E3BA62"
            stroke="#C28532"
            strokeWidth="1.1"
          />
          {/* Layered desert ridges */}
          <path
            d="M5 42L21 22L36 42H5Z"
            fill="#CBE0C8"
            stroke="#3E6B4C"
            strokeWidth="1.1"
            strokeLinejoin="round"
          />
          <path
            d="M24 42L40 24L59 42H24Z"
            fill="#9ACAA6"
            stroke="#3E6B4C"
            strokeWidth="1.1"
            strokeLinejoin="round"
          />
          <path
            d="M5 42H59V46.5C59 50.1 56.1 53 52.5 53H11.5C7.9 53 5 50.1 5 46.5V42Z"
            fill="#E3BA62"
          />
          {/* Two stone tablets */}
          <path
            d="M22.5 46V31.5C22.5 29.3 24.3 27.5 26.5 27.5C28.7 27.5 30.5 29.3 30.5 31.5V46H22.5Z"
            fill="#FCFDF9"
            stroke="#1F2A22"
            strokeWidth="1.2"
          />
          <path
            d="M32.5 46V31.5C32.5 29.3 34.3 27.5 36.5 27.5C38.7 27.5 40.5 29.3 40.5 31.5V46H32.5Z"
            fill="#FCFDF9"
            stroke="#1F2A22"
            strokeWidth="1.2"
          />
          <path
            d="M24.8 33.5H28.2M24.8 37H28.2M24.8 40.5H28.2M34.8 33.5H38.2M34.8 37H38.2M34.8 40.5H38.2"
            stroke="#7AAE87"
            strokeWidth="1.1"
            strokeLinecap="round"
          />
        </g>
      )}

      {key === 'prophets' && (
        <g>
          {/* Pressed Scroll & Warm Honey Morning Light */}
          <circle cx="32" cy="24" r="14" fill="#E3BA62" opacity="0.35" />
          <circle cx="32" cy="15.5" r="4.5" fill="#E3BA62" stroke="#C28532" strokeWidth="1" />
          <path
            d="M32 8.2V9.8M24.5 11.2L25.7 12.4M39.5 11.2L38.3 12.4"
            stroke="#C28532"
            strokeWidth="1.15"
            strokeLinecap="round"
          />
          {/* Scroll parchment */}
          <rect
            x="17"
            y="22"
            width="30"
            height="22"
            rx="2"
            fill="#FCFDF9"
            stroke="#2B4F37"
            strokeWidth="1.25"
          />
          {/* Top and bottom scroll rollers */}
          <rect
            x="14"
            y="20.2"
            width="36"
            height="4.4"
            rx="2.2"
            fill="#CBE0C8"
            stroke="#2B4F37"
            strokeWidth="1.15"
          />
          <rect
            x="14"
            y="41.4"
            width="36"
            height="4.4"
            rx="2.2"
            fill="#CBE0C8"
            stroke="#2B4F37"
            strokeWidth="1.15"
          />
          {/* Script lines and tiny botanical seal */}
          <path
            d="M22.5 29H41.5M22.5 33H41.5M22.5 37H35.5"
            stroke="#7AAE87"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
        </g>
      )}

      {key === 'epistles' && (
        <g>
          {/* Parchment Epistle Scroll tied with Sage Cord & Olive Leaf */}
          <path
            d="M15 21.5C15 19.6 16.6 18 18.5 18H45.5C47.4 18 49 19.6 49 21.5V37.5C49 39.4 47.4 41 45.5 41H18.5C16.6 41 15 39.4 15 37.5V21.5Z"
            fill="#FCFDF9"
            stroke="#2B4F37"
            strokeWidth="1.25"
          />
          {/* Rolled parchment side curls */}
          <ellipse
            cx="15.5"
            cy="29.5"
            rx="2.5"
            ry="11.5"
            fill="#F3F6EF"
            stroke="#2B4F37"
            strokeWidth="1.15"
          />
          <ellipse
            cx="48.5"
            cy="29.5"
            rx="2.5"
            ry="11.5"
            fill="#CBE0C8"
            stroke="#2B4F37"
            strokeWidth="1.15"
          />
          {/* Sage cord wrap */}
          <path
            d="M32 17.5V41.5"
            stroke="#3E6B4C"
            strokeWidth="2.2"
          />
          <circle
            cx="32"
            cy="29.5"
            r="4.2"
            fill="#E3BA62"
            stroke="#C28532"
            strokeWidth="1.1"
          />
          {/* Olive leaf tucked under the seal */}
          <path
            d="M35.4 26.8C38.6 25.4 41.2 27.2 39.8 30.2C37.4 30.2 35.8 28.8 35.4 26.8Z"
            fill="#9ACAA6"
            stroke="#2B4F37"
            strokeWidth="1.05"
          />
          <path
            d="M21 25.5H27.5M21 29.5H26.5M21 33.5H27.5"
            stroke="#CBE0C8"
            strokeWidth="1.15"
            strokeLinecap="round"
          />
        </g>
      )}

      {key === 'wisdom' && (
        <g>
          {/* Lit Golden Oil Lamp on Stone & Olive Sprig */}
          {/* Stone plinth */}
          <rect
            x="13"
            y="41.5"
            width="38"
            height="6.5"
            rx="2.5"
            fill="#CBE0C8"
            stroke="#2B4F37"
            strokeWidth="1.15"
          />
          {/* Warm lamp flame */}
          <path
            d="M44.5 21.5C46.5 24 47 26.2 46 27.6C45.3 28.5 43.7 28.5 43 27.6C42 26.2 42.5 24 44.5 21.5Z"
            fill="#E3BA62"
            stroke="#C28532"
            strokeWidth="1.05"
          />
          <circle cx="44.5" cy="26.2" r="1" fill="#FCFDF9" />
          {/* Oil lamp body */}
          <path
            d="M22 33.5C22 30.2 25.6 28.5 31 28.5H40.5L44.2 31.8L38.5 37.5H25C23.2 37.5 22 35.8 22 33.5Z"
            fill="#E3BA62"
            stroke="#C28532"
            strokeWidth="1.25"
            strokeLinejoin="round"
          />
          {/* Lamp handle */}
          <path
            d="M23 31.2C19.5 30.2 18.2 33.8 21.5 35.5"
            stroke="#C28532"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          {/* Olive sprig resting beside lamp */}
          <path
            d="M15 41.2C20 39.8 26 39.6 32.5 40.6"
            stroke="#2B4F37"
            strokeWidth="1.15"
            strokeLinecap="round"
          />
          <path
            d="M19.5 39.8C18.5 37.6 20.5 36.2 22.6 37.4C22.4 39.2 21 40 19.5 39.8Z"
            fill="#9ACAA6"
            stroke="#2B4F37"
            strokeWidth="0.95"
          />
          <path
            d="M25.5 39.6C24.8 37.5 26.8 36.4 28.6 37.6C28.4 39.2 27 39.8 25.5 39.6Z"
            fill="#7AAE87"
            stroke="#2B4F37"
            strokeWidth="0.95"
          />
        </g>
      )}

      {key !== 'gospels' &&
        key !== 'pentateuch' &&
        key !== 'prophets' &&
        key !== 'epistles' &&
        key !== 'wisdom' && (
          <g>
            {/* Psalms (default): Green Pasture Hills, Quiet Waters Brook, Cypress Tree & Morning Sun */}
            <circle
              cx="46"
              cy="15.5"
              r="5.6"
              fill="#E3BA62"
              stroke="#C28532"
              strokeWidth="1.1"
            />
            {/* Distant pasture hill */}
            <path
              d="M5 37.5C16 28.5 32 29.5 59 36.5V46.5C59 50.1 56.1 53 52.5 53H11.5C7.9 53 5 50.1 5 46.5V37.5Z"
              fill="#CBE0C8"
            />
            {/* Foreground sage meadow */}
            <path
              d="M5 42C22 36.5 42 37.5 59 42.5V46.5C59 50.1 56.1 53 52.5 53H11.5C7.9 53 5 50.1 5 46.5V42Z"
              fill="#9ACAA6"
            />
            {/* Quiet waters brook in morning mist blue */}
            <path
              d="M25 53C27.5 47 32.5 44.5 37.5 42C41.5 40 44.5 38 46.5 36.5C43 38.5 38.2 40.2 33.8 42.2C27.2 45.2 21.5 48.5 18.5 53H25Z"
              fill="#9CC4D6"
            />
            {/* Cypress tree */}
            <path
              d="M17.5 41.5V34"
              stroke="#2B4F37"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
            <path
              d="M17.5 17.5C20.8 22.8 22.2 29.2 21.4 35.5C20.2 36.6 14.8 36.6 13.6 35.5C12.8 29.2 14.2 22.8 17.5 17.5Z"
              fill="#3E6B4C"
              stroke="#2B4F37"
              strokeWidth="1.15"
              strokeLinejoin="round"
            />
          </g>
        )}
    </svg>
  );
}
