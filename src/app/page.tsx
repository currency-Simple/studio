
"use client";

import React, { useState } from 'react';
import { 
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
  Download, 
  Palette, 
  Layout, 
  RefreshCw,
  Plus,
  Trash2,
  Settings,
  Maximize2,
  Paintbrush,
  Grid3X3,
} from 'lucide-react';
import { PLATFORMS, PlatformSize } from '@/lib/platforms';
import { WallpaperCanvas } from '@/components/WallpaperCanvas';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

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
  Twitch: Video,
  Youtube: Video,
};

const COLOR_LIBRARY = [
  '#F4F4F4', '#0C2B4E', '#1A3D64', '#1D546C', '#FFF8D4', '#A3B087', '#313647', '#435663', '#D6F4ED',
  '#87BAC3', '#53629E', '#473472', '#C9B59C', '#D9CFC7', '#EFE9E3', '#F9F8F6', '#703B3B', '#A18D6D', '#E1D0B3', '#9BB4C0',
  '#B77466', '#FFE1AF', '#E2B59A', '#957C62', '#CD2C58', '#E06B80', '#FFC69D', '#FFE6D4', '#ECF4E8', '#CBF3BB', '#ABE7B2', '#93BFC7', '#84994F', '#FFE797', '#FCB53B', '#A72703', '#E52020', '#FBA518',
  '#F9CB43', '#A89C29', '#FF714B', '#C71E64', '#F2F2F2', '#FF0066', '#4D2D8C', '#6A0066', '#934790', '#E8D4B7', '#E62727', '#F3F2EC', '#DCDCDC', '#1E93AB', '#4E56C0', '#9B5DE0', '#D78FEE', '#FDCFFA', '#FCF9EA', '#BADFDB', '#FFA4A4', '#FFBDBD', '#7B542F', '#B6771D', '#FF9D00', '#FFCF71', '#F7A8C4', '#F37199', '#E53888', '#AC1754', '#FFDFEF', '#EABDE6', '#D69ADE', '#AA60C8', '#F6CE71', '#CC561E', '#FF6500', '#C40C0C', '#F0F0DB', '#E1D9BC', '#ACBAC4', '#30364F', '#AEB877', '#D8E983', '#FFFBB1', '#A5C89E', '#9BC264', '#FFFDCE', '#F7DB91', '#F075AE', '#222222', '#FA8112', '#F5E7C6', '#FAF3E1', '#492828', '#656D3F', '#84934A', '#ECECEC', '#E4FF30', '#008BFF', '#5B23FF', '#362F4F', '#EDEDCE', '#629FAD', '#296374', '#0C2C55', '#111F35', '#8A244B', '#D02752', '#F63049', '#F375C2', '#B153D7', '#4D2FB2', '#0E21A0', '#5DD3B6', '#6E5034', '#CDB885', '#EFE1B5', '#FE7F2D', '#233D4D', '#215E61', '#F5FBE6', '#FAEB92', '#FF5FCF', '#9929EA', '#000000', '#FFDAB3', '#C8AAAA', '#9F8383', '#574964', '#FBEF76', '#FEC288', '#FD8A6B', '#FA5C5C', '#FFAAB8', '#FFD8DF', '#F0FFDF', '#A8DF8E', '#FA891A', '#F1E6C9', '#ABDADC', '#6E026F', '#F0F8A4', '#DAD887', '#75B06F', '#36656B', '#FF7DB0', '#FF0087', '#B0FFFA', '#00F7FF', '#EEEEEE', '#D8C9A7', '#DE802B', '#5C6F2B', '#F5F2F2', '#FEB05D', '#5A7ACD', '#BDE8F5', '#4988C4', '#1C4D8D', '#0F2854', '#001F3D', '#B8DB80', '#547792', '#94B4C1', '#5A7863', '#EBF4DD', '#F6F3C2', '#FCF9EA', '#FFA240', '#FFD41D', '#000080', '#FF0000', '#16476A', '#132440', '#FDB5CE', '#4300FF', '#00FFDE', '#FF2DD1', '#FDFFB8', '#63C8FF', '#4DFFBE'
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

type ActiveTab = 'platforms' | 'palette' | 'library' | 'styles' | 'settings' | null;

export default function PublicationSizeMaker() {
  const [selectedPlatform, setSelectedPlatform] = useState(PLATFORMS[0]);
  const [selectedSize, setSelectedSize] = useState<PlatformSize>(PLATFORMS[0].sizes[0]);
  const [colors, setColors] = useState<string[]>(['#0C2B4E', '#1A3D64', '#FFF8D4']);
  const [style, setStyle] = useState<RenderStyle>('linear-gradient');
  const [exportRequested, setExportRequested] = useState(false);
  const [activeTab, setActiveTab] = useState<ActiveTab>(null);

  const handlePlatformChange = (platformId: string) => {
    const platform = PLATFORMS.find(p => p.id === platformId);
    if (platform) {
      setSelectedPlatform(platform);
      setSelectedSize(platform.sizes[0]);
    }
  };

  const onExportReady = (dataUrl: string) => {
    setExportRequested(false);
    const link = document.createElement('a');
    link.download = `wallpaper-${selectedSize.id}.png`;
    link.href = dataUrl;
    link.click();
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

  const handleTabToggle = (tab: ActiveTab) => {
    setActiveTab(activeTab === tab ? null : tab);
  };

  const openLibraryForSelection = () => {
    setActiveTab('library');
  };

  return (
    <div className="fixed inset-0 flex flex-col bg-slate-950 overflow-hidden text-slate-900">
      
      {/* Main Preview Area */}
      <div className="flex-1 relative flex items-center justify-center p-4 md:p-12 z-0">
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

        {/* HUD Overlay - Brand */}
        <div className="absolute top-6 left-6 flex items-center gap-3 bg-white/10 backdrop-blur-md px-4 py-2 rounded-2xl border border-white/10 pointer-events-none">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-primary-foreground shadow-lg">
            <Layout className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-sm font-bold text-white tracking-tight">SizeMaker</h1>
            <p className="text-[10px] text-white/50 font-medium uppercase tracking-widest leading-none">Studio</p>
          </div>
        </div>

        {/* HUD Overlay - Export */}
        <div className="absolute top-6 right-6">
          <Button 
            onClick={() => setExportRequested(true)} 
            className="rounded-full h-12 px-6 shadow-2xl bg-white hover:bg-slate-100 text-slate-900 border-none font-bold gap-2"
          >
            <Download className="w-5 h-5" />
            <span className="hidden sm:inline">Export PNG</span>
          </Button>
        </div>

        {/* Dimensions HUD */}
        <div className="absolute bottom-32 left-1/2 -translate-x-1/2 flex items-center gap-4 bg-black/40 backdrop-blur-xl px-4 py-1.5 rounded-full border border-white/10 text-white/70 text-[10px] font-medium tracking-wide">
          <span className="flex items-center gap-1.5">
            <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
            {selectedSize.width} × {selectedSize.height}
          </span>
          <div className="w-px h-3 bg-white/10" />
          <span>{selectedSize.name}</span>
        </div>
      </div>

      {/* Bottom Horizontal Studio Dock */}
      <div className="fixed bottom-0 left-0 right-0 z-50 flex flex-col items-center">
        
        {/* Horizontal Shelf - Expands Upwards */}
        <div className={cn(
          "w-full bg-white/95 backdrop-blur-2xl border-t border-slate-200 transition-all duration-300 ease-in-out overflow-hidden flex flex-col",
          activeTab ? "h-24 opacity-100" : "h-0 opacity-0"
        )}>
          <div className="flex-1 overflow-x-auto">
            <div className="h-full flex items-center px-6 gap-4 min-w-max">
              
              {activeTab === 'platforms' && (
                <div className="flex items-center gap-3">
                  {PLATFORMS.map((p) => {
                    const Icon = ICON_MAP[p.icon] || Info;
                    return (
                      <div key={p.id} className="flex flex-col items-center gap-1">
                        <button
                          onClick={() => handlePlatformChange(p.id)}
                          className={cn(
                            "w-12 h-12 rounded-xl flex items-center justify-center transition-all border",
                            selectedPlatform.id === p.id 
                              ? "bg-primary text-white border-primary shadow-lg scale-110" 
                              : "bg-slate-50 text-slate-400 border-slate-100 hover:bg-slate-100"
                          )}
                        >
                          <Icon className="w-5 h-5" />
                        </button>
                        <span className="text-[8px] font-bold text-slate-400 uppercase tracking-tighter">{p.name}</span>
                      </div>
                    );
                  })}
                  <div className="w-px h-10 bg-slate-100 mx-2" />
                  <div className="flex items-center gap-2">
                    {selectedPlatform.sizes.map(s => (
                      <button
                        key={s.id}
                        onClick={() => setSelectedSize(s)}
                        className={cn(
                          "px-3 py-1.5 rounded-full text-[10px] font-bold transition-all border whitespace-nowrap",
                          selectedSize.id === s.id
                            ? "bg-slate-900 text-white border-slate-900"
                            : "bg-white text-slate-500 border-slate-200 hover:border-primary"
                        )}
                      >
                        {s.name}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'palette' && (
                <div className="flex items-center gap-3">
                   {colors.map((c, i) => (
                    <div key={i} className="relative group">
                      <div 
                        className="w-10 h-10 rounded-full border-2 border-white shadow-md cursor-pointer hover:scale-110 transition-transform"
                        style={{ backgroundColor: c }}
                        title={c}
                      />
                      <button 
                        onClick={() => removeColor(i)}
                        className="absolute -top-1 -right-1 w-4 h-4 bg-destructive text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <Trash2 className="w-2.5 h-2.5" />
                      </button>
                    </div>
                  ))}
                  <button 
                    onClick={openLibraryForSelection}
                    className="w-10 h-10 rounded-full border-2 border-dashed border-slate-200 flex items-center justify-center text-slate-400 hover:border-primary hover:text-primary transition-all bg-slate-50 group"
                    title="Add color from library"
                  >
                    <Plus className="w-4 h-4 group-hover:scale-125 transition-transform" />
                  </button>
                  <div className="w-px h-10 bg-slate-100 mx-2" />
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    onClick={() => setColors([...colors].sort(() => Math.random() - 0.5))} 
                    className="text-[10px] font-bold text-primary gap-1.5"
                  >
                    <RefreshCw className="w-3 h-3" /> SHUFFLE
                  </Button>
                </div>
              )}

              {activeTab === 'library' && (
                <div className="flex items-center gap-2">
                  <div className="px-2 py-1 bg-slate-100 rounded-md text-[8px] font-black text-slate-400 uppercase tracking-widest mr-2">
                    Select to Add
                  </div>
                  {COLOR_LIBRARY.map((c, i) => (
                    <button
                      key={i}
                      onClick={() => addColor(c)}
                      className="w-8 h-8 rounded-lg border border-white shadow-sm hover:scale-125 transition-transform active:scale-95"
                      style={{ backgroundColor: c }}
                    />
                  ))}
                </div>
              )}

              {activeTab === 'styles' && (
                <div className="flex items-center gap-2">
                  {[
                    'solid', 'linear-gradient', 'radial-gradient', 'conic-gradient', 
                    'mesh-gradient', 'dots', 'stripes', 'grid', 'checkers', 
                    'waves', 'bokeh', 'noise', 'triangles', 'shapes', 'emojis', 'drawings'
                  ].map((s) => (
                    <button
                      key={s}
                      onClick={() => setStyle(s as RenderStyle)}
                      className={cn(
                        "px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all border whitespace-nowrap",
                        style === s 
                          ? "bg-primary text-white border-primary shadow-lg scale-105" 
                          : "bg-slate-50 text-slate-500 border-slate-100 hover:border-primary/20"
                      )}
                    >
                      {s.replace('-', ' ')}
                    </button>
                  ))}
                </div>
              )}

              {activeTab === 'settings' && (
                <div className="flex items-center gap-8 text-[10px] font-bold text-slate-400">
                  <div className="flex flex-col">
                    <span className="uppercase tracking-widest opacity-50">Render Engine</span>
                    <span className="text-green-500 font-black">v3.0.0 CURATED</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="uppercase tracking-widest opacity-50">Active Layers</span>
                    <span className="text-slate-900 font-black">{colors.length} LAYERS</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="uppercase tracking-widest opacity-50">Color Scope</span>
                    <span className="text-slate-900 font-black">PRIVATE LIBRARY</span>
                  </div>
                </div>
              )}

            </div>
          </div>
        </div>

        {/* The Dock Bar */}
        <div className="w-full bg-white border-t border-slate-200 px-6 py-2 flex items-center justify-between shadow-[0_-10px_40px_-15px_rgba(0,0,0,0.1)]">
          
          {/* Handle Line Trigger */}
          <div 
            className="absolute -top-3 left-1/2 -translate-x-1/2 w-16 h-1 bg-slate-200 rounded-full cursor-pointer hover:bg-primary/40 transition-colors"
            onClick={() => setActiveTab(activeTab ? null : 'platforms')}
          />

          <div className="flex items-center gap-1">
            <button 
              onClick={() => handleTabToggle('platforms')}
              className={cn(
                "w-10 h-10 rounded-full flex items-center justify-center transition-all",
                activeTab === 'platforms' ? "bg-slate-900 text-white" : "text-slate-400 hover:bg-slate-50"
              )}
            >
              <Maximize2 className="w-5 h-5" />
            </button>
            <button 
              onClick={() => handleTabToggle('palette')}
              className={cn(
                "w-10 h-10 rounded-full flex items-center justify-center transition-all",
                activeTab === 'palette' ? "bg-slate-900 text-white" : "text-slate-400 hover:bg-slate-50"
              )}
            >
              <Palette className="w-5 h-5" />
            </button>
            <button 
              onClick={() => handleTabToggle('library')}
              className={cn(
                "w-10 h-10 rounded-full flex items-center justify-center transition-all",
                activeTab === 'library' ? "bg-slate-900 text-white" : "text-slate-400 hover:bg-slate-50"
              )}
            >
              <Grid3X3 className="w-5 h-5" />
            </button>
            <button 
              onClick={() => handleTabToggle('styles')}
              className={cn(
                "w-10 h-10 rounded-full flex items-center justify-center transition-all",
                activeTab === 'styles' ? "bg-slate-900 text-white" : "text-slate-400 hover:bg-slate-50"
              )}
            >
              <Paintbrush className="w-5 h-5" />
            </button>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden sm:flex flex-col text-right">
              <span className="text-[10px] font-bold text-slate-900 leading-none">SIZEMAKER PRO</span>
              <span className="text-[8px] font-medium text-slate-400 uppercase tracking-widest">Workspace</span>
            </div>
            <button 
              onClick={() => handleTabToggle('settings')}
              className={cn(
                "w-10 h-10 rounded-full flex items-center justify-center transition-all",
                activeTab === 'settings' ? "bg-slate-900 text-white" : "text-slate-400 hover:bg-slate-50"
              )}
            >
              <Settings className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

    </div>
  );
}
