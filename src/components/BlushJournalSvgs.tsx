export interface BlushSvgProps {
  className?: string;
}

export interface BlushChapterStickerProps {
  category?: string;
  className?: string;
}

/**
 * 26x26 cute blush pocket Bible journal with white cross on cover and gold ribbon bookmark.
 */
export function BlushBibleLogoSvg({ className }: BlushSvgProps) {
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
      {/* Gold ribbon bookmark peeking beneath the pages */}
      <path
        d="M15.2 19.5V24.6L17.1 23.1L19 24.6V19.5H15.2Z"
        fill="#FCE08B"
        stroke="#C58F52"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />

      {/* Cream page edges giving pocket-book depth */}
      <path
        d="M6.2 20.8H20.4C21.2 20.8 21.8 20.2 21.8 19.4V6.3C21.8 5.5 21.2 4.9 20.4 4.9H19.4"
        fill="#FFFBF6"
        stroke="#D96B8A"
        strokeWidth="1.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M6.5 19.2H20.2"
        stroke="#F9B8CB"
        strokeWidth="1.1"
        strokeLinecap="round"
      />

      {/* Blush leather Bible cover */}
      <rect
        x="4.2"
        y="2.4"
        width="16"
        height="18.2"
        rx="3.2"
        fill="#F9B8CB"
        stroke="#B84D6C"
        strokeWidth="1.4"
      />

      {/* Soft cream-blush spine band */}
      <path
        d="M7.4 2.4H6.8C5.36 2.4 4.2 3.56 4.2 5V18C4.2 19.44 5.36 20.6 6.8 20.6H7.4V2.4Z"
        fill="#FFE6EC"
        stroke="#B84D6C"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />

      {/* Crisp white cross on cover */}
      <path
        d="M13.8 6.4V15.4M10.8 9.4H16.8"
        stroke="#FFFBF6"
        strokeWidth="2.3"
        strokeLinecap="round"
      />
      <path
        d="M13.8 6.4V15.4M10.8 9.4H16.8"
        stroke="#D96B8A"
        strokeWidth="0.45"
        strokeLinecap="round"
        opacity="0.35"
      />

      {/* Tiny buttercream sparkle */}
      <path
        d="M22.2 2.2L22.7 3.5L24 4L22.7 4.5L22.2 5.8L21.7 4.5L20.4 4L21.7 3.5L22.2 2.2Z"
        fill="#FCE08B"
        stroke="#E0A12B"
        strokeWidth="0.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * 48x36 cute peace dove carrying a sage-green olive branch for the Daily Word postcard.
 */
export function BlushPeaceDoveSvg({ className }: BlushSvgProps) {
  return (
    <svg
      width="48"
      height="36"
      viewBox="0 0 48 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      {/* Soft blush pastel halo behind dove */}
      <circle cx="22.5" cy="18.5" r="13.5" fill="#FFE6EC" opacity="0.65" />
      <circle cx="33.5" cy="11.5" r="5.5" fill="#FFF4CC" opacity="0.7" />

      {/* Back wing in soft blush */}
      <path
        d="M21 15.2C18.5 8.5 12.2 4.6 8.2 5.6C9.2 9.4 11.4 13.6 15.2 16.5L21 15.2Z"
        fill="#F9B8CB"
        stroke="#B84D6C"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Olive branch stem held in beak */}
      <path
        d="M32.8 14.5C36.8 14.9 40.5 16.4 43.8 19.2"
        stroke="#6A9A78"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      {/* Olive leaves */}
      <path
        d="M37.4 15.6C38.6 12.6 41.2 11.5 42.8 12.4C42.2 14.5 39.8 16.1 37.4 15.6Z"
        fill="#A7E8BD"
        stroke="#6A9A78"
        strokeWidth="1.1"
        strokeLinejoin="round"
      />
      <path
        d="M36.8 15.9C36.6 18.8 38.4 20.9 40.2 21C40.6 18.9 39.1 16.6 36.8 15.9Z"
        fill="#CDEFD8"
        stroke="#6A9A78"
        strokeWidth="1.1"
        strokeLinejoin="round"
      />
      <path
        d="M41.3 17.5C42.8 15.5 45.2 15.3 46.2 16.6C45.1 18.2 42.9 18.6 41.3 17.5Z"
        fill="#A7E8BD"
        stroke="#6A9A78"
        strokeWidth="1.05"
        strokeLinejoin="round"
      />
      {/* Tiny golden olive fruit */}
      <circle cx="41.4" cy="19.8" r="1.5" fill="#FCE08B" stroke="#E0A12B" strokeWidth="0.9" />

      {/* Dove cream body and tail */}
      <path
        d="M11.6 25.4L5.2 27.6C6.4 25.1 7.6 23.2 9.4 21.6L6.6 21.1C8.8 19.3 11.4 18.5 14.2 18.5C17.8 18.5 21.3 16.3 23.5 13.6C25.2 11.5 27.4 10.6 29.5 11.2C31.5 11.8 32.8 13.4 32.7 15.3C32.6 17.4 31 19.3 29.2 21C26.4 23.6 23.3 26.8 18.3 27.2C15.5 27.4 13.4 26.6 11.6 25.4Z"
        fill="#FFFBF6"
        stroke="#B84D6C"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Warm gold beak */}
      <path
        d="M32.4 13.8L35.4 14.5L32.4 15.7Z"
        fill="#FCE08B"
        stroke="#E0A12B"
        strokeWidth="1.1"
        strokeLinejoin="round"
      />

      {/* Front scalloped cream wing */}
      <path
        d="M23.2 17.5C20.5 11.8 15.4 9.2 11.6 10.4C12.2 14.4 14.6 18.6 18.9 20.6C20.6 21.4 22.4 20.8 23.2 19.6"
        fill="#FFFBF6"
        stroke="#B84D6C"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M15.4 13.8C16.8 15.4 18.4 16.7 20.2 17.6"
        stroke="#F9B8CB"
        strokeWidth="1.2"
        strokeLinecap="round"
      />

      {/* Sweet calm eye and blush cheek */}
      <path
        d="M28.1 13.9C28.6 13.3 29.4 13.3 29.9 13.9"
        stroke="#3A2D2E"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <circle cx="29.9" cy="15.8" r="1.4" fill="#F9B8CB" opacity="0.85" />

      {/* Gentle buttercream sparkles */}
      <path
        d="M36.2 5.2L36.8 6.8L38.4 7.4L36.8 8L36.2 9.6L35.6 8L34 7.4L35.6 6.8L36.2 5.2Z"
        fill="#FCE08B"
        stroke="#E0A12B"
        strokeWidth="0.65"
        strokeLinejoin="round"
      />
      <circle cx="9.2" cy="14.2" r="1.2" fill="#D8CCFF" />
      <circle cx="25.2" cy="30.6" r="1.1" fill="#F9B8CB" />
    </svg>
  );
}

