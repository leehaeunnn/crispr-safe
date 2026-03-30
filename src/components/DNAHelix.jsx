import { useMemo } from 'react'

export default function DNAHelix() {
  const basePairs = useMemo(() => {
    const pairs = []
    for (let i = 0; i < 30; i++) {
      const y = i * 40
      const phase = (i / 30) * Math.PI * 4
      const x1 = 50 + Math.sin(phase) * 30
      const x2 = 50 - Math.sin(phase) * 30
      const opacity = 0.3 + Math.abs(Math.sin(phase)) * 0.4
      pairs.push({ y, x1, x2, opacity, phase })
    }
    return pairs
  }, [])

  return (
    <div className="absolute right-10 top-0 h-full w-32">
      <svg
        viewBox="0 0 100 1200"
        className="h-full w-full"
        style={{ animation: 'helix-rotate 20s linear infinite' }}
      >
        {basePairs.map((bp, i) => (
          <g key={i}>
            {/* Left strand */}
            <circle cx={bp.x1} cy={bp.y} r="4" fill="#10B981" opacity={bp.opacity}>
              <animate
                attributeName="cx"
                values={`${bp.x1};${bp.x2};${bp.x1}`}
                dur="4s"
                repeatCount="indefinite"
                begin={`${i * 0.15}s`}
              />
              <animate
                attributeName="opacity"
                values={`${bp.opacity};${1 - bp.opacity + 0.3};${bp.opacity}`}
                dur="4s"
                repeatCount="indefinite"
                begin={`${i * 0.15}s`}
              />
            </circle>
            {/* Right strand */}
            <circle cx={bp.x2} cy={bp.y} r="4" fill="#06B6D4" opacity={bp.opacity}>
              <animate
                attributeName="cx"
                values={`${bp.x2};${bp.x1};${bp.x2}`}
                dur="4s"
                repeatCount="indefinite"
                begin={`${i * 0.15}s`}
              />
              <animate
                attributeName="opacity"
                values={`${bp.opacity};${1 - bp.opacity + 0.3};${bp.opacity}`}
                dur="4s"
                repeatCount="indefinite"
                begin={`${i * 0.15}s`}
              />
            </circle>
            {/* Base pair connection */}
            <line
              x1={bp.x1} y1={bp.y}
              x2={bp.x2} y2={bp.y}
              stroke={i % 2 === 0 ? '#10B981' : '#06B6D4'}
              strokeWidth="1"
              opacity={bp.opacity * 0.5}
            >
              <animate
                attributeName="x1"
                values={`${bp.x1};${bp.x2};${bp.x1}`}
                dur="4s"
                repeatCount="indefinite"
                begin={`${i * 0.15}s`}
              />
              <animate
                attributeName="x2"
                values={`${bp.x2};${bp.x1};${bp.x2}`}
                dur="4s"
                repeatCount="indefinite"
                begin={`${i * 0.15}s`}
              />
            </line>
          </g>
        ))}
      </svg>
    </div>
  )
}
