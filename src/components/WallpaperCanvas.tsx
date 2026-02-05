
"use client";

import React, { useRef, useEffect } from 'react';

export type WallpaperStyle = 'solid' | 'linear-gradient';

interface WallpaperCanvasProps {
  width: number;
  height: number;
  colors: string[];
  style: WallpaperStyle;
  onExport?: (dataUrl: string) => void;
  triggerExport?: boolean;
}

export const WallpaperCanvas: React.FC<WallpaperCanvasProps> = ({
  width,
  height,
  colors,
  style,
  onExport,
  triggerExport
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const draw = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, width, height);

    if (colors.length === 0) return;

    const safeColor = (idx: number) => colors[idx % colors.length] || colors[0];

    switch (style) {
      case 'solid': {
        ctx.fillStyle = safeColor(0);
        ctx.fillRect(0, 0, width, height);
        break;
      }
      case 'linear-gradient': {
        const gradient = ctx.createLinearGradient(0, 0, width, height);
        if (colors.length === 1) {
          gradient.addColorStop(0, safeColor(0));
          gradient.addColorStop(1, safeColor(0));
        } else {
          colors.forEach((color, index) => {
            gradient.addColorStop(index / (colors.length - 1), color);
          });
        }
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, width, height);
        break;
      }
      default:
        ctx.fillStyle = safeColor(0);
        ctx.fillRect(0, 0, width, height);
    }
  };

  useEffect(() => {
    draw();
  }, [width, height, colors, style]);

  useEffect(() => {
    if (triggerExport && canvasRef.current) {
      const dataUrl = canvasRef.current.toDataURL('image/png');
      onExport?.(dataUrl);
    }
  }, [triggerExport, onExport]);

  return (
    <div className="relative w-full aspect-square md:aspect-auto h-full flex items-center justify-center overflow-hidden bg-muted rounded-xl border-4 border-white shadow-2xl">
      <canvas
        ref={canvasRef}
        width={width}
        height={height}
        className="max-w-full max-h-full object-contain"
        style={{ width: 'auto', height: '100%' }}
      />
      <div className="absolute bottom-4 right-4 bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-mono text-white pointer-events-none">
        {width} × {height}
      </div>
    </div>
  );
};
