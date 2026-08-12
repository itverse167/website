interface TeamAvatarProps {
  initials: string
  color: string
  size?: number
}

/** Abstract geometric identity avatar — used instead of any photo since real photos aren't available yet. */
export default function TeamAvatar({ initials, color, size = 88 }: TeamAvatarProps) {
  return (
    <div
      className="relative flex items-center justify-center rounded-2xl"
      style={{
        width: size,
        height: size,
        background: `linear-gradient(145deg, ${color}22, transparent)`,
        border: `1px solid ${color}55`,
        boxShadow: `0 0 30px -10px ${color}80`,
      }}
    >
      <svg width={size} height={size} viewBox="0 0 88 88" className="absolute inset-0" aria-hidden>
        <circle cx="44" cy="44" r="40" fill="none" stroke={color} strokeWidth="0.6" opacity="0.35" />
        <circle cx="44" cy="8" r="1.4" fill={color} />
        <circle cx="80" cy="44" r="1.4" fill={color} />
        <circle cx="44" cy="80" r="1.4" fill={color} />
        <circle cx="8" cy="44" r="1.4" fill={color} />
      </svg>
      <span className="font-display text-2xl font-bold" style={{ color }}>
        {initials}
      </span>
    </div>
  )
}
