"use client";

import React, { useRef, useEffect } from 'react';

export type WallpaperStyle = 
  | 'solid' | 'linear-gradient' | 'radial-gradient' | 'conic-gradient' | 'mesh-gradient'
  | 'monochrome' | 'two-tone' | 'tri-color' | 'angular' | 'pixelated' | 'stripes' | 'dots'
  | 'waves' | 'diagonal' | 'checkered' | 'noise' | 'grainy' | 'grid' | 'aurora' | 'galaxy'
  | 'neon' | 'glassmorphism' | 'watercolor' | 'marble' | 'holographic' | 'glitch'
  | 'sunrise' | 'sunset' | 'ocean' | 'sky' | 'forest' | 'desert' | 'cosmic' | 'shimmering'
  | 'liquid' | 'smoke' | 'fire' | 'metallic' | 'iridescent' | 'chrome' | 'matte' | 'glossy'
  | 'pearl' | 'rainbow' | 'spectrum' | 'prism' | 'geometric' | 'polka-dot' | 'pinstripe'
  | 'chevron' | 'herringbone' | 'camouflage' | 'tie-dye' | 'splatter' | 'grunge' | 'rustic'
  | 'wood' | 'stone' | 'metal' | 'lava' | 'ice' | 'jungle' | 'tropical' | 'night-sky';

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

    ctx.fillStyle = colors[0];
    ctx.fillRect(0, 0, width, height);

    const safeColor = (idx: number) => colors[idx % colors.length] || colors[0];

    switch (style) {
      case 'solid':
      case 'monochrome':
      case 'matte':
        break;

      case 'linear-gradient':
      case 'spectrum':
      case 'rainbow': {
        const grad = ctx.createLinearGradient(0, 0, width, height);
        colors.forEach((color, i) => grad.addColorStop(i / (colors.length - 1 || 1), color));
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, width, height);
        break;
      }

      case 'radial-gradient':
      case 'pearl':
      case 'glossy': {
        const grad = ctx.createRadialGradient(width / 2, height / 2, 0, width / 2, height / 2, Math.max(width, height) / 1.2);
        colors.forEach((color, i) => grad.addColorStop(i / (colors.length - 1 || 1), color));
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, width, height);
        break;
      }

      case 'conic-gradient':
      case 'prism': {
        const grad = ctx.createConicGradient(0, width / 2, height / 2);
        colors.forEach((color, i) => grad.addColorStop(i / (colors.length - 1 || 1), color));
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, width, height);
        break;
      }

      case 'mesh-gradient':
      case 'aurora':
      case 'holographic':
      case 'iridescent': {
        const grad = ctx.createLinearGradient(0, 0, width, height);
        grad.addColorStop(0, safeColor(0));
        grad.addColorStop(0.5, safeColor(1));
        grad.addColorStop(1, safeColor(2));
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, width, height);
        
        ctx.save();
        ctx.globalAlpha = 0.6;
        for(let i=0; i<3; i++) {
          const rGrad = ctx.createRadialGradient(Math.random()*width, Math.random()*height, 0, Math.random()*width, Math.random()*height, Math.max(width, height));
          rGrad.addColorStop(0, safeColor(i+2));
          rGrad.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = rGrad;
          ctx.fillRect(0,0, width, height);
        }
        ctx.restore();
        break;
      }

      case 'dots':
      case 'polka-dot': {
        const spacing = Math.min(width, height) / 15;
        ctx.fillStyle = safeColor(1);
        for (let x = 0; x < width + spacing; x += spacing) {
          for (let y = 0; y < height + spacing; y += spacing) {
            ctx.beginPath();
            ctx.arc(x, y, spacing / 4, 0, Math.PI * 2);
            ctx.fill();
          }
        }
        break;
      }

      case 'stripes':
      case 'pinstripe': {
        const stripeWidth = Math.min(width, height) / (style === 'pinstripe' ? 40 : 10);
        ctx.save();
        ctx.fillStyle = safeColor(1);
        for (let i = 0; i < width * 2; i += stripeWidth * 2) {
          ctx.fillRect(i, 0, stripeWidth, height);
        }
        ctx.restore();
        break;
      }

      case 'grid':
      case 'checkered': {
        const spacing = Math.min(width, height) / 12;
        ctx.fillStyle = safeColor(1);
        for (let x = 0; x < width; x += spacing) {
          for (let y = 0; y < height; y += spacing) {
            if (style === 'checkered' && (x/spacing + y/spacing) % 2 === 0) continue;
            ctx.fillRect(x, y, spacing, spacing);
          }
        }
        break;
      }

      case 'waves':
      case 'ocean':
      case 'liquid': {
        ctx.save();
        colors.slice(1, 5).forEach((color, idx) => {
          ctx.fillStyle = color;
          ctx.globalAlpha = 0.4;
          ctx.beginPath();
          ctx.moveTo(0, height);
          const offset = idx * 50;
          for (let x = 0; x <= width; x += 5) {
            const y = height * 0.6 + Math.sin(x * 0.005 + offset) * (height / 10);
            ctx.lineTo(x, y);
          }
          ctx.lineTo(width, height);
          ctx.fill();
        });
        ctx.restore();
        break;
      }

      case 'noise':
      case 'grainy':
      case 'grunge': {
        const imageData = ctx.createImageData(width, height);
        const data = imageData.data;
        for (let i = 0; i < data.length; i += 4) {
          const val = Math.random() * 255;
          data[i] = val; data[i+1] = val; data[i+2] = val;
          data[i+3] = style === 'grainy' ? 20 : 50;
        }
        ctx.putImageData(imageData, 0, 0);
        break;
      }

      case 'glitch': {
        ctx.fillStyle = safeColor(1);
        for(let i=0; i<15; i++) {
          ctx.globalAlpha = 0.3;
          ctx.fillStyle = colors[i % colors.length];
          ctx.fillRect(Math.random()*width, Math.random()*height, Math.random()*width*0.5, Math.random()*20);
        }
        break;
      }

      case 'galaxy':
      case 'night-sky':
      case 'cosmic': {
        ctx.fillStyle = '#000';
        ctx.fillRect(0,0, width, height);
        const grad = ctx.createRadialGradient(width/2, height/2, 0, width/2, height/2, width);
        grad.addColorStop(0, safeColor(1));
        grad.addColorStop(1, '#000');
        ctx.fillStyle = grad;
        ctx.globalAlpha = 0.5;
        ctx.fillRect(0,0, width, height);
        
        ctx.globalAlpha = 1;
        ctx.fillStyle = '#fff';
        for(let i=0; i<200; i++) {
          ctx.beginPath();
          ctx.arc(Math.random()*width, Math.random()*height, Math.random()*1.5, 0, Math.PI*2);
          ctx.fill();
        }
        break;
      }

      case 'glassmorphism': {
        const grad = ctx.createLinearGradient(0,0,width,height);
        grad.addColorStop(0, safeColor(0));
        grad.addColorStop(1, safeColor(1));
        ctx.fillStyle = grad;
        ctx.fillRect(0,0,width,height);
        
        ctx.fillStyle = 'rgba(255,255,255,0.1)';
        ctx.backdropFilter = 'blur(20px)';
        ctx.beginPath();
        ctx.roundRect(width*0.2, height*0.2, width*0.6, height*0.6, 20);
        ctx.fill();
        break;
      }
      
      default:
        // Fallback to simple gradient if not explicitly handled
        const fallbackGrad = ctx.createLinearGradient(0, 0, width, height);
        colors.forEach((color, i) => fallbackGrad.addColorStop(i / (colors.length - 1 || 1), color));
        ctx.fillStyle = fallbackGrad;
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
