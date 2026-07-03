export default function Seal250() {
  const serif = "'Georgia', 'Times New Roman', serif";
  return (
    <svg
      viewBox="0 0 320 320"
      className="seal"
      role="img"
      aria-label="United States of America 250th Anniversary, 1776 to 2026"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="gold" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fff6cf" />
          <stop offset="35%" stopColor="#ffe487" />
          <stop offset="70%" stopColor="#e9b845" />
          <stop offset="100%" stopColor="#c9902c" />
        </linearGradient>
        <radialGradient id="navy" cx="50%" cy="42%" r="65%">
          <stop offset="0%" stopColor="#1b2e6b" />
          <stop offset="70%" stopColor="#0d1946" />
          <stop offset="100%" stopColor="#081132" />
        </radialGradient>
        <clipPath id="disc">
          <circle cx="160" cy="160" r="150" />
        </clipPath>
      </defs>

      {/* Medallion body */}
      <circle cx="160" cy="160" r="150" fill="url(#navy)" />

      {/* Faint flag woven into the medallion */}
      <g clipPath="url(#disc)" opacity="0.16">
        {Array.from({ length: 13 }).map((_, i) =>
          i % 2 === 0 ? (
            <rect
              key={i}
              x="10"
              y={10 + i * 23.08}
              width="300"
              height="23.08"
              fill="#e63946"
            />
          ) : null
        )}
        <rect x="10" y="10" width="126" height="140" fill="#1d3a8a" />
        {[28, 58, 88, 118].map((x) =>
          [30, 58, 86, 114].map((y) => (
            <text
              key={`${x}-${y}`}
              x={x}
              y={y}
              fontSize="12"
              fill="#ffffff"
              textAnchor="middle"
            >
              ★
            </text>
          ))
        )}
      </g>

      {/* Rims */}
      <circle cx="160" cy="160" r="150" fill="none" stroke="url(#gold)" strokeWidth="6" />
      <circle cx="160" cy="160" r="139" fill="none" stroke="url(#gold)" strokeWidth="1.5" opacity="0.8" />

      {/* Crest star */}
      <text x="160" y="40" fontSize="46" fill="url(#gold)" textAnchor="middle" style={{ filter: "drop-shadow(0 2px 3px rgba(0,0,0,.5))" }}>
        ★
      </text>

      {/* Country name */}
      <text
        x="160"
        y="78"
        fontSize="15.5"
        fontFamily={serif}
        fontWeight="700"
        fill="url(#gold)"
        textAnchor="middle"
        letterSpacing="1.5"
      >
        UNITED STATES OF AMERICA
      </text>
      <text x="160" y="96" fontSize="12" fill="url(#gold)" textAnchor="middle" letterSpacing="6" opacity="0.85">
        ★ ★ ★ ★ ★
      </text>

      {/* Laurel branches flanking the numerals */}
      {[1, -1].map((dir) => (
        <g key={dir} transform={`translate(160,196) scale(${dir},1)`} fill="url(#gold)" opacity="0.92">
          <path d="M -52,44 C -74,26 -80,-2 -70,-30" fill="none" stroke="url(#gold)" strokeWidth="3" strokeLinecap="round" />
          {[
            [-70, -28],
            [-74, -14],
            [-77, 2],
            [-74, 18],
            [-66, 32],
          ].map(([x, y], i) => (
            <ellipse key={i} cx={x - 6} cy={y} rx="8" ry="3.6" transform={`rotate(${-40 - i * 8} ${x} ${y})`} />
          ))}
        </g>
      ))}

      {/* The big 250 */}
      <text
        x="160"
        y="212"
        fontSize="104"
        fontFamily={serif}
        fontWeight="800"
        fill="url(#gold)"
        textAnchor="middle"
        letterSpacing="2"
        style={{ filter: "drop-shadow(0 3px 5px rgba(0,0,0,.55))" }}
      >
        250
      </text>

      {/* Ribbon banner */}
      <path
        d="M 44,232 H 276 L 262,247 L 276,262 H 44 L 58,247 Z"
        fill="url(#gold)"
        stroke="#a8761f"
        strokeWidth="1"
      />
      <path d="M 44,232 L 30,238 L 44,247 Z" fill="#b8801f" />
      <path d="M 276,232 L 290,238 L 276,247 Z" fill="#b8801f" />
      <text x="160" y="252" fontSize="17" fontFamily={serif} fontWeight="700" fill="#241a00" textAnchor="middle" letterSpacing="2">
        1776 ★ 2026
      </text>

      {/* Anniversary */}
      <text x="160" y="286" fontSize="15" fontFamily={serif} fontWeight="700" fill="url(#gold)" textAnchor="middle" letterSpacing="5">
        ANNIVERSARY
      </text>
    </svg>
  );
}
