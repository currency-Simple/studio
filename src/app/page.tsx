"use client";

import React, { useState, useRef } from 'react';
import { 
  Instagram, 
  Twitter, 
  Linkedin, 
  Facebook,
  Youtube,
  Twitch,
  MessageCircle,
  Video,
  MessagesSquare,
  MessageSquare,
  Ghost,
  Pin,
  Info,
  Send,
  Globe,
  PlayCircle,
  Gamepad2,
  AtSign,
  Cloud,
  Hash,
  Download, 
  Palette, 
  Layout, 
  RefreshCw,
  Plus,
  Pipette,
  Trash2,
  Settings,
  Maximize2,
  Paintbrush,
  Grid3X3,
  Check,
  GripVertical,
} from 'lucide-react';
import { PLATFORMS, PlatformSize } from '@/lib/platforms';
import { WallpaperCanvas } from '@/components/WallpaperCanvas';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { cn } from '@/lib/utils';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Separator } from '@/components/ui/separator';

const ICON_MAP: Record<string, any> = {
  Facebook,
  MessageCircle,
  Instagram,
  Video,
  MessagesSquare,
  MessageSquare,
  Ghost,
  Twitter,
  Pin,
  Info,
  Linkedin,
  Send,
  Globe,
  PlayCircle,
  Gamepad2,
  AtSign,
  Cloud,
  Hash,
  Vimeo: Video,
  Twitch,
  Youtube,
};

const COLOR_LIBRARY: Record<string, string[]> = {
  'Deep Ocean': ['#0C2B4E', '#1A3D64', '#1D546C', '#30364F', '#111F35', '#233D4D', '#215E61', '#1C4D8D', '#0F2854', '#001F3D'],
  'Sunset Glow': ['#FFF8D4', '#FFE1AF', '#E2B59A', '#FFC69D', '#FFE6D4', '#FFE797', '#FCB53B', '#FBA518', '#F9CB43', '#FF714B'],
  'Nature Earth': ['#A3B087', '#C9B59C', '#D9CFC7', '#703B3B', '#A18D6D', '#E1D0B3', '#957C62', '#84994F', '#A89C29', '#AEB877'],
  'Soft Pastels': ['#F4F4F4', '#D6F4ED', '#87BAC3', '#EFE9E3', '#F9F8F6', '#9BB4C0', '#ECF4E8', '#CBF3BB', '#ABE7B2', '#93BFC7'],
  'Vibrant Pop': ['#CD2C58', '#E06B80', '#A72703', '#E52020', '#C71E64', '#FF0066', '#E62727', '#FFA4A4', '#FFBDBD', '#F7A8C4'],
  'Mystic Deep': ['#53629E', '#473472', '#B77466', '#4D2D8C', '#6A0066', '#934790', '#E8D4B7', '#4E56C0', '#9B5DE0', '#D78FEE'],
  'Modern Grey': ['#222222', '#ECECEC', '#F2F2F2', '#DCDCDC', '#000000', '#C8AAAA', '#9F8383', '#EEEEEE', '#F5F2F2', '#2B2A2A'],
};

const PRESET_PALETTES = [
  ['#0C2B4E', '#1A3D64', '#FFF8D4'],
  ['#CD2C58', '#E06B80', '#FFC69D'],
  ['#4D2D8C', '#6A0066', '#934790'],
  ['#A3B087', '#C9B59C', '#F9F8F6'],
  ['#E52020', '#FBA518', '#F9CB43'],
];

export type RenderStyle = 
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
  | 'triangles'
  | 'shapes'
  | 'emojis'
  | 'drawings';

