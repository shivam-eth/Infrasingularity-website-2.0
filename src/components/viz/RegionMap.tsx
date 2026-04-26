/**
 * Engraved vector map — hero background.
 *
 * Replaces the animated lattice. A static, faint, editorial-publishing
 * style line engraving suggesting geography without ever claiming to
 * be a real map. 12 dots mark the RPC regions we operate from.
 *
 * Rendered as a fully server-renderable SVG (no client JS, no paint
 * cost beyond the initial raster). Reduced motion compliant by
 * virtue of being static.
 */
export function RegionMap() {
  // RPC regions, approximate (x, y) in a 1000 × 500 viewBox.
  // Not geographically precise — intentional. Editorial, not cartographic.
  const regions = [
    [180, 180], // us-west
    [260, 180], // us-central
    [300, 170], // us-east
    [350, 230], // sa-east
    [500, 150], // eu-west
    [530, 160], // eu-central
    [560, 160], // eu-north
    [650, 190], // me
    [720, 200], // ap-south
    [800, 220], // ap-se
    [820, 180], // ap-northeast
    [860, 260], // oceania
  ];

  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden"
    >
      <svg
        viewBox="0 0 1000 500"
        className="w-full max-w-[1400px] opacity-[0.09]"
        preserveAspectRatio="xMidYMid meet"
      >
        <defs>
          <radialGradient id="region-dot" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#9B7FE8" stopOpacity="1" />
            <stop offset="60%" stopColor="#9B7FE8" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#9B7FE8" stopOpacity="0" />
          </radialGradient>
          <pattern
            id="engraving"
            x="0"
            y="0"
            width="22"
            height="22"
            patternUnits="userSpaceOnUse"
          >
            <circle cx="11" cy="11" r="0.6" fill="#F4F1EA" opacity="0.55" />
          </pattern>
        </defs>

        {/* Horizon ruling — three meridians, editorial-print vibe */}
        <g stroke="#F4F1EA" strokeWidth="0.4" opacity="0.35">
          <path d="M 0 140 Q 500 110 1000 140" fill="none" />
          <path d="M 0 250 Q 500 220 1000 250" fill="none" />
          <path d="M 0 360 Q 500 330 1000 360" fill="none" />
        </g>

        {/* Dotted landmass silhouette — abstract, recognisable-ish */}
        <g fill="url(#engraving)">
          {/* Americas */}
          <path d="M 140 120 Q 180 110 240 130 L 300 160 Q 330 210 360 260 Q 340 300 310 320 Q 280 320 260 290 Q 240 240 200 220 Q 160 200 140 160 Z" />
          {/* Europe + Africa */}
          <path d="M 470 120 Q 540 110 600 130 Q 620 180 600 240 Q 570 320 540 360 Q 510 340 500 300 Q 490 240 480 200 Q 470 160 470 120 Z" />
          {/* Asia + Oceania */}
          <path d="M 640 120 Q 740 100 840 130 Q 880 160 870 210 Q 840 250 820 270 Q 860 290 870 320 Q 830 340 790 320 Q 720 280 680 240 Q 660 200 650 170 Q 645 140 640 120 Z" />
        </g>

        {/* Region dots — our 12 RPC regions */}
        <g>
          {regions.map(([x, y], i) => (
            <g key={i}>
              <circle cx={x} cy={y} r="10" fill="url(#region-dot)" />
              <circle cx={x} cy={y} r="1.6" fill="#9B7FE8" />
            </g>
          ))}
        </g>
      </svg>
    </div>
  );
}
