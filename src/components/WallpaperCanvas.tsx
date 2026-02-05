"use client";

import React, { useRef, useEffect } from 'react';

type WallpaperStyle = 
  | 'solid' 
  | 'linear-gradient' 
  | 'radial-gradient' 
  | 'conic-gradient'
  | 'mesh-gradient' 
  | 'dots' 
  | 'stripes'
  | 'grid'
  | 'checkers'
  | 'waves'
  | 'bokeh'
  | 'noise'
  | 'triangles';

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

    // Reset transform
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, width, height);

    if (colors.length === 0) return;

    // Background fill (base color)
    ctx.fillStyle = colors[0];
    ctx.fillRect(0, 0, width, height);

    switch (style) {
      case 'solid':
        // Already handled by base fill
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

      case 'conic-gradient': {
        const grad = ctx.createConicGradient(0, width / 2, height / 2);
        colors.forEach((color, i) => {
          grad.addColorStop(i / (colors.length - 1 || 1), color);
        });
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, width, height);
        break;
      }

      case 'mesh-gradient': {
        const grad = ctx.createLinearGradient(0, 0, width, height);
        grad.addColorStop(0, colors[0]);
        if (colors[1]) grad.addColorStop(0.5, colors[1]);
        if (colors[2]) grad.addColorStop(1, colors[2]);
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, width, height);

        ctx.save();
        ctx.globalAlpha = 0.5;
        const grad2 = ctx.createRadialGradient(width, 0, 0, width, 0, Math.max(width, height));
        grad2.addColorStop(0, colors[colors.length - 1]);
        grad2.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = grad2;
        ctx.fillRect(0, 0, width, height);
        ctx.restore();
        break;
      }

      case 'dots': {
        const spacing = Math.min(width, height) / 15;
        const radius = spacing / 4;
        ctx.fillStyle = colors[1] || 'rgba(255,255,255,0.3)';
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
        const stripeWidth = Math.min(width, height) / 8;
        ctx.save();
        ctx.fillStyle = colors[1] || 'rgba(255,255,255,0.2)';
        ctx.rotate(Math.PI / 4);
        for (let i = -width * 2; i < width * 2; i += stripeWidth * 2) {
          ctx.fillRect(i, -height * 2, stripeWidth, height * 4);
        }
        ctx.restore();
        break;
      }

      case 'grid': {
        const spacing = Math.min(width, height) / 10;
        ctx.strokeStyle = colors[1] || 'rgba(255,255,255,0.2)';
        ctx.lineWidth = 2;
        for (let x = 0; x <= width; x += spacing) {
          ctx.beginPath();
          ctx.moveTo(x, 0);
          ctx.lineTo(x, height);
          ctx.stroke();
        }
        for (let y = 0; y <= height; y += spacing) {
          ctx.beginPath();
          ctx.moveTo(0, y);
          ctx.lineTo(width, y);
          ctx.stroke();
        }
        break;
      }

      case 'checkers': {
        const size = Math.min(width, height) / 10;
        ctx.fillStyle = colors[1] || 'rgba(255,255,255,0.1)';
        for (let x = 0; x < width; x += size * 2) {
          for (let y = 0; y < height; y += size * 2) {
            ctx.fillRect(x, y, size, size);
            ctx.fillRect(x + size, y + size, size, size);
          }
        }
        break;
      }

      case 'waves': {
        ctx.save();
        colors.slice(1).forEach((color, idx) => {
          ctx.fillStyle = color;
          ctx.globalAlpha = 0.3;
          ctx.beginPath();
          ctx.moveTo(0, height);
          const offset = idx * 20;
          for (let x = 0; x <= width; x++) {
            const y = height / 2 + Math.sin(x * 0.01 + offset) * (height / 8);
            ctx.lineTo(x, y);
          }
          ctx.lineTo(width, height);
          ctx.fill();
        });
        ctx.restore();
        break;
      }

      case 'bokeh': {
        ctx.save();
        for (let i = 0; i < 20; i++) {
          const x = Math.random() * width;
          const y = Math.random() * height;
          const r = Math.random() * (Math.min(width, height) / 3);
          const color = colors[Math.floor(Math.random() * colors.length)];
          
          const grad = ctx.createRadialGradient(x, y, 0, x, y, r);
          grad.addColorStop(0, color);
          grad.addColorStop(1, 'rgba(0,0,0,0)');
          
          ctx.globalAlpha = 0.4;
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(x, y, r, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
        break;
      }

      case 'noise': {
        ctx.save();
        for (let i = 0; i < 5000; i++) {
          const x = Math.random() * width;
          const y = Math.random() * height;
          ctx.fillStyle = colors[1] || 'rgba(255,255,255,0.2)';
          ctx.fillRect(x, y, 1, 1);
        }
        ctx.restore();
        break;
      }

      case 'triangles': {
        ctx.save();
        const size = Math.min(width, height) / 5;
        ctx.globalAlpha = 0.2;
        for (let x = -size; x < width + size; x += size) {
          for (let y = -size; y < height + size; y += size) {
            const color = colors[Math.floor(Math.random() * colors.length)];
            ctx.fillStyle = color;
            ctx.beginPath();
            ctx.moveTo(x + size / 2, y);
            ctx.lineTo(x + size, y + size);
            ctx.lineTo(x, y + size);
            ctx.closePath();
            ctx.fill();
          }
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