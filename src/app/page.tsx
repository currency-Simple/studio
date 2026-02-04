
"use client";

import React, { useState, useRef } from 'react';
import { 
  Instagram, 
  Twitter, 
  Linkedin, 
  Monitor, 
  Smartphone, 
  Download, 
  Palette, 
  Layout, 
  RefreshCw,
  Layers,
  Info,
  Plus,
  Pipette,
  Trash2,
  ChevronRight,
  ChevronDown
} from 'lucide-react';
import { PLATFORMS, PlatformSize } from '@/lib/platforms';
import { WallpaperCanvas } from '@/components/WallpaperCanvas';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { cn } from '@/lib/utils';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';

const ICON_MAP: Record<string, any> = {
  Instagram,
  Twitter,
  Linkedin,
  Monitor,
  Smartphone,
};

const PRESET_PALETTES = [
  ['#4B0082', '#8F00FF', '#E6E6FA'],
  ['#1a1a1a', '#333333', '#ffffff'],
  ['#ff5f6d', '#ffc371', '#ffffff'],
  ['#2193b0', '#6dd5ed', '#ffffff'],
  ['#ee0979', '#ff6a00', '#ffffff'],
];

// Generate 1000+ colors programmatically for the library
const generateColorLibrary = () => {
  const groups: Record<string, string[]> = {
    'Indigos': [],
    'Blues': [],
    'Teals': [],
    'Greens': [],
    'Yellows': [],
    'Oranges': [],
    'Reds': [],
    'Pinks': [],
    'Purples': [],
    'Grays': []
  };

  const hues = [
    { name: 'Reds', start: 0, end: 20 },
    { name: 'Oranges', start: 21, end: 50 },
    { name: 'Yellows', start: 51, end: 80 },
    { name: 'Greens', start: 81, end: 160 },
    { name: 'Teals', start: 161, end: 190 },
    { name: 'Blues', start: 191, end: 250 },
    { name: 'Indigos', start: 251, end: 280 },
    { name: 'Purples', start: 281, end: 320 },
    { name: 'Pinks', start: 321, end: 350 },
  ];

  hues.forEach(hueGroup => {
    for (let h = hueGroup.start; h <= hueGroup.end; h += 3) {
      for (let s = 40; s <= 100; s += 15) {
        for (let l = 20; l <= 90; l += 10) {
          groups[hueGroup.name].push(`hsl(${h}, ${s}%, ${l}%)`);
        }
      }
    }
  });

  // Grays
  for (let l = 0; l <= 100; l += 2) {
    groups['Grays'].push(`hsl(0, 0%, ${l}%)`);
  }

  return groups;
};

const COLOR_LIBRARY = generateColorLibrary();

