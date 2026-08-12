interface NetworkLinesProps {
  className?: string
}

/** Faint connective lines between floating nodes — used behind the community section. */
export default function NetworkLines({ className = '' }: NetworkLinesProps) {
  const nodes = [
    [8, 20], [22, 8], [40, 24], [58, 10], [76, 26], [92, 14],
    [14, 48], [34, 58], [52, 46], [70, 60], [88, 50],
    [20, 82], [44, 88], [64, 80], [84, 86],
  ]
  const edges: [number, number][] = [
    [0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [0, 6], [6, 7], [7, 8], [8, 9], [9, 10],
    [6, 11], [7, 12], [8, 13], [9, 14], [2, 8], [4, 10],
  ]
  return (
    <svg
      aria-hidden
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
    >
      {edges.map(([a, b], i) => (
        <line
          key={i}
          x1={nodes[a][0]}
          y1={nodes[a][1]}
          x2={nodes[b][0]}
          y2={nodes[b][1]}
          stroke="url(#nl-grad)"
          strokeWidth="0.15"
        />
      ))}
      {nodes.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="0.5" fill="#00C6FF" opacity="0.7" />
      ))}
      <defs>
        <linearGradient id="nl-grad" x1="0" y1="0" x2="100" y2="100">
          <stop offset="0%" stopColor="#00C6FF" />
          <stop offset="100%" stopColor="#7A3CFF" />
        </linearGradient>
      </defs>
    </svg>
  )
}
