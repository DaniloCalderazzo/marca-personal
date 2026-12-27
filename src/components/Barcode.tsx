import React, { useMemo } from 'react';

interface BarcodeProps {
  seed: number;
  height?: number;
  className?: string;
  color?: string;
}

export const Barcode: React.FC<BarcodeProps> = ({
  seed,
  height = 28,
  className = '',
  color = '#151517',
}) => {
  const bars = useMemo(() => {
    const result: { x: number; w: number }[] = [];
    let x = 0;
    let s = seed * 9301 + 49297;
    const count = 34;
    for (let i = 0; i < count; i++) {
      s = (s * 9301 + 49297) % 233280;
      const r = s / 233280;
      const w = i === 0 || i === count - 1 ? 3 : r > 0.65 ? 3 : r > 0.35 ? 2 : 1;
      const gap = r > 0.7 ? 2.5 : r > 0.3 ? 1.5 : 1;
      result.push({ x, w });
      x += w + gap;
    }
    return { items: result, totalWidth: x };
  }, [seed]);

  return (
    <svg
      viewBox={`0 0 ${bars.totalWidth} ${height}`}
      className={className}
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      {bars.items.map((bar, idx) => (
        <rect
          key={idx}
          x={bar.x}
          y={0}
          width={bar.w}
          height={height}
          fill={color}
          opacity={idx % 7 === 0 ? 0.95 : 0.85}
        />
      ))}
    </svg>
  );
};