export default function PublicationSizeMaker() {
  const [selectedPlatform, setSelectedPlatform] = useState(PLATFORMS[0]);
  const [selectedSize, setSelectedSize] = useState<PlatformSize>(PLATFORMS[0].sizes[0]);
  const [colors, setColors] = useState<string[]>(PRESET_PALETTES[0]);
  const [style, setStyle] = useState<'solid' | 'linear-gradient' | 'radial-gradient' | 'mesh-gradient' | 'dots' | 'stripes'>('linear-gradient');
  const [exportRequested, setExportRequested] = useState(false);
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
      setColors([...colors, color]);
    }
  };

  const removeColor = (index: number) => {
    if (colors.length > 1) {
      const newColors = [...colors];
      newColors.splice(index, 1);
      setColors(newColors);
    }
  };

  const updateColor = (index: number, newColor: string) => {
    const newColors = [...colors];
    newColors[index] = newColor;
    setColors(newColors);
  };

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground font-body">
      {/* Hidden Color Picker Input */}
      <input 
        type="color" 
        ref={colorInputRef} 
        className="sr-only" 
        onChange={(e) => addColor(e.target.value)}
      />

      {/* Header */}
      <header className="px-6 py-4 border-b bg-white/50 backdrop-blur-sm sticky top-0 z-50 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center text-primary-foreground shadow-lg shadow-primary/20">
            <Layout className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight text-primary">SizeMaker</h1>
            <p className="text-xs text-muted-foreground font-medium uppercase tracking-widest">Studio</p>
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          <Button variant="outline" size="sm" className="hidden sm:flex gap-2">
            <Info className="w-4 h-4" />
            Guide
          </Button>
          <Button onClick={handleDownload} className="shadow-lg shadow-primary/20 gap-2 font-semibold">
            <Download className="w-4 h-4" />
            Download PNG
          </Button>
        </div>
      </header>

      <main className="flex-1 container mx-auto p-4 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Controls */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* Step 1: Platform & Size */}
          <Card className="border-none shadow-xl shadow-primary/5 overflow-hidden">
            <div className="bg-primary/5 px-6 py-4 border-b">
              <h2 className="font-bold flex items-center gap-2 text-primary">
                <Layers className="w-4 h-4" /> 1. Dimensions
              </h2>
            </div>
            <CardContent className="pt-6 space-y-4">
              <div className="space-y-2">
                <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Platform</label>
                <div className="grid grid-cols-5 gap-2">
                  {PLATFORMS.map((platform) => {
                    const Icon = ICON_MAP[platform.icon];
                    const isActive = selectedPlatform.id === platform.id;
                    return (
                      <button
                        key={platform.id}
                        onClick={() => handlePlatformChange(platform.id)}
                        className={cn(
                          "flex flex-col items-center justify-center p-2 rounded-lg transition-all border-2",
                          isActive 
                            ? "bg-primary text-white border-primary shadow-lg" 
                            : "bg-white text-muted-foreground border-transparent hover:border-primary/20 hover:bg-primary/5"
                        )}
                        title={platform.name}
                      >
                        <Icon className="w-5 h-5" />
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Specific Size</label>
                <Select 
                  value={selectedSize.id} 
                  onValueChange={(val) => {
                    const size = selectedPlatform.sizes.find(s => s.id === val);
                    if (size) setSelectedSize(size);
                  }}
                >
                  <SelectTrigger className="bg-white border-primary/20 h-12">
                    <SelectValue placeholder="Select size" />
                  </SelectTrigger>
                  <SelectContent>
                    {selectedPlatform.sizes.map((size) => (
                      <SelectItem key={size.id} value={size.id}>
                        {size.name} ({size.width}×{size.height})
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Step 2: Active Palette */}
          <Card className="border-none shadow-xl shadow-primary/5 overflow-hidden">
             <div className="bg-primary/5 px-6 py-4 border-b flex items-center justify-between">
              <h2 className="font-bold flex items-center gap-2 text-primary">
                <Palette className="w-4 h-4" /> 2. Active Colors
              </h2>
              <div className="flex gap-1">
                <Button 
                  variant="ghost" 
                  size="icon" 
                  onClick={() => colorInputRef.current?.click()} 
                  className="h-8 w-8 text-primary"
                  title="Color Picker Pen"
                >
                  <Pipette className="w-4 h-4" />
                </Button>
                <Button variant="ghost" size="icon" onClick={shuffleColors} className="h-8 w-8 text-primary">
                  <RefreshCw className="w-4 h-4" />
                </Button>
              </div>
            </div>
            <CardContent className="pt-6 space-y-6">
              <div className="flex flex-wrap gap-3">
                {colors.map((color, idx) => (
                  <div key={idx} className="group relative">
                    <div 
                      className="w-10 h-10 rounded-full border-2 border-white shadow-md cursor-pointer hover:scale-110 transition-transform" 
                      style={{ backgroundColor: color }}
                    />
                    <button 
                      onClick={() => removeColor(idx)}
                      className="absolute -top-1 -right-1 bg-destructive text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <Trash2 className="w-2.5 h-2.5" />
                    </button>
                  </div>
                ))}
                {colors.length < 10 && (
                  <button 
                    onClick={() => colorInputRef.current?.click()}
                    className="w-10 h-10 rounded-full border-2 border-dashed border-primary/30 flex items-center justify-center text-primary/50 hover:border-primary hover:text-primary transition-all"
                  >
                    <Plus className="w-5 h-5" />
                  </button>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Step 3: Color Library (1000+ Colors) */}
          <Card className="border-none shadow-xl shadow-primary/5 overflow-hidden h-[400px] flex flex-col">
            <div className="bg-primary/5 px-6 py-4 border-b">
              <h2 className="font-bold flex items-center gap-2 text-primary">
                <Palette className="w-4 h-4" /> 3. Color Library (1000+)
              </h2>
            </div>
            <ScrollArea className="flex-1 p-4">
              <div className="space-y-4">
                {Object.entries(COLOR_LIBRARY).map(([groupName, groupColors]) => (
                  <div key={groupName} className="space-y-2">
                    <h3 className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">{groupName}</h3>
                    <div className="grid grid-cols-8 gap-1.5">
                      {groupColors.map((color, i) => (
                        <button
                          key={i}
                          onClick={() => addColor(color)}
                          className="aspect-square rounded-sm border border-black/5 hover:scale-125 transition-transform hover:z-10"
                          style={{ backgroundColor: color }}
                          title={color}
                        />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>
          </Card>

          {/* Step 4: Style */}
          <Card className="border-none shadow-xl shadow-primary/5 overflow-hidden">
            <div className="bg-primary/5 px-6 py-4 border-b">
              <h2 className="font-bold flex items-center gap-2 text-primary">
                <Palette className="w-4 h-4" /> 4. Artistic Style
              </h2>
            </div>
            <CardContent className="pt-6">
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: 'solid', label: 'Solid' },
                  { id: 'linear-gradient', label: 'Linear' },
                  { id: 'radial-gradient', label: 'Radial' },
                  { id: 'mesh-gradient', label: 'Mesh' },
                  { id: 'dots', label: 'Dots' },
                  { id: 'stripes', label: 'Stripes' }
                ].map((s) => (
                  <button
                    key={s.id}
                    onClick={() => setStyle(s.id as any)}
                    className={cn(
                      "px-3 py-2 rounded-lg text-xs font-medium border transition-all",
                      style === s.id 
                        ? "bg-primary text-white border-primary shadow-md" 
                        : "bg-white text-muted-foreground border-primary/10 hover:border-primary/30"
                    )}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Preview Area */}
        <div className="lg:col-span-8 space-y-6">
          <div className="h-full min-h-[500px] flex flex-col bg-white rounded-2xl shadow-2xl shadow-primary/10 border p-6 md:p-12 relative">
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-primary/5 rounded-lg">
                  {React.createElement(ICON_MAP[selectedPlatform.icon], { className: "w-5 h-5 text-primary" })}
                </div>
                <div>
                  <h3 className="font-bold text-lg">{selectedSize.name}</h3>
                  <p className="text-sm text-muted-foreground">{selectedSize.width} × {selectedSize.height} pixels • {selectedSize.aspectRatio}</p>
                </div>
              </div>
              <div className="hidden md:flex items-center gap-2 bg-muted/50 p-1 rounded-lg border text-xs font-medium">
                 <button className="px-3 py-1 bg-white rounded shadow-sm">Preview</button>
                 <button className="px-3 py-1 text-muted-foreground hover:text-foreground">Mockup</button>
              </div>
            </div>

            <div className="flex-1 flex items-center justify-center relative">
              <div className="max-w-full max-h-full w-full h-full flex items-center justify-center">
                 <WallpaperCanvas 
                  width={selectedSize.width} 
                  height={selectedSize.height} 
                  colors={colors} 
                  style={style}
                  onExport={onExportReady}
                  triggerExport={exportRequested}
                />
              </div>
            </div>

            <div className="mt-8 pt-6 border-t flex items-center justify-between text-muted-foreground text-xs italic">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                Live High-Definition Preview
              </div>
              <div>Quality: 100% PNG</div>
            </div>
          </div>
        </div>
      </main>

      <footer className="py-6 px-8 border-t bg-white/50 text-center">
        <p className="text-xs text-muted-foreground">
          &copy; {new Date().getFullYear()} SizeMaker Studio. Creative Flow.
        </p>
      </footer>
    </div>
  );
}
