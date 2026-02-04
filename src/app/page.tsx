"use client";

import React, { useState, useEffect } from 'react';
import { 
  Instagram, 
  Twitter, 
  Linkedin, 
  Monitor, 
  Smartphone, 
  Download, 
  Palette, 
  Sparkles, 
  Layout, 
  Check, 
  ChevronRight,
  RefreshCw,
  Layers,
  Info
} from 'lucide-react';
import { PLATFORMS, PlatformSize } from '@/lib/platforms';
import { WallpaperCanvas } from '@/components/WallpaperCanvas';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { generateColorPalette } from '@/ai/flows/generate-color-palette';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';

const ICON_MAP: Record<string, any> = {
  Instagram,
  Twitter,
  Linkedin,
  Monitor,
  Smartphone,
};

export default function PublicationSizeMaker() {
  const { toast } = useToast();
  const [selectedPlatform, setSelectedPlatform] = useState(PLATFORMS[0]);
  const [selectedSize, setSelectedSize] = useState<PlatformSize>(PLATFORMS[0].sizes[0]);
  const [colors, setColors] = useState<string[]>(['#4B0082', '#8F00FF', '#E6E6FA']);
  const [style, setStyle] = useState<'solid' | 'linear-gradient' | 'radial-gradient' | 'mesh-gradient' | 'dots' | 'stripes'>('linear-gradient');
  const [aiPrompt, setAiPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [exportRequested, setExportRequested] = useState(false);

  const handlePlatformChange = (platformId: string) => {
    const platform = PLATFORMS.find(p => p.id === platformId);
    if (platform) {
      setSelectedPlatform(platform);
      setSelectedSize(platform.sizes[0]);
    }
  };

  const handleAiGeneration = async () => {
    if (!aiPrompt.trim()) {
      toast({
        title: "Prompt required",
        description: "Please enter a vibe or theme for your palette.",
        variant: "destructive"
      });
      return;
    }

    setIsGenerating(true);
    try {
      const result = await generateColorPalette({ prompt: aiPrompt });
      if (result.colors && result.colors.length > 0) {
        setColors(result.colors);
        toast({
          title: "Palette Generated!",
          description: "Your AI-crafted colors are ready."
        });
      }
    } catch (error) {
      toast({
        title: "Generation failed",
        description: "Could not generate colors at this time.",
        variant: "destructive"
      });
    } finally {
      setIsGenerating(false);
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
    setColors([...colors].sort(() => Math.random() - 0.5));
  };

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground font-body">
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

          {/* Step 2: Colors & AI */}
          <Card className="border-none shadow-xl shadow-primary/5 overflow-hidden">
             <div className="bg-primary/5 px-6 py-4 border-b flex items-center justify-between">
              <h2 className="font-bold flex items-center gap-2 text-primary">
                <Palette className="w-4 h-4" /> 2. Color Palette
              </h2>
              <Button variant="ghost" size="icon" onClick={shuffleColors} className="h-8 w-8 text-primary">
                <RefreshCw className="w-4 h-4" />
              </Button>
            </div>
            <CardContent className="pt-6 space-y-6">
              <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
                {colors.map((color, idx) => (
                  <div key={idx} className="flex-shrink-0 group relative">
                    <div 
                      className="w-12 h-12 rounded-full border-2 border-white shadow-md cursor-pointer hover:scale-110 transition-transform" 
                      style={{ backgroundColor: color }}
                    />
                    <div className="absolute top-14 left-1/2 -translate-x-1/2 bg-white px-2 py-0.5 rounded text-[10px] font-mono shadow-sm opacity-0 group-hover:opacity-100 transition-opacity">
                      {color}
                    </div>
                  </div>
                ))}
              </div>

              <div className="space-y-3">
                <div className="relative">
                  <Input 
                    placeholder="Enter a vibe (e.g. Cyberpunk sunset)" 
                    value={aiPrompt}
                    onChange={(e) => setAiPrompt(e.target.value)}
                    className="pr-10 bg-white border-primary/20 h-12"
                  />
                  <Sparkles className="absolute right-3 top-3.5 w-5 h-5 text-primary/30" />
                </div>
                <Button 
                  onClick={handleAiGeneration} 
                  disabled={isGenerating} 
                  className="w-full h-11 bg-accent hover:bg-accent/90 shadow-lg shadow-accent/20 gap-2"
                >
                  {isGenerating ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
                  Generate with AI
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Step 3: Style */}
          <Card className="border-none shadow-xl shadow-primary/5 overflow-hidden">
            <div className="bg-primary/5 px-6 py-4 border-b">
              <h2 className="font-bold flex items-center gap-2 text-primary">
                <Sparkles className="w-4 h-4" /> 3. Artistic Style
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
          &copy; {new Date().getFullYear()} SizeMaker Studio. Powered by Generative AI & Creative Flow.
        </p>
      </footer>
    </div>
  );
}