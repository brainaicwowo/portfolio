const DEFAULT_PARTICLES = [
  { left: '6%', size: 4, height: 36, duration: 2.4, delay: 0.2, color: '#6D28D9' },
  { left: '14%', size: 3, height: 28, duration: 2.9, delay: 0.8, color: '#38BDF8' },
  { left: '22%', size: 5, height: 44, duration: 2.1, delay: 0.4, color: '#8B5CF6' },
  { left: '31%', size: 4, height: 34, duration: 2.6, delay: 1.1, color: '#38BDF8' },
  { left: '41%', size: 5, height: 48, duration: 2.0, delay: 0.3, color: '#6D28D9' },
  { left: '49%', size: 6, height: 56, duration: 1.9, delay: 0.6, color: '#A78BFA' },
  { left: '57%', size: 5, height: 50, duration: 2.1, delay: 0.1, color: '#38BDF8' },
  { left: '66%', size: 4, height: 40, duration: 2.3, delay: 0.9, color: '#8B5CF6' },
  { left: '75%', size: 5, height: 46, duration: 2.0, delay: 0.5, color: '#38BDF8' },
  { left: '84%', size: 4, height: 38, duration: 2.5, delay: 1.2, color: '#A78BFA' },
  { left: '92%', size: 5, height: 42, duration: 2.2, delay: 0.3, color: '#38BDF8' },
];

const DEFAULT_PILLARS = [
  { left: '15%', width: 3, duration: 1.9, delay: 0.2, color: '#6D28D9' },
  { left: '31%', width: 4, duration: 1.6, delay: 0.6, color: '#38BDF8' },
  { left: '48%', width: 5, duration: 1.4, delay: 0.1, color: '#A78BFA' },
  { left: '63%', width: 4, duration: 1.7, delay: 0.4, color: '#38BDF8' },
  { left: '78%', width: 4, duration: 1.6, delay: 0.3, color: '#8B5CF6' },
  { left: '89%', width: 3, duration: 1.9, delay: 0.5, color: '#38BDF8' },
];

export default function SpiritualPressure({
  prefix = 'reiatsu',
  intensity = 1,
  centerX = '50%',
  centerY = '50%',
  maskStyle = null,
  className = '',
}) {
  const glowAlpha = Math.min(0.85, 0.42 * intensity);
  const streamOpacity = Math.min(0.75, 0.38 * intensity);

  return (
    <div
      aria-hidden="true"
      className={`absolute inset-0 pointer-events-none z-0 overflow-hidden ${className}`}
      style={maskStyle || undefined}
    >
      <style>{`
        @keyframes ${prefix}Rise {
          0% { transform: translateY(12%) scaleY(0.8); opacity: 0; }
          15% { opacity: 0.88; }
          85% { opacity: 0.65; }
          100% { transform: translateY(-115vh) scaleY(1.35); opacity: 0; }
        }
        @keyframes ${prefix}Pillar {
          0% { transform: translateY(100%) scaleY(0.65); opacity: 0; }
          25% { opacity: 0.65; }
          75% { opacity: 0.45; }
          100% { transform: translateY(-100%) scaleY(1.45); opacity: 0; }
        }
        @keyframes ${prefix}Pulse {
          0%, 100% { transform: scale(1); opacity: 0.55; }
          50% { transform: scale(1.08); opacity: 0.82; }
        }
        @keyframes ${prefix}Stream {
          0% { background-position: 0 0; }
          100% { background-position: 0 -240px; }
        }
      `}</style>

      {/* Radial Spiritual Pressure Aura */}
      <div
        className="absolute inset-0"
        style={{
          background: `radial-gradient(circle at ${centerX} ${centerY}, rgba(124, 58, 237, ${glowAlpha}) 0%, rgba(91, 33, 182, ${(glowAlpha * 0.55).toFixed(2)}) 34%, rgba(56, 189, 248, ${(glowAlpha * 0.25).toFixed(2)}) 54%, transparent 78%)`,
          animation: `${prefix}Pulse 2.8s ease-in-out infinite`,
        }}
      />

      {/* Continuous Vertical Reiatsu Stream Lines */}
      <div
        className="absolute inset-0"
        style={{
          opacity: streamOpacity,
          backgroundImage:
            'repeating-linear-gradient(90deg, transparent 0px, transparent 26px, rgba(139, 92, 246, 0.34) 28px, rgba(56, 189, 248, 0.22) 29px, transparent 31px, transparent 64px)',
          backgroundSize: '100% 240px',
          animation: `${prefix}Stream 1.8s linear infinite`,
        }}
      />

      {/* Rising Reiatsu Light Pillars */}
      {DEFAULT_PILLARS.map((col, idx) => (
        <span
          key={`${prefix}-pillar-${idx}`}
          className="absolute inset-y-0"
          style={{
            left: col.left,
            width: `${col.width}px`,
            opacity: Math.min(1, 0.75 * intensity),
            background: `linear-gradient(180deg, transparent 0%, ${col.color} 45%, #F5F5F7 50%, ${col.color} 55%, transparent 100%)`,
            boxShadow: `0 0 18px ${col.color}`,
            animation: `${prefix}Pillar ${col.duration}s linear ${col.delay}s infinite`,
          }}
        />
      ))}

      {/* Rising Spiritual Pressure Sparks */}
      {DEFAULT_PARTICLES.map((p, idx) => (
        <span
          key={`${prefix}-particle-${idx}`}
          className="absolute bottom-0 rounded-full"
          style={{
            left: p.left,
            width: `${p.size}px`,
            height: `${p.height}px`,
            opacity: Math.min(1, 0.85 * intensity),
            background: `linear-gradient(180deg, #FFFFFF, ${p.color}, transparent)`,
            boxShadow: `0 0 14px ${p.color}`,
            animation: `${prefix}Rise ${p.duration}s linear ${p.delay}s infinite`,
          }}
        />
      ))}
    </div>
  );
}