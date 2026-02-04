"use client";

import React, { useRef, useEffect } from 'react';

type WallpaperStyle = 'solid' | 'linear-gradient' | 'radial-gradient' | 'mesh-gradient' | 'dots' | 'stripes';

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
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Reset transform
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, width, height);

    if (colors.length === 0) return;

    switch (style) {
      case 'solid':
        ctx.fillStyle = colors[0];
        ctx.fillRect(0, 0, width, height);
        break;

      case 'linear-gradient': {
        const grad = ctx.createLinearGradient(0, 0, width, height);
        colors.forEach((color, i) => {
          grad.addColorStop(i / (colors.length - 1 || 1), color);
        });
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, width, height);
        break;
      }

      case 'radial-gradient': {
        const grad = ctx.createRadialGradient(width / 2, height / 2, 0, width / 2, height / 2, Math.max(width, height) / 1.5);
        colors.forEach((color, i) => {
          grad.addColorStop(i / (colors.length - 1 || 1), color);
        });
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, width, height);
        break;
      }

      case 'mesh-gradient': {
        // Simple mesh approximation with multi-stops gradients
        const grad = ctx.createLinearGradient(0, 0, width, height);
        grad.addColorStop(0, colors[0]);
        if (colors[1]) grad.addColorStop(0.5, colors[1]);
        if (colors[2]) grad.addColorStop(1, colors[2]);
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, width, height);

        // Overlay with a radial gradient for extra depth
        // We use globalAlpha to handle transparency correctly regardless of color format (Hex/HSL)
        ctx.save();
        ctx.globalAlpha = 0.5;
        const grad2 = ctx.createRadialGradient(width, 0, 0, width, 0, Math.max(width, height));
        grad2.addColorStop(0, colors[colors.length - 1]);
        grad2.addColorStop(1, 'transparent');
        ctx.fillStyle = grad2;
        ctx.fillRect(0, 0, width, height);
        ctx.restore();
        break;
      }

      case 'dots': {
        ctx.fillStyle = colors[0];
        ctx.fillRect(0, 0, width, height);
        
        const dotColor = colors[1] || '#ffffff88';
        const spacing = Math.min(width, height) / 20;
        const radius = spacing / 4;
        
        ctx.fillStyle = dotColor;
        for (let x = 0; x < width + spacing; x += spacing) {
          for (let y = 0; y < height + spacing; y += spacing) {
            ctx.beginPath();
            ctx.arc(x, y, radius, 0, Math.PI * 2);
            ctx.fill();
          }
        }
        break;
      }

      case 'stripes': {
        ctx.fillStyle = colors[0];
        ctx.fillRect(0, 0, width, height);
        
        const stripeColor = colors[1] || '#ffffff44';
        const stripeWidth = Math.min(width, height) / 10;
        
        ctx.save();
        ctx.fillStyle = stripeColor;
        ctx.rotate(Math.PI / 4);
        for (let i = -width * 2; i < width * 2; i += stripeWidth * 2) {
          ctx.fillRect(i, -height * 2, stripeWidth, height * 4);
        }
        ctx.restore();
        break;
      }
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