/**
 * 150x18 delicate dashed blush divider with centered sage & pink botanical leaves and golden star sparkle.
 */
export function BlushSprigDividerSvg({ className }: BlushSvgProps) {
  return (
    <svg
      width="150"
      height="18"
      viewBox="0 0 150 18"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      {/* Left dashed blush line */}
      <circle cx="5" cy="9" r="1.5" fill="#F9B8CB" />
      <path
        d="M10 9H52"
        stroke="#F9B8CB"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeDasharray="3 4.5"
      />

      {/* Right dashed blush line */}
      <path
        d="M98 9H140"
        stroke="#F9B8CB"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeDasharray="3 4.5"
      />
      <circle cx="145" cy="9" r="1.5" fill="#F9B8CB" />

      {/* Left botanical sprig */}
      <path
        d="M68 9.2C64 9.5 60.2 9.2 56.5 8.8"
        stroke="#6A9A78"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <path
        d="M63.8 9C62.4 5.9 59.6 4.8 57.6 5.6C58.4 7.8 60.8 9.3 63.8 9Z"
        fill="#A7E8BD"
        stroke="#6A9A78"
        strokeWidth="1"
        strokeLinejoin="round"
      />
      <path
        d="M64.8 9.5C63.6 12.6 60.9 13.7 59 12.9C59.8 10.7 62.1 9.2 64.8 9.5Z"
        fill="#CDEFD8"
        stroke="#6A9A78"
        strokeWidth="1"
        strokeLinejoin="round"
      />
      <circle cx="67.5" cy="6.2" r="2" fill="#FFE6EC" stroke="#D96B8A" strokeWidth="1" />

      {/* Right botanical sprig */}
      <path
        d="M82 9.2C86 9.5 89.8 9.2 93.5 8.8"
        stroke="#6A9A78"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <path
        d="M86.2 9C87.6 5.9 90.4 4.8 92.4 5.6C91.6 7.8 89.2 9.3 86.2 9Z"
        fill="#A7E8BD"
        stroke="#6A9A78"
        strokeWidth="1"
        strokeLinejoin="round"
      />
      <path
        d="M85.2 9.5C86.4 12.6 89.1 13.7 91 12.9C90.2 10.7 87.9 9.2 85.2 9.5Z"
        fill="#CDEFD8"
        stroke="#6A9A78"
        strokeWidth="1"
        strokeLinejoin="round"
      />
      <circle cx="82.5" cy="11.8" r="2" fill="#F9B8CB" stroke="#D96B8A" strokeWidth="1" />

      {/* Centered golden star sparkle */}
      <path
        d="M75 3.4L76.3 7.5L80.4 9L76.3 10.5L75 14.6L73.7 10.5L69.6 9L73.7 7.5L75 3.4Z"
        fill="#FCE08B"
        stroke="#E0A12B"
        strokeWidth="1"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * 20x26 cute berry-pink bookmark ribbon flag with buttercream star/cross emblem.
 */
export function BlushBookmarkRibbonSvg({ className }: BlushSvgProps) {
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
      {/* Berry-pink ribbon body with notched V tail */}
      <path
        d="M3.2 4C3.2 2.9 4.1 2 5.2 2H14.8C15.9 2 16.8 2.9 16.8 4V23.4L10 18.6L3.2 23.4V4Z"
        fill="#F9B8CB"
        stroke="#B84D6C"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />

      {/* Inner blush ribbon trim */}
      <path
        d="M5.4 4.4H14.6V19.6L10 16.4L5.4 19.6V4.4Z"
        fill="#D96B8A"
        opacity="0.22"
      />
      <path
        d="M5.6 4.5H14.4"
        stroke="#FFFBF6"
        strokeWidth="1.1"
        strokeLinecap="round"
        strokeDasharray="1.8 2.2"
      />

      {/* Buttercream star-cross emblem */}
      <path
        d="M10 6.8L11.1 9.8L14 10.8L11.1 11.8L10 14.8L8.9 11.8L6 10.8L8.9 9.8L10 6.8Z"
        fill="#FCE08B"
        stroke="#E0A12B"
        strokeWidth="0.95"
        strokeLinejoin="round"
      />
      <circle cx="10" cy="10.8" r="1.05" fill="#FFFBF6" />
    </svg>
  );
}

/**
 * 16x16 tiny pastel pink rosary beads arch and little cross.
 */
export function BlushRosaryMiniSvg({ className }: BlushSvgProps) {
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
      {/* Delicate rosary chain loop */}
      <path
        d="M8 9.6C4.8 9.6 2.8 7.5 2.8 5.2C2.8 3.2 5.1 1.8 8 1.8C10.9 1.8 13.2 3.2 13.2 5.2C13.2 7.5 11.2 9.6 8 9.6Z"
        stroke="#D96B8A"
        strokeWidth="1"
      />

      {/* Pastel pink rosary beads around the arch */}
      <circle cx="8" cy="2.1" r="1.25" fill="#F9B8CB" stroke="#B84D6C" strokeWidth="0.85" />
      <circle cx="4.7" cy="2.9" r="1.15" fill="#FFE6EC" stroke="#B84D6C" strokeWidth="0.85" />
      <circle cx="11.3" cy="2.9" r="1.15" fill="#FFE6EC" stroke="#B84D6C" strokeWidth="0.85" />
      <circle cx="3" cy="5.5" r="1.2" fill="#F9B8CB" stroke="#B84D6C" strokeWidth="0.85" />
      <circle cx="13" cy="5.5" r="1.2" fill="#F9B8CB" stroke="#B84D6C" strokeWidth="0.85" />
      <circle cx="4.8" cy="8.2" r="1.15" fill="#FFE6EC" stroke="#B84D6C" strokeWidth="0.85" />
      <circle cx="11.2" cy="8.2" r="1.15" fill="#FFE6EC" stroke="#B84D6C" strokeWidth="0.85" />

      {/* Tiny buttercream centerpiece medal */}
      <circle cx="8" cy="9.6" r="1.35" fill="#FCE08B" stroke="#E0A12B" strokeWidth="0.9" />

      {/* Little hanging cross */}
      <path
        d="M8 11V14.9M6.3 12.6H9.7"
        stroke="#B84D6C"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * 44x44 warm glowing cream prayer candle with soft halo rays and tiny cross on holder.
 */
export function BlushPrayerCandleSvg({ className }: BlushSvgProps) {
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
      {/* Warm circular halo glow behind flame */}
      <circle cx="22" cy="12.5" r="10.5" fill="#FFF4CC" opacity="0.72" />
      <circle cx="22" cy="12.5" r="6.8" fill="#FCE08B" opacity="0.4" />

      {/* Soft symmetrical halo rays */}
      <path
        d="M22 2.2V4.3M14.2 5.2L15.7 6.7M29.8 5.2L28.3 6.7M11.2 12.2H13.4M30.6 12.2H32.8"
        stroke="#E0A12B"
        strokeWidth="1.4"
        strokeLinecap="round"
      />

      {/* Luminous candle flame */}
      <path
        d="M22 6.2C22 6.2 25.4 10 25.4 12.7C25.4 14.6 23.9 16 22 16C20.1 16 18.6 14.6 18.6 12.7C18.6 10 22 6.2 22 6.2Z"
        fill="#FCE08B"
        stroke="#E0A12B"
        strokeWidth="1.25"
        strokeLinejoin="round"
      />
      <path
        d="M22 9.7C22 9.7 23.5 11.7 23.5 13C23.5 13.9 22.8 14.6 22 14.6C21.2 14.6 20.5 13.9 20.5 13C20.5 11.7 22 9.7 22 9.7Z"
        fill="#FFFBF6"
      />

      {/* Tiny candle wick */}
      <path d="M22 16V17.7" stroke="#3A2D2E" strokeWidth="1.3" strokeLinecap="round" />

      {/* Rounded cream pillar candle */}
      <rect
        x="15.4"
        y="17.8"
        width="13.2"
        height="16.4"
        rx="2.6"
        fill="#FFFBF6"
        stroke="#C58F52"
        strokeWidth="1.4"
      />
      {/* Gentle wax drip accent */}
      <path
        d="M15.6 20.5C16.8 20.5 17.5 22.4 18.6 22.4C19.6 22.4 20 20.8 21.1 20.8C22.2 20.8 22.6 23.4 23.8 23.4C24.9 23.4 25.3 21.2 26.6 21.2C27.4 21.2 28 20.7 28.4 20.5"
        stroke="#F9B8CB"
        strokeWidth="1.35"
        strokeLinecap="round"
      />

      {/* Blush ceramic holder cup & saucer */}
      <path
        d="M12.2 31.8H31.8C31.8 35.4 28.8 38.2 25 38.2H19C15.2 38.2 12.2 35.4 12.2 31.8Z"
        fill="#F9B8CB"
        stroke="#B84D6C"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <rect
        x="9.5"
        y="37.8"
        width="25"
        height="3.2"
        rx="1.6"
        fill="#FFE6EC"
        stroke="#B84D6C"
        strokeWidth="1.35"
      />

      {/* Tiny crisp cross emblem on the holder */}
      <path
        d="M22 33.1V36.8M20.4 34.7H23.6"
        stroke="#FFFBF6"
        strokeWidth="1.45"
        strokeLinecap="round"
      />

      {/* Delicate floating sparkles */}
      <path
        d="M9.6 19.6L10.2 21.1L11.7 21.7L10.2 22.3L9.6 23.8L9 22.3L7.5 21.7L9 21.1L9.6 19.6Z"
        fill="#FCE08B"
        stroke="#E0A12B"
        strokeWidth="0.6"
        strokeLinejoin="round"
      />
      <circle cx="34.6" cy="22.4" r="1.4" fill="#D8CCFF" />
    </svg>
  );
}

/**
 * 28x28 delicate blush heart enclosing a tiny clean cross and sparkles.
 */
export function BlushCrossHeartSvg({ className }: BlushSvgProps) {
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
      {/* Delicate blush heart */}
      <path
        d="M14 23.8C14 23.8 4.4 17.8 4.4 11.2C4.4 7.9 6.9 5.5 9.9 5.5C11.8 5.5 13.3 6.5 14 7.9C14.7 6.5 16.2 5.5 18.1 5.5C21.1 5.5 23.6 7.9 23.6 11.2C23.6 17.8 14 23.8 14 23.8Z"
        fill="#FFE6EC"
        stroke="#B84D6C"
        strokeWidth="1.45"
        strokeLinejoin="round"
      />

      {/* Soft inner pink tint */}
      <path
        d="M14 21.2C14 21.2 6.8 16.6 6.8 11.6C6.8 9.6 8.3 8 10.2 8C11.7 8 13.1 9 14 10.3C14.9 9 16.3 8 17.8 8C19.7 8 21.2 9.6 21.2 11.6C21.2 16.6 14 21.2 14 21.2Z"
        fill="#F9B8CB"
        opacity="0.55"
      />

      {/* Clean reverent cross centered inside heart */}
      <path
        d="M14 10.2V18.4M10.9 13.3H17.1"
        stroke="#FFFBF6"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M14 10.2V18.4M10.9 13.3H17.1"
        stroke="#B84D6C"
        strokeWidth="1.5"
        strokeLinecap="round"
      />

      {/* Golden & lavender sparkles */}
      <path
        d="M23.5 3L24.1 4.5L25.6 5.1L24.1 5.7L23.5 7.2L22.9 5.7L21.4 5.1L22.9 4.5L23.5 3Z"
        fill="#FCE08B"
        stroke="#E0A12B"
        strokeWidth="0.65"
        strokeLinejoin="round"
      />
      <circle cx="4.5" cy="5.6" r="1.25" fill="#D8CCFF" />
      <circle cx="22.8" cy="21.4" r="1.1" fill="#F9B8CB" />
    </svg>
  );
}

