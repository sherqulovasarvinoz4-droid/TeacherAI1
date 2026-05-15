export function Particles({ count = 18 }: { count?: number }) {
  const items = Array.from({ length: count });
  const colors = ["var(--neon-cyan)", "var(--neon-purple)", "var(--neon-pink)", "var(--neon-green)", "var(--neon-blue)"];
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 overflow-hidden z-0">
      {items.map((_, i) => {
        const size = 2 + ((i * 37) % 5);
        const left = (i * 53) % 100;
        const duration = 12 + ((i * 7) % 18);
        const delay = (i * 1.3) % 14;
        const color = colors[i % colors.length];
        return (
          <span
            key={i}
            className="animate-drift absolute rounded-full"
            style={{
              left: `${left}%`,
              width: size,
              height: size,
              background: color,
              boxShadow: `0 0 ${size * 3}px ${color}`,
              animationDuration: `${duration}s`,
              animationDelay: `-${delay}s`,
              opacity: 0.7,
            }}
          />
        );
      })}
    </div>
  );
}
