export default function Ball({
  children,
  value,
  duration,
  rolling = false,
  animate = true,
}: {
  children?: React.ReactNode;
  value?: number;
  duration?: number;
  rolling?: boolean;
  animate?: boolean;
}) {
  return (
    <div className="art">
      <svg viewBox="0 0 460 360" aria-hidden="true">
        <g
          stroke="white"
          fill="none"
          strokeOpacity=".17"
          transform="rotate(-24 230 180)"
        >
          <ellipse cx="230" cy="180" rx="206" ry="113" />
          <ellipse cx="230" cy="180" rx="247" ry="145" />
        </g>
        <g fill="#ffde57">
          <path d="M64 96q15 -2 17 -22q3 20 18 22q-15 3 -18 21q-2 -18 -17 -21" />
          <path d="M337 58l12 -20 9 6 -13 20zM95 270l-8 18 -10 -5 10 -18z" />
          <circle cx="416" cy="179" r="5" />
        </g>
        <path
          fill="white"
          d="M371 217q16 -2 18 -21q2 19 18 21q-16 2 -18 21q-2 -19 -18 -21M119 37l3 9 8 3 -8 2 -3 10 -3 -10 -8 -2 8 -3zM37 220l2 8 8 2 -8 2 -2 8 -2 -8 -8 -2 8 -2z"
        />
        <g fill="#ff95c7">
          <path d="M37 153l20 9 -4 10 -20 -10zM314 309l9 -6 12 15 -8 5z" />
          <circle cx="394" cy="77" r="5" />
        </g>
        <g fill="none" strokeWidth="7">
          <path
            stroke="#57e4df"
            d="M122 312q-10 -15 5 -14c17 3 10 -15 2 -14q-13 2 -4 -14"
          />
          <path
            stroke="#ff91c1"
            d="M368 144q-10 -20 11 -15c16 5 16 -16 4 -15q-9 1 7 -14"
          />
          <path stroke="#74eddf" d="M354 266l17 11M165 39l-7 -15" />
        </g>
      </svg>
      <div
        className={
          rolling ? "sphere rolling" : animate ? "sphere" : "sphere instant"
        }
        style={rolling ? { animationDuration: duration + "s" } : undefined}
        key={rolling ? "rolling" : (value ?? 0)}
        aria-hidden="true"
      >
        <div
          style={{
            fontSize: `min(44cqw, ${94 / String(value ?? "?").length}cqw)`,
          }}
        >
          {value ?? "?"}
        </div>
      </div>
      {children}
      <span className="sr" role="status">
        {rolling ? "Sorteando" : value && `Número sorteado: ${value}`}
      </span>
    </div>
  );
}