/**
 * 28x28 cute tiny open journal notebook with bookmark ribbon and little star.
 */
export function BlushPlanNotebookSvg({ className }: BlushSvgProps) {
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
      {/* Blush hardcover backing */}
      <rect
        x="2.6"
        y="7.4"
        width="22.8"
        height="15.2"
        rx="2.6"
        fill="#F9B8CB"
        stroke="#B84D6C"
        strokeWidth="1.35"
      />

      {/* Open cream left & right journal pages */}
      <path
        d="M14 8.2C12 6.6 8.3 6.2 4.6 7V19.8C8.3 19 12 19.4 14 21C16 19.4 19.7 19 23.4 19.8V7C19.7 6.2 16 6.6 14 8.2Z"
        fill="#FFFBF6"
        stroke="#B84D6C"
        strokeWidth="1.35"
        strokeLinejoin="round"
      />

      {/* Center spine crease */}
      <path d="M14 8.2V20.8" stroke="#D96B8A" strokeWidth="1.2" strokeLinecap="round" />

      {/* Berry-pink bookmark ribbon draping down */}
      <path
        d="M12.6 19.5V25.6L14 24.4L15.4 25.6V19.5H12.6Z"
        fill="#D96B8A"
        stroke="#B84D6C"
        strokeWidth="1"
        strokeLinejoin="round"
      />

      {/* Gentle handwritten dot-journal lines on left page */}
      <path
        d="M7 10.6H11.5M7 13.4H11.5M7 16.2H10.2"
        stroke="#F9B8CB"
        strokeWidth="1.3"
        strokeLinecap="round"
      />

      {/* Little buttercream star drawn on right page */}
      <path
        d="M18.8 10.1L19.6 12.1L21.7 12.3L20.1 13.7L20.6 15.8L18.8 14.7L17 15.8L17.5 13.7L15.9 12.3L18 12.1L18.8 10.1Z"
        fill="#FCE08B"
        stroke="#E0A12B"
        strokeWidth="0.9"
        strokeLinejoin="round"
      />

      {/* Tiny sparkle floating above notebook */}
      <path
        d="M14 2.2L14.5 3.6L15.9 4.1L14.5 4.6L14 6L13.5 4.6L12.1 4.1L13.5 3.6L14 2.2Z"
        fill="#FCE08B"
        stroke="#E0A12B"
        strokeWidth="0.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * 64x58 charming cute Christian scene sticker matching Bible book sections.
 * Supported categories: 'psalms', 'gospels', 'pentateuch', 'prophets', 'epistles', 'wisdom'.
 * Defaults to 'psalms'.
 */
export function BlushChapterStickerSvg({ category, className }: BlushChapterStickerProps) {
  const normalized = (category ?? 'psalms').toLowerCase().trim();

  switch (normalized) {
    case 'gospels':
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
          {/* Die-cut blush-cream sticker base */}
          <rect
            x="3"
            y="4"
            width="58"
            height="50"
            rx="16"
            fill="#FFFBF6"
            stroke="#F9B8CB"
            strokeWidth="1.6"
          />

          {/* Golden morning sunrise arch */}
          <path
            d="M14 41C14 31 22 23 32 23C42 23 50 31 50 41H14Z"
            fill="#FFF4CC"
          />
          <path
            d="M21 41C21 34.9 25.9 30 32 30C38.1 30 43 34.9 43 41H21Z"
            fill="#FCE08B"
            opacity="0.7"
          />

          {/* Soft sunrise rays */}
          <path
            d="M32 10.5V14M19.2 15.2L21.8 17.6M44.8 15.2L42.2 17.6M13 25.5L16.2 26.6M51 25.5L47.8 26.6"
            stroke="#E0A12B"
            strokeWidth="1.5"
            strokeLinecap="round"
          />

          {/* Soft green pasture hill */}
          <path
            d="M7 43.5C15 38.5 23.5 37.5 32 37.5C40.5 37.5 49 38.5 57 43.5C55.5 48.2 50.8 51.2 44.5 51.2H19.5C13.2 51.2 8.5 48.2 7 43.5Z"
            fill="#CDEFD8"
            stroke="#6A9A78"
            strokeWidth="1.25"
            strokeLinejoin="round"
          />

          {/* Gentle centered Cross */}
          <rect
            x="29.4"
            y="16.2"
            width="5.2"
            height="25.8"
            rx="2.2"
            fill="#FFFBF6"
            stroke="#C58F52"
            strokeWidth="1.4"
          />
          <rect
            x="21.5"
            y="22.4"
            width="21"
            height="5"
            rx="2.2"
            fill="#FFFBF6"
            stroke="#C58F52"
            strokeWidth="1.4"
          />
          <path
            d="M32 18.8V39.2M24.2 24.9H39.8"
            stroke="#FCE08B"
            strokeWidth="1.4"
            strokeLinecap="round"
          />

          {/* Left blooming lily */}
          <path
            d="M19.5 45.2C19.2 41.8 18.5 39.2 17.2 37.4"
            stroke="#6A9A78"
            strokeWidth="1.35"
            strokeLinecap="round"
          />
          <path
            d="M19.2 43.4C21.8 42.4 23.8 43 24.4 44.6C22.4 45.4 20.4 45 19.2 43.4Z"
            fill="#A7E8BD"
            stroke="#6A9A78"
            strokeWidth="1"
            strokeLinejoin="round"
          />
          <path
            d="M16.8 37.6C13.6 36.2 12.6 33.4 14 31.8C15.8 32.2 17.4 33.8 17.6 36.2C19.2 34.4 21.4 33.8 22.8 35.2C21.6 37.4 19.2 38.4 16.8 37.6Z"
            fill="#FFFBF6"
            stroke="#D96B8A"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
          <circle cx="17.2" cy="35.6" r="1.2" fill="#FCE08B" />

          {/* Right blooming lily */}
          <path
            d="M44.5 45.2C44.8 41.8 45.5 39.2 46.8 37.4"
            stroke="#6A9A78"
            strokeWidth="1.35"
            strokeLinecap="round"
          />
          <path
            d="M44.8 43.4C42.2 42.4 40.2 43 39.6 44.6C41.6 45.4 43.6 45 44.8 43.4Z"
            fill="#A7E8BD"
            stroke="#6A9A78"
            strokeWidth="1"
            strokeLinejoin="round"
          />
          <path
            d="M47.2 37.6C50.4 36.2 51.4 33.4 50 31.8C48.2 32.2 46.6 33.8 46.4 36.2C44.8 34.4 42.6 33.8 41.2 35.2C42.4 37.4 44.8 38.4 47.2 37.6Z"
            fill="#FFFBF6"
            stroke="#D96B8A"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
          <circle cx="46.8" cy="35.6" r="1.2" fill="#FCE08B" />

          {/* Tiny sparkles */}
          <circle cx="13.5" cy="14.5" r="1.5" fill="#D8CCFF" />
          <path
            d="M51.5 11.5L52.1 13L53.6 13.6L52.1 14.2L51.5 15.7L50.9 14.2L49.4 13.6L50.9 13L51.5 11.5Z"
            fill="#FCE08B"
            stroke="#E0A12B"
            strokeWidth="0.6"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'pentateuch':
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
          {/* Die-cut blush-cream sticker base */}
          <rect
            x="3"
            y="4"
            width="58"
            height="50"
            rx="16"
            fill="#FFFBF6"
            stroke="#F9B8CB"
            strokeWidth="1.6"
          />

          {/* Radiant golden creation sun */}
          <circle cx="46.5" cy="16.5" r="5.5" fill="#FCE08B" stroke="#E0A12B" strokeWidth="1.25" />
          <path
            d="M46.5 8.5V9.6M54.5 16.5H53.4M52.2 10.8L51.4 11.6M52.2 22.2L51.4 21.4M40.8 10.8L41.6 11.6"
            stroke="#E0A12B"
            strokeWidth="1.25"
            strokeLinecap="round"
          />

          {/* Noah's pastel rainbow arcs */}
          <path
            d="M12.5 36.5C12.5 25.5 21.2 17 32 17C42.8 17 51.5 25.5 51.5 36.5"
            stroke="#F9B8CB"
            strokeWidth="3.8"
            strokeLinecap="round"
          />
          <path
            d="M16.2 36.5C16.2 27.6 23.2 20.6 32 20.6C40.8 20.6 47.8 27.6 47.8 36.5"
            stroke="#FCE08B"
            strokeWidth="3.6"
            strokeLinecap="round"
          />
          <path
            d="M19.8 36.5C19.8 29.6 25.2 24.2 32 24.2C38.8 24.2 44.2 29.6 44.2 36.5"
            stroke="#A7E8BD"
            strokeWidth="3.4"
            strokeLinecap="round"
          />
          <path
            d="M23.2 36.5C23.2 31.6 27.1 27.7 32 27.7C36.9 27.7 40.8 31.6 40.8 36.5"
            stroke="#D8CCFF"
            strokeWidth="3.2"
            strokeLinecap="round"
          />

          {/* Left fluffy cream cloud */}
          <path
            d="M10.8 39.2H22.2C23.8 39.2 25 38 25 36.5C25 35.1 23.9 34 22.5 33.9C22.1 32 20.4 30.6 18.4 30.6C16.6 30.6 15.1 31.7 14.5 33.3C14.1 33.1 13.6 33 13.1 33C11.3 33 9.8 34.4 9.8 36.2C9.8 37.9 10.1 39.2 10.8 39.2Z"
            fill="#FFFBF6"
            stroke="#D96B8A"
            strokeWidth="1.25"
            strokeLinejoin="round"
          />

          {/* Right fluffy cream cloud */}
          <path
            d="M41.8 39.2H53.2C54.6 39.2 55.6 38.1 55.6 36.7C55.6 35.4 54.6 34.3 53.3 34.2C52.9 32.3 51.3 30.9 49.3 30.9C47.5 30.9 46 32 45.4 33.6C45 33.4 44.5 33.3 44 33.3C42.2 33.3 40.8 34.7 40.8 36.4C40.8 38 41.1 39.2 41.8 39.2Z"
            fill="#FFFBF6"
            stroke="#D96B8A"
            strokeWidth="1.25"
            strokeLinejoin="round"
          />

          {/* Tiny sage olive branch in foreground */}
          <path
            d="M21.5 47.4C27.5 46.8 34.5 45.8 42.5 43.2"
            stroke="#6A9A78"
            strokeWidth="1.45"
            strokeLinecap="round"
          />
          <path
            d="M26.5 46.6C25.6 43.8 27.4 41.7 29.5 41.8C29.8 43.9 28.4 45.9 26.5 46.6Z"
            fill="#A7E8BD"
            stroke="#6A9A78"
            strokeWidth="1.1"
            strokeLinejoin="round"
          />
          <path
            d="M32.4 45.8C32.2 48.6 34.4 50.1 36.2 49.4C36.1 47.2 34.5 45.8 32.4 45.8Z"
            fill="#CDEFD8"
            stroke="#6A9A78"
            strokeWidth="1.1"
            strokeLinejoin="round"
          />
          <path
            d="M37.4 44.6C37.2 41.8 39.2 40.2 41.2 40.8C41 42.9 39.4 44.5 37.4 44.6Z"
            fill="#A7E8BD"
            stroke="#6A9A78"
            strokeWidth="1.1"
            strokeLinejoin="round"
          />
          <circle cx="31.2" cy="43.5" r="1.45" fill="#FCE08B" stroke="#E0A12B" strokeWidth="0.9" />

          {/* Creation stars */}
          <path
            d="M15.5 12.2L16.2 14.1L18.1 14.8L16.2 15.5L15.5 17.4L14.8 15.5L12.9 14.8L14.8 14.1L15.5 12.2Z"
            fill="#FCE08B"
            stroke="#E0A12B"
            strokeWidth="0.65"
            strokeLinejoin="round"
          />
          <circle cx="24" cy="11.5" r="1.3" fill="#D8CCFF" />
          <circle cx="11.5" cy="22" r="1.2" fill="#F9B8CB" />
        </svg>
      );

    case 'prophets':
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
          {/* Die-cut blush-cream sticker base */}
          <rect
            x="3"
            y="4"
            width="58"
            height="50"
            rx="16"
            fill="#FFFBF6"
            stroke="#F9B8CB"
            strokeWidth="1.6"
          />

          {/* Soft lavender prophetic aura */}
          <circle cx="32" cy="24" r="14" fill="#ECE6FF" opacity="0.65" />

          {/* Luminous golden prophetic flame above scroll */}
          <circle cx="32" cy="15.5" r="6.8" fill="#FFF4CC" />
          <path
            d="M32 8.4C32 8.4 36.2 12.6 36.2 15.8C36.2 18.2 34.3 20 32 20C29.7 20 27.8 18.2 27.8 15.8C27.8 12.6 32 8.4 32 8.4Z"
            fill="#FCE08B"
            stroke="#E0A12B"
            strokeWidth="1.3"
            strokeLinejoin="round"
          />
          <path
            d="M32 12.5C32 12.5 33.9 14.8 33.9 16.3C33.9 17.4 33.1 18.3 32 18.3C30.9 18.3 30.1 17.4 30.1 16.3C30.1 14.8 32 12.5 32 12.5Z"
            fill="#FFFBF6"
          />

          {/* Unfurled parchment scroll */}
          <rect
            x="16.5"
            y="24"
            width="31"
            height="22.5"
            rx="2.5"
            fill="#FFFBF6"
            stroke="#C58F52"
            strokeWidth="1.4"
          />
          {/* Left scroll wooden roller */}
          <rect
            x="13"
            y="22.2"
            width="5.2"
            height="26"
            rx="2.6"
            fill="#FFE6EC"
            stroke="#B84D6C"
            strokeWidth="1.35"
          />
          <circle cx="15.6" cy="21" r="1.6" fill="#FCE08B" stroke="#C58F52" strokeWidth="1" />
          <circle cx="15.6" cy="49.4" r="1.6" fill="#FCE08B" stroke="#C58F52" strokeWidth="1" />

          {/* Right scroll wooden roller */}
          <rect
            x="45.8"
            y="22.2"
            width="5.2"
            height="26"
            rx="2.6"
            fill="#FFE6EC"
            stroke="#B84D6C"
            strokeWidth="1.35"
          />
          <circle cx="48.4" cy="21" r="1.6" fill="#FCE08B" stroke="#C58F52" strokeWidth="1" />
          <circle cx="48.4" cy="49.4" r="1.6" fill="#FCE08B" stroke="#C58F52" strokeWidth="1" />

          {/* Delicate calligraphy lines on scroll */}
          <path
            d="M23.5 30H40.5M23.5 34.4H38.2M23.5 38.8H40.5M26.5 42.6H37.5"
            stroke="#F9B8CB"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          {/* Tiny center golden dot seal */}
          <circle cx="32" cy="26.8" r="1.2" fill="#E0A12B" />

          {/* Twinkling stars */}
          <path
            d="M16 11.4L16.7 13.3L18.6 14L16.7 14.7L16 16.6L15.3 14.7L13.4 14L15.3 13.3L16 11.4Z"
            fill="#FCE08B"
            stroke="#E0A12B"
            strokeWidth="0.65"
            strokeLinejoin="round"
          />
          <path
            d="M48.5 11L49.1 12.6L50.7 13.2L49.1 13.8L48.5 15.4L47.9 13.8L46.3 13.2L47.9 12.6L48.5 11Z"
            fill="#D8CCFF"
            stroke="#9583D6"
            strokeWidth="0.6"
            strokeLinejoin="round"
          />
          <circle cx="23.2" cy="14.2" r="1.2" fill="#F9B8CB" />
          <circle cx="41.5" cy="16" r="1.2" fill="#A7E8BD" />
        </svg>
      );

    case 'epistles':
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
          {/* Die-cut blush-cream sticker base */}
          <rect
            x="3"
            y="4"
            width="58"
            height="50"
            rx="16"
            fill="#FFFBF6"
            stroke="#F9B8CB"
            strokeWidth="1.6"
          />

          {/* Soft blush backdrop oval */}
          <ellipse cx="30" cy="32" rx="20" ry="14" fill="#FFE6EC" opacity="0.65" />

          {/* Feather quill tucked gracefully on the right */}
          <path
            d="M42.5 34.5C46.8 27.2 51.2 19.4 53.6 11.8C48.2 13.6 43.2 18.2 40.4 24.4C39.2 27.1 39.2 30.2 40.8 32.6L42.5 34.5Z"
            fill="#D8CCFF"
            stroke="#9583D6"
            strokeWidth="1.25"
            strokeLinejoin="round"
          />
          <path
            d="M39.5 38.2C43.2 31.2 47.4 23.2 51.6 14.5"
            stroke="#C58F52"
            strokeWidth="1.35"
            strokeLinecap="round"
          />

          {/* Gospel letter envelope body */}
          <rect
            x="11.5"
            y="20.5"
            width="34"
            height="24.5"
            rx="3.8"
            fill="#FFFBF6"
            stroke="#B84D6C"
            strokeWidth="1.45"
          />
          {/* Envelope bottom fold lines */}
          <path
            d="M12.6 43.8L23.2 33.4M44.4 43.8L33.8 33.4"
            stroke="#F9B8CB"
            strokeWidth="1.3"
            strokeLinecap="round"
          />
          {/* Envelope top flap */}
          <path
            d="M12.4 21.6L28.5 34.2L44.6 21.6"
            fill="#FFE6EC"
            stroke="#B84D6C"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Berry-pink wax seal */}
          <circle
            cx="28.5"
            cy="33.5"
            r="5.6"
            fill="#D96B8A"
            stroke="#B84D6C"
            strokeWidth="1.3"
          />
          {/* Tiny cream cross inside wax seal */}
          <path
            d="M28.5 30.8V36.2M26.2 33.1H30.8"
            stroke="#FFFBF6"
            strokeWidth="1.5"
            strokeLinecap="round"
          />

          {/* Little heart & golden sparkles */}
          <path
            d="M18.2 13.8C18.2 13.8 14.8 11.7 14.8 9.6C14.8 8.5 15.6 7.7 16.6 7.7C17.3 7.7 17.9 8.1 18.2 8.7C18.5 8.1 19.1 7.7 19.8 7.7C20.8 7.7 21.6 8.5 21.6 9.6C21.6 11.7 18.2 13.8 18.2 13.8Z"
            fill="#F9B8CB"
            stroke="#D96B8A"
            strokeWidth="1"
            strokeLinejoin="round"
          />
          <path
            d="M34.5 10.6L35.1 12.2L36.7 12.8L35.1 13.4L34.5 15L33.9 13.4L32.3 12.8L33.9 12.2L34.5 10.6Z"
            fill="#FCE08B"
            stroke="#E0A12B"
            strokeWidth="0.6"
            strokeLinejoin="round"
          />
          <circle cx="51.8" cy="43.5" r="1.4" fill="#A7E8BD" />
        </svg>
      );

    case 'wisdom':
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
          {/* Die-cut blush-cream sticker base */}
          <rect
            x="3"
            y="4"
            width="58"
            height="50"
            rx="16"
            fill="#FFFBF6"
            stroke="#F9B8CB"
            strokeWidth="1.6"
          />

          {/* Warm buttercream glow around flame */}
          <circle cx="46.5" cy="18.8" r="8.2" fill="#FFF4CC" opacity="0.85" />
          <path
            d="M46.5 9V10.6M54.8 17.6H53.2M52.4 11.8L51.3 12.9M40.6 11.8L41.7 12.9"
            stroke="#E0A12B"
            strokeWidth="1.25"
            strokeLinecap="round"
          />

          {/* Glowing oil lamp flame */}
          <path
            d="M46.5 13.4C46.5 13.4 49.4 16.6 49.4 19C49.4 20.6 48.1 21.9 46.5 21.9C44.9 21.9 43.6 20.6 43.6 19C43.6 16.6 46.5 13.4 46.5 13.4Z"
            fill="#FCE08B"
            stroke="#E0A12B"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
          <path
            d="M46.5 16.4C46.5 16.4 47.8 18 47.8 19.1C47.8 19.9 47.2 20.5 46.5 20.5C45.8 20.5 45.2 19.9 45.2 19.1C45.2 18 46.5 16.4 46.5 16.4Z"
            fill="#FFFBF6"
          />

          {/* Lamp handle */}
          <path
            d="M19.8 25.6C15.2 25.4 12.2 27.8 12.6 31.2C13 34 15.8 35.4 19.6 34.4"
            stroke="#C58F52"
            strokeWidth="2.4"
            strokeLinecap="round"
          />

          {/* Golden oil lamp body */}
          <path
            d="M18.8 25.8C22 22.8 31.2 22.6 36.2 25.4L47.2 23.6C48.2 23.4 48.8 24.4 48.2 25.2L42.8 31.6C39.8 35.2 35.4 37.2 30.6 37.2H26.4C21.2 37.2 17.4 33.4 17.8 28.4C17.9 27.3 18.2 26.4 18.8 25.8Z"
            fill="#FCE08B"
            stroke="#C58F52"
            strokeWidth="1.45"
            strokeLinejoin="round"
          />
          {/* Lamp lid & base */}
          <ellipse cx="28.2" cy="24.2" rx="4.4" ry="1.8" fill="#FFF4CC" stroke="#C58F52" strokeWidth="1.2" />
          <path
            d="M22.8 37.4H34.2L35.8 40.4H21.2L22.8 37.4Z"
            fill="#FFE6EC"
            stroke="#B84D6C"
            strokeWidth="1.3"
            strokeLinejoin="round"
          />
          {/* Decorative cream highlight on lamp */}
          <path
            d="M22.5 29.8C25.4 31.2 29.8 31.4 33.8 30.2"
            stroke="#FFFBF6"
            strokeWidth="1.5"
            strokeLinecap="round"
          />

          {/* Blooming olive sprig resting beneath lamp */}
          <path
            d="M15.5 47.4C25.5 46.8 37.5 46.4 48.5 43.8"
            stroke="#6A9A78"
            strokeWidth="1.45"
            strokeLinecap="round"
          />
          <path
            d="M21.4 46.8C20.8 43.9 22.8 42.1 24.8 42.6C24.8 44.8 23.4 46.4 21.4 46.8Z"
            fill="#A7E8BD"
            stroke="#6A9A78"
            strokeWidth="1.05"
            strokeLinejoin="round"
          />
          <path
            d="M32 46.4C31.4 49.2 33.4 50.8 35.4 50.1C35.4 47.9 34 46.5 32 46.4Z"
            fill="#CDEFD8"
            stroke="#6A9A78"
            strokeWidth="1.05"
            strokeLinejoin="round"
          />
          <path
            d="M40.8 45.2C40.5 42.4 42.4 40.6 44.5 41.2C44.4 43.4 42.8 44.9 40.8 45.2Z"
            fill="#A7E8BD"
            stroke="#6A9A78"
            strokeWidth="1.05"
            strokeLinejoin="round"
          />
          {/* Tiny blush blossoms on sprig */}
          <circle cx="28.4" cy="44.8" r="1.9" fill="#F9B8CB" stroke="#D96B8A" strokeWidth="0.95" />
          <circle cx="38.2" cy="44.6" r="1.6" fill="#FFE6EC" stroke="#D96B8A" strokeWidth="0.95" />

          {/* Tiny sparkles */}
          <path
            d="M17.2 13L17.9 14.8L19.7 15.5L17.9 16.2L17.2 18L16.5 16.2L14.7 15.5L16.5 14.8L17.2 13Z"
            fill="#FCE08B"
            stroke="#E0A12B"
            strokeWidth="0.6"
            strokeLinejoin="round"
          />
          <circle cx="29.5" cy="14.2" r="1.3" fill="#D8CCFF" />
        </svg>
      );

    case 'psalms':
    default:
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
          {/* Die-cut blush-cream sticker base */}
          <rect
            x="3"
            y="4"
            width="58"
            height="50"
            rx="16"
            fill="#FFFBF6"
            stroke="#F9B8CB"
            strokeWidth="1.6"
          />

          {/* Soft pastel blush sky glow */}
          <circle cx="32" cy="24" r="16" fill="#FFE6EC" opacity="0.58" />

          {/* Green pasture hill */}
          <path
            d="M7.2 43.2C14.8 38.2 23.6 36.8 32.5 37.2C41.2 37.6 49.4 39.2 56.8 43.2C55.4 48.2 50.6 51.2 44.2 51.2H19.8C13.4 51.2 8.6 48.2 7.2 43.2Z"
            fill="#CDEFD8"
            stroke="#6A9A78"
            strokeWidth="1.25"
            strokeLinejoin="round"
          />

          {/* Curved golden-wood shepherd's staff */}
          <path
            d="M44.6 44.2V17.4C44.6 13.8 47.4 11.4 50.2 11.8C52.6 12.1 54.2 14.3 53.6 16.8C53.2 18.4 51.8 19.3 50.4 19"
            stroke="#C58F52"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          {/* Tiny blush ribbon bow on staff */}
          <path
            d="M44.6 23.8L41.8 22.3V25.3L44.6 23.8ZM44.6 23.8L47.4 22.3V25.3L44.6 23.8Z"
            fill="#F9B8CB"
            stroke="#D96B8A"
            strokeWidth="0.9"
            strokeLinejoin="round"
          />

          {/* Cute lamb little legs */}
          <path
            d="M23.5 39.4V44.4M27.8 40V44.8M34.8 39.8V44.6M38.6 39V44"
            stroke="#3A2D2E"
            strokeWidth="2"
            strokeLinecap="round"
          />

          {/* Fluffy cloud lamb wool body */}
          <path
            d="M21 36.2C18.6 36 16.8 34 17 31.6C17.2 29.6 18.6 28.2 20.4 27.9C20.2 25.5 22.1 23.4 24.6 23.4C25.8 23.4 26.8 23.9 27.6 24.7C28.7 23.2 30.8 22.4 32.8 23.1C34.4 23.6 35.5 24.9 35.8 26.4C37.8 26.1 39.9 27.2 40.7 29.2C41.4 30.9 40.9 32.8 39.6 34C40.4 35.6 39.8 37.6 38.2 38.6C36.8 39.4 35 39.2 33.8 38.2C32.7 39.8 30.4 40.4 28.6 39.6C27.6 39.2 26.9 38.4 26.5 37.6C24.8 38.6 22.4 38.2 21 36.2Z"
            fill="#FFFBF6"
            stroke="#B84D6C"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />

          {/* Cute floppy lamb ears */}
          <ellipse
            cx="15.8"
            cy="27.2"
            rx="3.2"
            ry="1.7"
            transform="rotate(-24 15.8 27.2)"
            fill="#FFE6EC"
            stroke="#B84D6C"
            strokeWidth="1.25"
          />
          <ellipse
            cx="26.4"
            cy="27.2"
            rx="3.2"
            ry="1.7"
            transform="rotate(24 26.4 27.2)"
            fill="#FFE6EC"
            stroke="#B84D6C"
            strokeWidth="1.25"
          />

          {/* Lamb sweet head */}
          <ellipse
            cx="21.1"
            cy="29.4"
            rx="5.2"
            ry="4.8"
            fill="#FFE6EC"
            stroke="#B84D6C"
            strokeWidth="1.35"
          />
          {/* Tiny wool puff on top of head */}
          <path
            d="M17.8 26C18.2 24.4 20.1 23.8 21.3 24.8C22.4 23.8 24.4 24.4 24.6 26.1C23.5 26.9 19 26.9 17.8 26Z"
            fill="#FFFBF6"
            stroke="#B84D6C"
            strokeWidth="1.15"
            strokeLinejoin="round"
          />

          {/* Sweet eyes, nose and rosy cheeks */}
          <circle cx="19.3" cy="29.2" r="0.9" fill="#3A2D2E" />
          <circle cx="22.9" cy="29.2" r="0.9" fill="#3A2D2E" />
          <path
            d="M20.3 31.1C20.8 31.6 21.4 31.6 21.9 31.1"
            stroke="#3A2D2E"
            strokeWidth="1.1"
            strokeLinecap="round"
          />
          <circle cx="17.8" cy="30.8" r="1.15" fill="#F9B8CB" />
          <circle cx="24.4" cy="30.8" r="1.15" fill="#F9B8CB" />

          {/* Meadow blossom & golden sparkles */}
          <circle cx="14.2" cy="45.2" r="2" fill="#FFFBF6" stroke="#D96B8A" strokeWidth="0.95" />
          <circle cx="14.2" cy="45.2" r="0.8" fill="#FCE08B" />
          <circle cx="50.6" cy="46.2" r="1.6" fill="#F9B8CB" />

          <path
            d="M14.8 11.4L15.5 13.3L17.4 14L15.5 14.7L14.8 16.6L14.1 14.7L12.2 14L14.1 13.3L14.8 11.4Z"
            fill="#FCE08B"
            stroke="#E0A12B"
            strokeWidth="0.65"
            strokeLinejoin="round"
          />
          <circle cx="34.5" cy="13.5" r="1.4" fill="#D8CCFF" />
          <path
            d="M27.6 15.8L28.1 17L29.3 17.5L28.1 18L27.6 19.2L27.1 18L25.9 17.5L27.1 17L27.6 15.8Z"
            fill="#FCE08B"
            stroke="#E0A12B"
            strokeWidth="0.55"
            strokeLinejoin="round"
          />
        </svg>
      );
  }
}
