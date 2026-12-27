/** A string of bulbs along the top of a section; two sets twinkle in turn. */
export function FairyLights() {
  const bulbs = [
    { x: 30, y: 19 },
    { x: 90, y: 27 },
    { x: 150, y: 27 },
    { x: 210, y: 19 },
  ];
  const tile = { width: 240, height: 48, patternUnits: "userSpaceOnUse" } as const;

  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-0 h-12 w-full"
    >
      <defs>
        <radialGradient id="bulb-glow">
          <stop offset="0" stopColor="#ffe2a0" stopOpacity="0.85" />
          <stop offset="1" stopColor="#ffcf70" stopOpacity="0" />
        </radialGradient>
        <pattern id="light-string" {...tile}>
          <path d="M0 3Q120 37 240 3" fill="none" stroke="#a87416" strokeWidth="1.5" />
          {bulbs.map(({ x, y }) => (
            <g key={x}>
              <rect x={x - 2} y={y - 10} width="4" height="5" rx="1" fill="#a87416" />
              <ellipse cx={x} cy={y} rx="3.8" ry="5.5" fill="#b98a4a" />
            </g>
          ))}
        </pattern>
        {[0, 1].map((set) => (
          <pattern key={set} id={`lights-${set}`} {...tile}>
            {bulbs
              .filter((_, i) => i % 2 === set)
              .map(({ x, y }) => (
                <g key={x}>
                  <circle cx={x} cy={y} r="17" fill="url(#bulb-glow)" />
                  <ellipse cx={x} cy={y} rx="3.8" ry="5.5" fill="#fff0c4" />
                </g>
              ))}
          </pattern>
        ))}
      </defs>
      <rect width="100%" height="100%" fill="url(#light-string)" />
      <rect width="100%" height="100%" fill="url(#lights-0)" className="twinkle" />
      <rect
        width="100%"
        height="100%"
        fill="url(#lights-1)"
        className="twinkle [animation-delay:-1.6s]"
      />
    </svg>
  );
}
