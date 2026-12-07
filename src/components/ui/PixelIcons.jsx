/* ============================================================
   PixelIcons.jsx — Crisp 16x16 Pixel-Art SVG Icons
   Inspired by Streamline Pixel / Awwwards Pixel-Yellow aesthetic
   ============================================================ */

const svgBase = {
  width: '1em',
  height: '1em',
  viewBox: '0 0 16 16',
  fill: 'currentColor',
  shapeRendering: 'crispEdges',
  'aria-hidden': 'true',
};

export const PixelCrown = ({ className = '' }) => (
  <svg {...svgBase} className={className}>
    <rect x="2" y="4" width="2" height="2" />
    <rect x="7" y="2" width="2" height="3" />
    <rect x="12" y="4" width="2" height="2" />
    <rect x="2" y="6" width="12" height="5" />
    <rect x="4" y="6" width="2" height="2" fill="#0b0e14" opacity="0.35" />
    <rect x="10" y="6" width="2" height="2" fill="#0b0e14" opacity="0.35" />
    <rect x="2" y="12" width="12" height="2" />
  </svg>
);

export const PixelSword = ({ className = '' }) => (
  <svg {...svgBase} className={className}>
    <rect x="11" y="2" width="3" height="2" />
    <rect x="10" y="3" width="3" height="2" />
    <rect x="8" y="5" width="3" height="2" />
    <rect x="6" y="7" width="3" height="2" />
    <rect x="3" y="8" width="2" height="2" />
    <rect x="6" y="11" width="2" height="2" />
    <rect x="4" y="9" width="3" height="3" />
    <rect x="2" y="12" width="2" height="2" />
  </svg>
);

export const PixelBanana = ({ className = '' }) => (
  <svg {...svgBase} className={className}>
    <rect x="10" y="2" width="2" height="2" />
    <rect x="9" y="4" width="3" height="2" />
    <rect x="8" y="6" width="4" height="3" />
    <rect x="5" y="8" width="5" height="3" />
    <rect x="3" y="10" width="5" height="3" />
    <rect x="2" y="11" width="3" height="2" />
  </svg>
);

export const PixelStarCrown = ({ className = '' }) => (
  <svg {...svgBase} className={className}>
    <rect x="7" y="1" width="2" height="3" />
    <rect x="5" y="4" width="6" height="2" />
    <rect x="1" y="6" width="14" height="2" />
    <rect x="3" y="8" width="10" height="2" />
    <rect x="4" y="10" width="8" height="2" />
    <rect x="3" y="12" width="3" height="2" />
    <rect x="10" y="12" width="3" height="2" />
  </svg>
);

export const PixelKey = ({ className = '' }) => (
  <svg {...svgBase} className={className}>
    <rect x="3" y="3" width="5" height="2" />
    <rect x="2" y="5" width="2" height="4" />
    <rect x="7" y="5" width="2" height="4" />
    <rect x="3" y="9" width="5" height="2" />
    <rect x="9" y="6" width="5" height="2" />
    <rect x="12" y="8" width="2" height="3" />
    <rect x="10" y="8" width="1" height="2" />
  </svg>
);

export const PixelGem = ({ className = '' }) => (
  <svg {...svgBase} className={className}>
    <rect x="4" y="2" width="8" height="2" />
    <rect x="2" y="4" width="12" height="3" />
    <rect x="4" y="7" width="8" height="3" />
    <rect x="6" y="10" width="4" height="2" />
    <rect x="7" y="12" width="2" height="2" />
    <rect x="5" y="4" width="2" height="2" fill="#ffffff" opacity="0.45" />
  </svg>
);

export const PixelChest = ({ className = '' }) => (
  <svg {...svgBase} className={className}>
    <rect x="2" y="3" width="12" height="4" />
    <rect x="1" y="7" width="14" height="2" />
    <rect x="2" y="9" width="12" height="5" />
    <rect x="7" y="7" width="2" height="4" fill="#fbbf24" />
  </svg>
);

export const PixelSpark = ({ className = '' }) => (
  <svg {...svgBase} className={className}>
    <rect x="7" y="1" width="2" height="4" />
    <rect x="7" y="11" width="2" height="4" />
    <rect x="1" y="7" width="4" height="2" />
    <rect x="11" y="7" width="4" height="2" />
    <rect x="5" y="5" width="6" height="6" />
    <rect x="6" y="6" width="4" height="4" fill="#ffffff" opacity="0.4" />
  </svg>
);

export const PixelCoin = ({ className = '' }) => (
  <svg {...svgBase} className={className}>
    <rect x="5" y="2" width="6" height="2" />
    <rect x="3" y="4" width="10" height="8" />
    <rect x="5" y="12" width="6" height="2" />
    <rect x="7" y="5" width="2" height="6" fill="#0b0e14" opacity="0.35" />
  </svg>
);
