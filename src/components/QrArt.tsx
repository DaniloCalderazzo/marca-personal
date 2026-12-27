import React, { useMemo } from 'react';

interface QrArtProps {
  seed: number;
  size?: number;
  color?: string;
  accent?: string;
  className?: string;
}

/**
 * Matriz gráfica estilo QR térmico retro.
 * Intencionalmente NO legible/escaneable (sin finder patterns válidos ni formato QR real).
 */
export const QrArt: React.FC<QrArtProps> = ({
  seed,
  size = 56,
  color = '#151517',
  accent,
  className = '',
}) => {
  const gridSize = 11;

  const cells = useMemo(() => {
    const out: { x: number; y: number; isAccent: boolean }[] = [];
    let s = seed * 4999 + 12347;
    const rand = () => {
      s = (s * 9301 + 49297) % 233280;
      return s / 233280;
    };

    for (let y = 0; y < gridSize; y++) {
      for (let x = 0; x < gridSize; x++) {
        // Stylized non-standard corner markers (broken on purpose so scanners ignore them)
        const inTL = x < 3 && y < 3;
        const inTR = x >= gridSize - 3 && y < 3;
        const inBL = x < 3 && y >= gridSize - 3;

        if (inTL || inTR || inBL) {
          const lx = inTR ? x - (gridSize - 3) : x;
          const ly = inBL ? y - (gridSize - 3) : y;
          const isCenter = lx === 1 && ly === 1;
          // Intentional gap so it looks retro-QR without being a valid QR finder
          const isFrame = (lx === 0 && ly !== 2) || (ly === 0 && lx !== 2) || (lx === 2 && ly === 2);
          if (isFrame || isCenter) {
            out.push({ x, y, isAccent: isCenter && Boolean(accent) });
          }
          continue;
        }

        if (rand() > 0.44) {
          out.push({ x, y, isAccent: false });
        }
      }
    }
    return out;
  }, [seed, accent]);

  const cell = 100 / gridSize;

  return (
    <div
      className={`inline-flex items-center justify-center rounded-md border border-ink/25 bg-[#FFFDF8] p-1 ${className}`}
      style={{ width: size, height: size }}
      aria-hidden="true"
      title="QR decorativo retro"
    >
      <svg viewBox="0 0 100 100" className="w-full h-full">
        {cells.map((c, idx) => (
          <rect
            key={idx}
            x={c.x * cell + 0.4}
            y={c.y * cell + 0.4}
            width={cell - 0.8}
            height={cell - 0.8}
            rx={1.2}
            fill={c.isAccent && accent ? accent : color}
          />
        ))}
      </svg>
    </div>
  );
};