export default function PublicationSizeMaker() {
  const [selectedPlatform, setSelectedPlatform] = useState(PLATFORMS[0]);
  const [selectedSize, setSelectedSize] = useState<PlatformSize>(PLATFORMS[0].sizes[0]);
  const [colors, setColors] = useState<string[]>(PRESET_PALETTES[0]);
  const [style, setStyle] = useState<RenderStyle>('linear-gradient');
  const [exportRequested, setExportRequested] = useState(false);
  const [draggedColorIndex, setDraggedColorIndex] = useState<number | null>(null);
  
  const colorInputRef = useRef<HTMLInputElement>(null);

  const handlePlatformChange = (platformId: string) => {
    const platform = PLATFORMS.find(p => p.id === platformId);
    if (platform) {
      setSelectedPlatform(platform);
      setSelectedSize(platform.sizes[0]);
    }
  };

  const handleDownload = () => {
    setExportRequested(true);
  };

  const onExportReady = (dataUrl: string) => {
    setExportRequested(false);
    const link = document.createElement('a');
    link.download = `wallpaper-${selectedSize.id}-${style}.png`;
    link.href = dataUrl;
    link.click();
  };

  const shuffleColors = () => {
    const randomPalette = PRESET_PALETTES[Math.floor(Math.random() * PRESET_PALETTES.length)];
    setColors([...randomPalette].sort(() => Math.random() - 0.5));
  };

  const addColor = (color: string) => {
    if (colors.length < 10) {
      setColors([...colors, color.toUpperCase()]);
    }
  };

  const removeColor = (index: number) => {
    if (colors.length > 1) {
      const newColors = [...colors];
      newColors.splice(index, 1);
      setColors(newColors);
    }
  };

  // Drag and Drop Handlers for Palette Reordering
  const handleDragStart = (e: React.DragEvent, index: number) => {
    setDraggedColorIndex(index);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDragOver = (e: React.DragEvent, index: number) => {
    e.preventDefault();
    if (draggedColorIndex === null || draggedColorIndex === index) return;
    
    const newColors = [...colors];
    const item = newColors.splice(draggedColorIndex, 1)[0];
    newColors.splice(index, 0, item);
    setColors(newColors);
    setDraggedColorIndex(index);
  };

  const handleDragEnd = () => {
    setDraggedColorIndex(null);
  };

  // Drag from Library handler
  const handleLibraryDragStart = (e: React.DragEvent, color: string) => {
    e.dataTransfer.setData('text/plain', color);
    e.dataTransfer.effectAllowed = 'copy';
  };

  const handleDropToPalette = (e: React.DragEvent) => {
    e.preventDefault();
    const color = e.dataTransfer.getData('text/plain');
    if (color && color.startsWith('#')) {
      addColor(color);
    }
  };

  return (
    <div className="fixed inset-0 flex flex-col bg-slate-950 overflow-hidden">
      <input 
        type="color" 
        ref={colorInputRef} 
        className="sr-only" 
        onChange={(e) => addColor(e.target.value)}
      />

      <div className="flex-1 relative flex items-center justify-center p-4 md:p-12 lg:p-24 z-0">
        <div className="w-full h-full flex items-center justify-center pointer-events-none">
          <WallpaperCanvas 
            width={selectedSize.width} 
            height={selectedSize.height} 
            colors={colors} 
            style={style}
            onExport={onExportReady}
            triggerExport={exportRequested}
          />
        </div>

        <div className="absolute top-6 left-6 flex items-center gap-3 bg-black/20 backdrop-blur-md px-4 py-2 rounded-2xl border border-white/10">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-primary-foreground shadow-lg">
            <Layout className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-sm font-bold text-white tracking-tight">SizeMaker</h1>
            <p className="text-[10px] text-white/50 font-medium uppercase tracking-widest leading-none">Studio</p>
          </div>
        </div>

        <div className="absolute top-6 right-6 flex items-center gap-2">
          <Button 
            onClick={handleDownload} 
            className="rounded-full h-12 px-6 shadow-2xl bg-primary hover:bg-primary/90 text-white border-none font-bold gap-2"
          >
            <Download className="w-5 h-5" />
            <span className="hidden sm:inline">Export PNG</span>
          </Button>
        </div>

        <div className="absolute bottom-24 left-1/2 -translate-x-1/2 flex items-center gap-4 bg-black/40 backdrop-blur-xl px-4 py-2 rounded-full border border-white/10 text-white/70 text-[10px] font-medium tracking-wide">
          <span className="flex items-center gap-1.5">
            <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
            {selectedSize.width} × {selectedSize.height}
          </span>
          <div className="w-px h-3 bg-white/10" />
          <span>{selectedSize.name}</span>
        </div>
      </div>

      <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2 bg-white/95 backdrop-blur-2xl p-2 rounded-[2rem] shadow-[0_20px_50px_-12px_rgba(0,0,0,0.5)] border border-white/20">
        
        <Popover>
          <PopoverTrigger asChild>
            <Button variant="ghost" size="icon" className="h-12 w-12 rounded-full hover:bg-slate-100 text-slate-600 transition-all hover:scale-110" title="Platforms">
              <Maximize2 className="w-5 h-5" />
            </Button>
          </PopoverTrigger>
          <PopoverContent side="top" className="w-72 p-4 rounded-2xl border-none shadow-2xl mb-2">
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-primary font-bold text-[10px] uppercase tracking-widest">
                <Maximize2 className="w-3 h-3" /> Platform Presets
              </div>
              <ScrollArea className="h-48 pr-2">
                <div className="grid grid-cols-4 gap-1.5">
                  {PLATFORMS.map((platform) => {
                    const Icon = ICON_MAP[platform.icon] || Info;
                    const isActive = selectedPlatform.id === platform.id;
                    return (
                      <button
                        key={platform.id}
                        onClick={() => handlePlatformChange(platform.id)}
                        className={cn(
                          "flex items-center justify-center aspect-square rounded-lg transition-all border",
                          isActive 
                            ? "bg-primary text-white border-primary shadow-md" 
                            : "bg-slate-50 text-slate-400 border-transparent hover:border-primary/20 hover:bg-slate-100"
                        )}
                        title={platform.name}
                      >
                        <Icon className="w-4 h-4" />
                      </button>
                    );
                  })}
                </div>
              </ScrollArea>
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Selected Format</label>
                <Select 
                  value={selectedSize.id} 
                  onValueChange={(val) => {
                    const size = selectedPlatform.sizes.find(s => s.id === val);
                    if (size) setSelectedSize(size);
                  }}
                >
                  <SelectTrigger className="bg-slate-50 border-none h-10 font-medium rounded-lg text-xs">
                    <SelectValue placeholder="Select size" />
                  </SelectTrigger>
                  <SelectContent className="rounded-xl border-none shadow-2xl">
                    {selectedPlatform.sizes.map((size) => (
                      <SelectItem key={size.id} value={size.id} className="rounded-lg text-xs">
                        {size.name} ({size.width}×{size.height})
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </PopoverContent>
        </Popover>

        <Popover>
          <PopoverTrigger asChild>
            <Button variant="ghost" size="icon" className="h-12 w-12 rounded-full hover:bg-slate-100 text-slate-600 transition-all hover:scale-110" title="Active Palette">
              <Palette className="w-5 h-5" />
            </Button>
          </PopoverTrigger>
          <PopoverContent 
            side="top" 
            className="w-72 p-4 rounded-2xl border-none shadow-2xl mb-2"
            onDragOver={(e) => e.preventDefault()}
            onDrop={handleDropToPalette}
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-primary font-bold text-[10px] uppercase tracking-widest">
                  <Palette className="w-3 h-3" /> Active Palette
                </div>
                <div className="flex gap-1">
                  <Button variant="ghost" size="icon" onClick={() => colorInputRef.current?.click()} className="h-6 w-6 text-primary rounded-full" title="Pick Custom">
                    <Pipette className="w-3 h-3" />
                  </Button>
                  <Button variant="ghost" size="icon" onClick={shuffleColors} className="h-6 w-6 text-primary rounded-full" title="Shuffle Palette">
                    <RefreshCw className="w-3 h-3" />
                  </Button>
                </div>
              </div>
              <div className="space-y-1.5 p-3 bg-slate-50 rounded-xl min-h-[60px]">
                {colors.map((color, idx) => (
                  <div 
                    key={idx} 
                    draggable
                    onDragStart={(e) => handleDragStart(e, idx)}
                    onDragOver={(e) => handleDragOver(e, idx)}
                    onDragEnd={handleDragEnd}
                    className={cn(
                      "group relative flex items-center gap-2 p-1.5 rounded-lg bg-white border border-slate-200 cursor-grab active:cursor-grabbing transition-all",
                      draggedColorIndex === idx && "opacity-50 scale-95 border-primary shadow-inner"
                    )}
                  >
                    <div className="text-slate-300">
                      <GripVertical className="w-3 h-3" />
                    </div>
                    <div 
                      className="w-5 h-5 rounded-full border border-black/5 shadow-sm" 
                      style={{ backgroundColor: color }}
                    />
                    <span className="text-[9px] font-mono font-bold text-slate-500 uppercase">{color}</span>
                    <button 
                      onClick={() => removeColor(idx)}
                      className="ml-auto bg-slate-50 hover:bg-destructive hover:text-white text-slate-400 rounded-md p-1 transition-colors"
                    >
                      <Trash2 className="w-2.5 h-2.5" />
                    </button>
                  </div>
                ))}
                {colors.length === 0 && (
                  <p className="text-[10px] text-slate-400 text-center py-4 font-medium italic">Drag colors here from library</p>
                )}
                {colors.length < 10 && (
                  <button 
                    onClick={() => colorInputRef.current?.click()}
                    className="w-full h-8 mt-2 rounded-lg border-2 border-dashed border-slate-200 flex items-center justify-center text-slate-400 hover:border-primary hover:text-primary transition-all bg-white text-[10px] font-bold"
                  >
                    <Plus className="w-3 h-3 mr-1" /> Add Layer
                  </button>
                )}
              </div>
              <p className="text-[9px] text-slate-400 text-center italic">Drag handles to reorder layers</p>
            </div>
          </PopoverContent>
        </Popover>

        <Popover>
          <PopoverTrigger asChild>
            <Button variant="ghost" size="icon" className="h-12 w-12 rounded-full hover:bg-slate-100 text-slate-600 transition-all hover:scale-110" title="Color Library">
              <Grid3X3 className="w-5 h-5" />
            </Button>
          </PopoverTrigger>
          <PopoverContent side="top" className="w-80 p-0 rounded-2xl border-none shadow-2xl mb-2 overflow-hidden">
            <div className="bg-primary px-4 py-2 flex items-center gap-2">
              <Grid3X3 className="w-3 h-3 text-white" />
              <span className="text-[10px] font-bold text-white uppercase tracking-widest">Color Library</span>
            </div>
            <ScrollArea className="h-64 p-4">
              <div className="space-y-4">
                {Object.entries(COLOR_LIBRARY).map(([groupName, groupColors]) => (
                  <div key={groupName} className="space-y-2">
                    <h3 className="text-[9px] font-black uppercase tracking-widest text-slate-400">{groupName}</h3>
                    <div className="grid grid-cols-5 gap-1.5">
                      {groupColors.map((color, i) => (
                        <button
                          key={i}
                          draggable
                          onDragStart={(e) => handleLibraryDragStart(e, color)}
                          onClick={() => addColor(color)}
                          className="aspect-square rounded-md border border-black/5 hover:scale-110 transition-transform shadow-sm cursor-grab active:cursor-grabbing"
                          style={{ backgroundColor: color }}
                          title={`Add ${color}`}
                        />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>
            <div className="p-3 bg-slate-50 border-t border-slate-100">
              <p className="text-[9px] text-slate-400 text-center italic">Drag any color to your Active Palette</p>
            </div>
          </PopoverContent>
        </Popover>

        <Popover>
          <PopoverTrigger asChild>
            <Button variant="ghost" size="icon" className="h-12 w-12 rounded-full hover:bg-slate-100 text-slate-600 transition-all hover:scale-110" title="Render Style">
              <Paintbrush className="w-5 h-5" />
            </Button>
          </PopoverTrigger>
          <PopoverContent side="top" className="w-56 p-4 rounded-2xl border-none shadow-2xl mb-2">
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-primary font-bold text-[10px] uppercase tracking-widest">
                <Paintbrush className="w-3 h-3" /> Render Style
              </div>
              <ScrollArea className="h-80 pr-2">
                <div className="grid grid-cols-1 gap-1.5">
                  {[
                    { id: 'solid', label: 'Solid Color' },
                    { id: 'linear-gradient', label: 'Linear Gradient' },
                    { id: 'radial-gradient', label: 'Radial Gradient' },
                    { id: 'conic-gradient', label: 'Conic Sweep' },
                    { id: 'mesh-gradient', label: 'Mesh Depth' },
                    { id: 'dots', label: 'Pattern Dots' },
                    { id: 'stripes', label: 'Pattern Stripes' },
                    { id: 'grid', label: 'Blueprint Grid' },
                    { id: 'checkers', label: 'Checkerboard' },
                    { id: 'waves', label: 'Flowing Waves' },
                    { id: 'bokeh', label: 'Bokeh Lights' },
                    { id: 'noise', label: 'Film Grain' },
                    { id: 'triangles', label: 'Low Poly' },
                    { id: 'shapes', label: 'Geometric Shapes' },
                    { id: 'emojis', label: 'Emoji Pattern' },
                    { id: 'drawings', label: 'Generative Drawing' }
                  ].map((s) => (
                    <button
                      key={s.id}
                      onClick={() => setStyle(s.id as any)}
                      className={cn(
                        "px-3 py-2.5 rounded-lg text-[11px] font-bold transition-all border-2 text-left flex items-center justify-between",
                        style === s.id 
                          ? "bg-primary text-white border-primary shadow-md" 
                          : "bg-slate-50 text-slate-500 border-transparent hover:bg-slate-100"
                      )}
                    >
                      {s.label}
                      {style === s.id && <Check className="w-3 h-3 text-white" />}
                    </button>
                  ))}
                </div>
              </ScrollArea>
            </div>
          </PopoverContent>
        </Popover>

        <Separator orientation="vertical" className="h-8 mx-1 opacity-10 bg-black" />

        <Popover>
          <PopoverTrigger asChild>
            <Button variant="ghost" size="icon" className="h-12 w-12 rounded-full hover:bg-slate-100 text-slate-600 transition-all hover:scale-110" title="Settings">
              <Settings className="w-5 h-5" />
            </Button>
          </PopoverTrigger>
          <PopoverContent side="top" className="w-64 p-4 rounded-2xl border-none shadow-2xl mb-2">
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-primary font-bold text-[10px] uppercase tracking-widest">
                <Settings className="w-3 h-3" /> Workspace
              </div>
              <div className="space-y-3">
                <div className="p-3 bg-slate-50 rounded-xl space-y-2">
                  <div className="flex items-center justify-between text-[10px] font-medium">
                    <span className="text-slate-400">Render Engine</span>
                    <span className="text-green-500 font-bold">PRO ACTIVE</span>
                  </div>
                  <div className="flex items-center justify-between text-[10px] font-medium">
                    <span className="text-slate-400">Export Format</span>
                    <span className="text-slate-600 font-bold">PNG 24-BIT</span>
                  </div>
                </div>
                <p className="text-[9px] text-slate-300 text-center font-medium leading-relaxed px-2">
                  Version 2.7.0 (Build 1054)<br/>
                  Powered by SizeMaker Studio Engine
                </p>
              </div>
            </div>
          </PopoverContent>
        </Popover>

      </div>

      <footer className="absolute bottom-4 left-6 z-10 hidden lg:block">
        <p className="text-[9px] text-white/30 font-black uppercase tracking-[0.2em]">
          &copy; {new Date().getFullYear()} SIZEMAKER STUDIO // CLOUD RENDER v2.7
        </p>
      </footer>
    </div>
  );
}
