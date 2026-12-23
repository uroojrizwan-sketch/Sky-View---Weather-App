import React from 'react'

import { getSkyType } from '../utils/skyType'

// Decorative sky drawn behind the current conditions.
const STARS = [[40, 40], [110, 90], [190, 30], [260, 120], [330, 55], [385, 150], [455, 35], [520, 100], [300, 20], [560, 190], [75, 160], [430, 210]]

const Cloud = ({ x, y, s, o, className = 'sky-cloud' }) => (
  <g className={className}>
    <g transform={`translate(${x} ${y}) scale(${s})`} fill="#fff" opacity={o}>
      <path d="M30 60h120a28 28 0 0 0 4-56 42 42 0 0 0-76-12 32 32 0 0 0-48 24 22 22 0 0 0 0 44z" />
    </g>
  </g>
)

const SkyScene = ({ code, isDay }) => {
  const type = getSkyType(code, isDay)
  const clear = code === 0 || code === 1 || code === 2
  const wet = type === 'rain' || type === 'storm'

  return (
    <svg className="sky-scene" viewBox="0 0 600 400" preserveAspectRatio="xMaxYMin slice" aria-hidden="true">
      {!isDay && clear && STARS.map(([x, y], i) => (
        <circle key={i} className="sky-star" style={{ animationDelay: `${(i % 5) * 0.6}s` }} cx={x} cy={y} r={i % 3 === 0 ? 2 : 1.2} fill="#fff" opacity="0.7" />
      ))}

      {clear && isDay && (
        <g>
          <circle className="sky-glow" cx="488" cy="150" r="120" fill="#fff" opacity="0.07" />
          <circle className="sky-glow" cx="488" cy="150" r="88" fill="#fff" opacity="0.09" />
          <circle cx="488" cy="150" r="56" fill="#ffd25e" />
        </g>
      )}

      {clear && !isDay && (
        <g>
          <circle cx="488" cy="150" r="90" fill="#fff" opacity="0.05" />
          <path d="M505 100a52 52 0 1 0 34 88 44 44 0 0 1-34-88z" fill="#f4f1d8" />
        </g>
      )}

      {code !== 0 && (
        <>
          <Cloud x={385} y={150} s={1.05} o={0.2} />
          <Cloud x={300} y={70} s={0.6} o={0.11} className="sky-cloud-slow" />
        </>
      )}

      {wet && Array.from({ length: 16 }, (_, i) => (
        <line key={i} className="sky-rain-drop" style={{ animationDelay: `${(i * 0.37) % 0.9}s` }} x1={360 + (i % 8) * 30} y1={235 + (i > 7 ? 45 : 0) + (i % 3) * 8} x2={350 + (i % 8) * 30} y2={260 + (i > 7 ? 45 : 0) + (i % 3) * 8} stroke="#cfe6ff" strokeWidth="2" strokeLinecap="round" opacity="0.4" />
      ))}

      {type === 'snow' && Array.from({ length: 18 }, (_, i) => (
        <circle key={i} className="sky-flake" style={{ animationDelay: `${(i * 0.7) % 4}s` }} cx={340 + (i % 6) * 45 + (i % 4) * 7} cy={230 + Math.floor(i / 6) * 40 + (i % 2) * 14} r="3" fill="#fff" opacity="0.6" />
      ))}

      {type === 'storm' && <path className="sky-bolt" d="M470 215l-28 52h22l-12 46 42-62h-23l17-36z" fill="#ffd25e" opacity="0.9" />}

      {type === 'fog' && [230, 265, 300, 335].map((y, i) => (
        <rect key={y} x={300 + i * 20} y={y} width="320" height="10" rx="5" fill="#fff" opacity="0.14" />
      ))}
    </svg>
  )
}

export default SkyScene
