"use client";

import React, { useState, useEffect } from 'react';
import { 
  Download, 
  Palette, 
  Layout, 
  RefreshCw,
  Plus,
  Trash2,
  Settings,
  Paintbrush,
  Grid3X3,
  Ruler,
  Maximize,
  Smartphone,
  Moon,
  Sun,
  Shield,
  Mail,
  Info as InfoIcon
} from 'lucide-react';
import { PLATFORMS, STANDARD_RATIOS, PlatformSize } from '@/lib/platforms';
import { WallpaperCanvas } from '@/components/WallpaperCanvas';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Separator } from "@/components/ui/separator";
import { toast } from "@/hooks/use-toast";

// Official Brand Logos as SVGs
const BrandLogo = ({ id, className }: { id: string; className?: string }) => {
  switch (id) {
    case 'facebook':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="currentColor">
          <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.469h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
        </svg>
      );
    case 'whatsapp':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="currentColor">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.414 0 .018 5.394 0 12.03a11.81 11.81 0 001.592 5.96L0 24l6.117-1.605a11.803 11.803 0 005.925 1.586h.005c6.634 0 12.032-5.396 12.035-12.032a11.8 11.8 0 00-3.417-8.514z"/>
        </svg>
      );
    case 'instagram':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="currentColor">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
        </svg>
      );
    case 'tiktok':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="currentColor">
          <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.17-2.86-.6-4.12-1.31a8.31 8.31 0 01-1.87-1.42v7.35a8.13 8.13 0 01-1.12 4.11A8.132 8.132 0 012.34 16c-.34-4.83 3.73-9.14 8.56-9.14.33 0 .66.02.99.06V11a4.07 4.07 0 00-3.04.57 4.13 4.13 0 00-1.83 3.44c0 2.28 1.85 4.13 4.13 4.13a4.12 4.12 0 004.13-4.13V.02z"/>
        </svg>
      );
    case 'snapchat':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="currentColor">
          <path d="M12.1 22.1c-.2 0-.3 0-.5-.1-.2-.1-.4-.1-.6-.2-.2-.1-.4-.2-.5-.4-.1-.1-.3-.2-.4-.4l-.2-.3c-.1-.1-.1-.3-.1-.4v-.3c0-.1 0-.2.1-.4 0-.1.1-.2.2-.3.1-.1.2-.2.3-.3s.2-.1.3-.1c.1 0 .3-.1.4-.1.1-.1.2-.1.3-.2.1-.1.2-.2.3-.3s.1-.2.1-.3v-1.1c0-.4-.1-.7-.3-.9-.2-.3-.5-.4-.9-.4-.3 0-.5.1-.7.2l-.2.2c-.1.1-.2.2-.4.3-.2.1-.4.1-.6.1-.2 0-.5-.1-.7-.3-.2-.2-.3-.4-.4-.7-.1-.2-.1-.5-.1-.8s.1-.5.2-.8c.1-.2.3-.3.6-.4.3-.1.5-.1.8-.1.4 0 .7-.1.9-.3.2-.2.3-.5.3-.9V9.5c0-1.1.2-2.1.6-3.1.4-1 1-1.8 1.8-2.5C9.9 2.9 10.9 2.2 12 2s2.1.1 3.1.6c1 .5 1.7 1.2 2.2 2.1.5.9.8 1.9.8 3v1.8c0 .4.1.7.3.9.2.2.5.3.9.3.3 0 .5.1.8.1.3.1.5.2.6.4.2.2.3.5.3.8s-.1.6-.2.8c-.1.2-.3.3-.6.4-.3.1-.5.1-.8.1-.2 0-.4 0-.6-.1-.2-.1-.4-.2-.5-.3l-.3-.2c-.2-.1-.4-.2-.7-.2-.4 0-.7.1-.9.4-.2.3-.3.6-.3.9v1.1c0 .2 0 .3.1.3.1.1.2.2.3.3.1.1.2.1.3.2.1.1.3.1.4.1.1 0 .2 0 .3.1s.2.2.3.3c.1.1.2.2.2.3 0 .1.1.2.1.4v.3c0 .1 0 .3-.1.4-.1.2-.2.3-.3.4-.1.1-.3.2-.5.4-.2.1-.4.1-.6.2-.2.1-.3.1-.5.1zM12 0c-1.1 0-2.2.2-3.2.7-1 .5-1.9 1.1-2.7 2-.8.8-1.4 1.8-1.9 2.8-.4 1-.7 2.2-.7 3.3v4.2c-.4.1-.8.2-1.1.4-.3.2-.6.5-.8.8-.2.3-.3.7-.3 1.1s.1.8.3 1.1c.2.3.5.5.8.7.3.2.7.3 1.1.4-.1.4-.2.9-.2 1.3 0 .5.1.9.3 1.3.2.4.5.7.8.9.4.2.8.3 1.3.3.1.2.2.5.4.7.2.2.5.4.8.5.3.1.7.2 1.1.2s.8-.1 1.1-.2c.3-.1.6-.3.8-.5.2-.2.3-.5.4-.7.4-.1.8-.2 1.2-.3s.8-.2 1.1-.4c.3-.2.6-.5.8-.8.2-.3.3-.7.3-1.1s-.1-.8-.3-1.1c-.2-.3-.5-.5-.8-.7-.3-.2-.7-.3-1.1-.4v-5.4c0-1.1-.2-2.3-.7-3.3-.4-1-1.1-2-1.9-2.8-.8-.8-1.7-1.5-2.7-2-.9-.5-2-.7-3.2-.7z" />
        </svg>
      );
    case 'threads':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="currentColor">
          <path d="M16.1 11.8c-.4-.1-.8-.2-1.3-.2-.6 0-1.2.1-1.7.3s-.9.5-1.3.9c-.3.4-.6.8-.7 1.3s-.2 1-.2 1.6c0 .6.1 1.1.2 1.6s.4.9.7 1.3.7.7 1.2.9 1.1.3 1.7.3c.7 0 1.4-.2 2.1-.6s1.2-1 1.6-1.8c.4-.8.6-1.7.6-2.8 0-1.1-.2-2.1-.6-3s-.9-1.6-1.5-2.3-1.4-1.2-2.3-1.5-1.9-.5-3-.5c-1.1 0-2.2.2-3.1.5s-1.8.9-2.5 1.6-1.3 1.6-1.7 2.6-.6 2.1-.6 3.4c0 1.3.2 2.4.6 3.4s1 1.9 1.8 2.6 1.7 1.2 2.8 1.5 2.3.5 3.5.5c.8 0 1.6-.1 2.3-.2s1.4-.3 2-.6v2.3c-.6.2-1.3.4-2 .5s-1.5.2-2.3.2c-1.5 0-2.9-.2-4.2-.7s-2.5-1.2-3.4-2.1c-1-.9-1.7-2.1-2.2-3.4-.5-1.3-.8-2.8-.8-4.5 0-1.7.3-3.2.8-4.5.5-1.3 1.3-2.5 2.2-3.4.9-.9 2.1-1.6 3.4-2.1 1.3-.5 2.8-.8 4.4-.8 1.4 0 2.7.2 3.9.7s2.2 1.1 3 2 1.4 1.8 1.9 2.9c.4 1.1.7 2.3.7 3.5 0 1.5-.3 2.8-.9 4-.6 1.2-1.4 2.1-2.5 2.8s-2.3 1-3.6 1c-.9 0-1.7-.2-2.4-.6s-1.2-1-1.6-1.7-.6-1.5-.6-2.5c0-1 .2-1.9.6-2.6s1-1.3 1.7-1.7c.7-.4 1.6-.6 2.6-.6.6 0 1.1.1 1.6.2.5.1.9.3 1.3.5v-1.7h.2c0 .4.1.8.1 1.3z" />
        </svg>
      );
    case 'twitter':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="currentColor">
          <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932 6.064-6.932zm-1.292 19.49h2.039L6.486 3.24H4.298l13.311 17.403z"/>
        </svg>
      );
    case 'pinterest':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="currentColor">
          <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.162-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.965 1.406-5.965s-.359-.718-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738.098.119.112.224.083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.261 7.929-7.261 4.162 0 7.398 2.967 7.398 6.93 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.631-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12.017 24c6.622 0 12-5.378 12-12s-5.378-12-12-12z"/>
        </svg>
      );
    case 'reddit':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="currentColor">
          <path d="M12 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0zm5.01 4.744c.688 0 1.25.561 1.25 1.249a1.25 1.25 0 0 1-2.498.056l-2.597-.547-.8 3.747c1.824.07 3.48.632 4.674 1.488.308-.309.73-.491 1.207-.491.968 0 1.754.786 1.754 1.754 0 .716-.435 1.333-1.056 1.597.04.21.06.427.06.643 0 2.734-3.11 4.958-6.958 4.958-3.844 0-6.958-2.224-6.958-4.958 0-.213.021-.426.06-.63a1.748 1.748 0 0 1-1.054-1.592c0-.968.786-1.754 1.754-1.754.463 0 .883.181 1.192.484 1.201-.855 2.846-1.415 4.673-1.489l.865-4.113 2.937.544c.01-.639.53-1.15 1.168-1.15zM8.523 12.176c-.669 0-1.212.543-1.212 1.212 0 .67.543 1.212 1.212 1.212.67 0 1.212-.543 1.212-1.212 0-.669-.544-1.212-1.212-1.212zm6.958 0c-.669 0-1.212.543-1.212 1.212 0 .67.543 1.212 1.212 1.212s1.212-.543 1.212-1.212c0-.669-.543-1.212-1.212-1.212zm-3.479 2.508c-.285 0-.535.164-.66.414-.3.595-1.24.595-1.54 0a.727.727 0 0 0-.66-.414.727.727 0 0 0-.66.414c-.4.812.42 1.816 1.46 1.816s1.86-1.004 1.46-1.816a.727.727 0 0 0-.66-.414z"/>
        </svg>
      );
    case 'linkedin':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="currentColor">
          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
        </svg>
      );
    case 'telegram':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="currentColor">
          <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0zM17.8 7.64l-2 10.3c-.15.7-.58.85-1.15.53l-3.2-2.3-1.5 1.5c-.17.17-.32.32-.65.32l.22-3.1 5.7-5.1c.25-.22-.05-.34-.38-.13l-7 4.4-3.1-1c-.67-.2-1.33-.2-.67-.8l12-4.6c.55-.2 1.05.15.83.9z"/>
        </svg>
      );
    case 'discord':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="currentColor">
          <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037 19.736 19.736 0 0 0-4.885 1.515.069.069 0 0 0-.032.027C.533 9.048-.32 13.572.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 1-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 1 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.419-2.157 2.419zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.419-2.157 2.419z"/>
        </svg>
      );
    case 'twitch':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="currentColor">
          <path d="M11.571 4.714h1.715v5.143H11.57zm4.715 0H18v5.143h-1.714zM6 0L1.714 4.286v15.428h5.143V24l4.286-4.286h3.428L22.286 12V0zm14.571 11.143l-3.428 3.428h-3.429l-3 3v-3H6.857V1.714h13.714z"/>
        </svg>
      );
    case 'youtube':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="currentColor">
          <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
        </svg>
      );
    default:
      return null;
  }
};

const COLOR_LIBRARY = [
  '#F4F4F4', '#0C2B4E', '#1A3D64', '#1D546C', '#FFF8D4', '#A3B087', '#313647', '#435663', '#D6F4ED',
  '#87BAC3', '#53629E', '#473472', '#C9B59C', '#D9CFC7', '#EFE9E3', '#F9F8F6', '#703B3B', '#A18D6D', '#E1D0B3', '#9BB4C0',
  '#B77466', '#FFE1AF', '#E2B59A', '#957C62', '#CD2C58', '#E06B80', '#FFC69D', '#FFE6D4', '#ECF4E8', '#CBF3BB', '#ABE7B2', '#93BFC7', '#84994F', '#FFE797', '#FCB53B', '#A72703', '#E52020', '#FBA518',
  '#F9CB43', '#A89C29', '#FF714B', '#C71E64', '#F2F2F2', '#FF0066', '#4D2D8C', '#6A0066', '#934790', '#E8D4B7', '#E62727', '#F3F2EC', '#DCDCDC', '#1E93AB', '#4E56C0', '#9B5DE0', '#D78FEE', '#FDCFFA', '#FCF9EA', '#BADFDB', '#FFA4A4', '#FFBDBD', '#7B542F', '#B6771D', '#FF9D00', '#FFCF71', '#F7A8C4', '#F37199', '#E53888', '#AC1754', '#FFDFEF', '#EABDE6', '#D69ADE', '#AA60C8', '#F6CE71', '#CC561E', '#FF6500', '#C40C0C', '#F0F0DB', '#E1D9BC', '#ACBAC4', '#30364F', '#AEB877', '#D8E983', '#FFFBB1', '#A5C89E', '#9BC264', '#FFFDCE', '#F7DB91', '#F075AE', '#222222', '#FA8112', '#F5E7C6', '#FAF3E1', '#492828', '#656D3F', '#84934A', '#ECECEC', '#E4FF30', '#008BFF', '#5B23FF', '#362F4F', '#EDEDCE', '#629FAD', '#296374', '#0C2C55', '#111F35', '#8A244B', '#D02752', '#F63049', '#F375C2', '#B153D7', '#4D2FB2', '#0E21A0', '#5DD3B6', '#6E5034', '#CDB885', '#EFE1B5', '#FE7F2D', '#233D4D', '#215E61', '#F5FBE6', '#FAEB92', '#FF5FCF', '#9929EA', '#000000', '#FFDAB3', '#C8AAAA', '#9F8383', '#574964', '#FBEF76', '#FEC288', '#FD8A6B', '#FA5C5C', '#FFAAB8', '#FFD8DF', '#F0FFDF', '#A8DF8E', '#FA891A', '#F1E6C9', '#ABDADC', '#6E026F', '#F0F8A4', '#DAD887', '#75B06F', '#36656B', '#FF7DB0', '#FF0087', '#B0FFFA', '#00F7FF', '#EEEEEE', '#D8C9A7', '#DE802B', '#5C6F2B', '#F5F2F2', '#FEB05D', '#5A7ACD', '#BDE8F5', '#4988C4', '#1C4D8D', '#0F2854', '#001F3D', '#B8DB80', '#547792', '#94B4C1', '#5A7863', '#EBF4DD', '#F6F3C2', '#FCF9EA', '#FFA240', '#FFD41D', '#000080', '#FF0000', '#16476A', '#132440', '#FDB5CE', '#4300FF', '#00FFDE', '#FF2DD1', '#FDFFB8', '#63C8FF', '#4DFFBE',
  '#6CA651', '#BBCB2E', '#6B7445', '#839705', '#982598', '#262626', '#9CCFFF', '#FF5B5B', '#005F02', '#427A43', '#280905', '#740A03', '#C3110C', '#576A8F', '#B7BDF7', '#799EFF', '#FFE100', '#FF9B00', '#FFC900', '#EBE389', '#5E936C', '#93DA97', '#77BEF0', '#FFCB61', '#F6F6F6', '#A2D5C6', '#CFFFE2', '#FFF6E9', '#BBE2EC', '#0D9276', '#FEF9D9', '#8EACCD', '#D2E0FB', '#DEE5D4', '#FFEB00', '#261FB3', '#161179'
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
  | 'waves';

type ActiveTab = 'platforms' | 'ratios' | 'custom' | 'palette' | 'library' | 'styles' | null;

export default function PublicationSizeMaker() {
  const [selectedPlatform, setSelectedPlatform] = useState(PLATFORMS[0]);
  const [selectedSize, setSelectedSize] = useState<PlatformSize>(PLATFORMS[0].sizes[0]);
  const [colors, setColors] = useState<string[]>(['#0C2B4E', '#1A3D64', '#FFF8D4']);
  const [style, setStyle] = useState<RenderStyle>('linear-gradient');
  const [exportRequested, setExportRequested] = useState(false);
  const [activeTab, setActiveTab] = useState<ActiveTab>(null);
  const [isDark, setIsDark] = useState(false);

  // Custom size state
  const [customWidth, setCustomWidth] = useState<string>('1080');
  const [customHeight, setCustomHeight] = useState<string>('1080');

  useEffect(() => {
    // Initial theme check
    const isDarkMode = document.documentElement.classList.contains('dark');
    setIsDark(isDarkMode);
  }, []);

  const toggleTheme = () => {
    const root = document.documentElement;
    if (root.classList.contains('dark')) {
      root.classList.remove('dark');
      setIsDark(false);
    } else {
      root.classList.add('dark');
      setIsDark(true);
    }
  };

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

  const handleCreateCustomSize = () => {
    const w = parseInt(customWidth);
    const h = parseInt(customHeight);
    if (isNaN(w) || isNaN(h) || w <= 0 || h <= 0) return;

    setSelectedSize({
      id: `custom-${w}x${h}`,
      name: 'Custom Size',
      width: w,
      height: h,
      aspectRatio: `${w}:${h}`
    });
  };

  const showInfoToast = (title: string) => {
    toast({
      title: title,
      description: "This feature is for demonstration purposes in this prototype.",
    });
  };

  return (
    <div className="fixed inset-0 flex flex-col bg-slate-950 overflow-hidden text-slate-900 transition-colors duration-500">
      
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
        <div className="absolute top-6 left-6 flex items-center gap-3 bg-white px-4 py-2 rounded-2xl shadow-2xl border-none pointer-events-none">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-primary-foreground shadow-lg">
            <Layout className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-sm font-bold text-slate-900 tracking-tight">SizeMaker</h1>
            <p className="text-[10px] text-slate-400 font-medium uppercase tracking-widest leading-none">Studio</p>
          </div>
        </div>

        {/* HUD Overlay - Controls (Top Right) */}
        <div className="absolute top-6 right-6 flex items-center gap-3">
          {/* Settings Popover */}
          <Popover>
            <PopoverTrigger asChild>
              <Button 
                variant="outline" 
                size="icon" 
                className="rounded-full h-12 w-12 bg-white hover:bg-slate-100 text-slate-900 border-none shadow-2xl"
              >
                <Settings className="w-5 h-5" />
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-64 p-4 mr-4 bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold">Studio Theme</span>
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    onClick={toggleTheme}
                    className="h-8 w-8 rounded-full"
                  >
                    {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
                  </Button>
                </div>
                <Separator />
                <div className="flex flex-col gap-2">
                  <Button 
                    variant="ghost" 
                    className="justify-start gap-3 h-10 font-medium text-slate-600 dark:text-slate-400"
                    onClick={() => showInfoToast("Privacy Policy")}
                  >
                    <Shield className="w-4 h-4" />
                    Privacy Policy
                  </Button>
                  <Button 
                    variant="ghost" 
                    className="justify-start gap-3 h-10 font-medium text-slate-600 dark:text-slate-400"
                    onClick={() => showInfoToast("Contact Us")}
                  >
                    <Mail className="w-4 h-4" />
                    Contact Us
                  </Button>
                  <Button 
                    variant="ghost" 
                    className="justify-start gap-3 h-10 font-medium text-slate-600 dark:text-slate-400"
                    onClick={() => showInfoToast("About the App")}
                  >
                    <InfoIcon className="w-4 h-4" />
                    About the App
                  </Button>
                </div>
              </div>
            </PopoverContent>
          </Popover>

          {/* Export Button */}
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
          "w-full bg-white/95 dark:bg-slate-900/95 backdrop-blur-2xl border-t border-slate-200 dark:border-slate-800 transition-all duration-300 ease-in-out overflow-hidden flex flex-col",
          activeTab ? "h-24 opacity-100" : "h-0 opacity-0"
        )}>
          <div className="flex-1 overflow-x-auto">
            <div className="h-full flex items-center px-6 gap-4 min-w-max">
              
              {activeTab === 'platforms' && (
                <div className="flex items-center gap-3">
                  {PLATFORMS.map((p) => {
                    return (
                      <div key={p.id} className="flex flex-col items-center gap-1">
                        <button
                          onClick={() => handlePlatformChange(p.id)}
                          className={cn(
                            "w-12 h-12 rounded-xl flex items-center justify-center transition-all border p-2.5",
                            selectedPlatform.id === p.id 
                              ? "bg-slate-900 text-white border-slate-900 dark:bg-white dark:text-slate-900 shadow-lg scale-110" 
                              : "bg-slate-50 text-slate-400 border-slate-100 dark:bg-slate-800 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700"
                          )}
                        >
                          <BrandLogo id={p.id} className="w-full h-full" />
                        </button>
                        <span className="text-[8px] font-bold text-slate-400 uppercase tracking-tighter">{p.name}</span>
                      </div>
                    );
                  })}
                  <div className="w-px h-10 bg-slate-100 dark:bg-slate-800 mx-2" />
                  <div className="flex items-center gap-2">
                    {selectedPlatform.sizes.map(s => (
                      <button
                        key={s.id}
                        onClick={() => setSelectedSize(s)}
                        className={cn(
                          "px-3 py-1.5 rounded-full text-[10px] font-bold transition-all border whitespace-nowrap",
                          selectedSize.id === s.id
                            ? "bg-slate-900 text-white border-slate-900 dark:bg-white dark:text-slate-900"
                            : "bg-white text-slate-500 border-slate-200 dark:bg-slate-800 dark:text-slate-400 dark:border-slate-700 hover:border-primary"
                        )}
                      >
                        {s.name}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'ratios' && (
                <div className="flex items-center gap-3">
                  <div className="px-2 py-1 bg-slate-100 dark:bg-slate-800 rounded-md text-[8px] font-black text-slate-400 uppercase tracking-widest mr-2">
                    Standard Aspect Ratios
                  </div>
                  {STANDARD_RATIOS.map((s) => (
                    <button
                      key={s.id}
                      onClick={() => setSelectedSize(s)}
                      className={cn(
                        "px-6 py-2 rounded-xl text-[12px] font-black transition-all border flex flex-col items-center justify-center min-w-[80px]",
                        selectedSize.id === s.id
                          ? "bg-slate-900 text-white border-slate-900 dark:bg-white dark:text-slate-900 shadow-lg scale-105"
                          : "bg-white text-slate-600 border-slate-200 dark:bg-slate-800 dark:text-slate-400 dark:border-slate-700 hover:border-primary"
                      )}
                    >
                      <span>{s.name}</span>
                      <span className="text-[8px] opacity-60 font-medium">{s.width}x{s.height}</span>
                    </button>
                  ))}
                </div>
              )}

              {activeTab === 'custom' && (
                <div className="flex items-center gap-4">
                  <div className="px-2 py-1 bg-slate-100 dark:bg-slate-800 rounded-md text-[8px] font-black text-slate-400 uppercase tracking-widest">
                    Custom Dimensions (PX)
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="flex flex-col gap-0.5">
                      <span className="text-[8px] font-bold text-slate-400 uppercase pl-1">Width</span>
                      <Input 
                        type="number" 
                        value={customWidth} 
                        onChange={(e) => setCustomWidth(e.target.value)}
                        className="h-8 w-24 text-xs font-bold dark:bg-slate-800"
                      />
                    </div>
                    <span className="text-slate-300 mt-4">×</span>
                    <div className="flex flex-col gap-0.5">
                      <span className="text-[8px] font-bold text-slate-400 uppercase pl-1">Height</span>
                      <Input 
                        type="number" 
                        value={customHeight} 
                        onChange={(e) => setCustomHeight(e.target.value)}
                        className="h-8 w-24 text-xs font-bold dark:bg-slate-800"
                      />
                    </div>
                  </div>
                  <Button 
                    onClick={handleCreateCustomSize}
                    className="h-10 px-6 rounded-xl font-bold bg-slate-900 text-white dark:bg-white dark:text-slate-900"
                  >
                    CREATE
                  </Button>
                </div>
              )}

              {activeTab === 'palette' && (
                <div className="flex items-center gap-3">
                   {colors.map((c, i) => (
                    <div key={i} className="relative group">
                      <div 
                        className="w-10 h-10 rounded-full border-2 border-white dark:border-slate-800 shadow-md cursor-pointer hover:scale-110 transition-transform"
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
                    className="w-10 h-10 rounded-full border-2 border-dashed border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-400 hover:border-primary hover:text-primary transition-all bg-slate-50 dark:bg-slate-800 group"
                    title="Add color from library"
                  >
                    <Plus className="w-4 h-4 group-hover:scale-125 transition-transform" />
                  </button>
                  <div className="w-px h-10 bg-slate-100 dark:bg-slate-800 mx-2" />
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    onClick={() => setColors([...colors].sort(() => Math.random() - 0.5))} 
                    className="text-[10px] font-bold text-slate-900 dark:text-slate-100 gap-1.5"
                  >
                    <RefreshCw className="w-3 h-3" /> SHUFFLE
                  </Button>
                </div>
              )}

              {activeTab === 'library' && (
                <div className="flex items-center gap-2">
                  <div className="px-2 py-1 bg-slate-100 dark:bg-slate-800 rounded-md text-[8px] font-black text-slate-400 uppercase tracking-widest mr-2">
                    Select to Add
                  </div>
                  {COLOR_LIBRARY.map((c, i) => (
                    <button
                      key={i}
                      onClick={() => addColor(c)}
                      className="w-8 h-8 rounded-lg border border-white dark:border-slate-800 shadow-sm hover:scale-125 transition-transform active:scale-95"
                      style={{ backgroundColor: c }}
                    />
                  ))}
                </div>
              )}

              {activeTab === 'styles' && (
                <div className="flex items-center gap-2">
                  {[
                    'solid', 'linear-gradient', 'radial-gradient', 'conic-gradient', 
                    'mesh-gradient', 'dots', 'stripes', 'grid', 'waves'
                  ].map((s) => (
                    <button
                      key={s}
                      onClick={() => setStyle(s as RenderStyle)}
                      className={cn(
                        "px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all border whitespace-nowrap",
                        style === s 
                          ? "bg-slate-900 text-white border-slate-900 dark:bg-white dark:text-slate-900 shadow-lg scale-105" 
                          : "bg-slate-50 text-slate-500 border-slate-100 dark:bg-slate-800 dark:text-slate-400 dark:border-slate-700 hover:border-primary/20"
                      )}
                    >
                      {s.replace('-', ' ')}
                    </button>
                  ))}
                </div>
              )}

            </div>
          </div>
        </div>

        {/* The Dock Bar */}
        <div className="w-full bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 px-6 py-2 flex items-center justify-between shadow-[0_-10px_40px_-15px_rgba(0,0,0,0.1)] transition-colors duration-300">
          
          {/* Handle Line Trigger */}
          <div 
            className="absolute -top-3 left-1/2 -translate-x-1/2 w-16 h-1 bg-slate-200 dark:bg-slate-700 rounded-full cursor-pointer hover:bg-primary/40 transition-colors"
            onClick={() => setActiveTab(activeTab ? null : 'platforms')}
          />

          <div className="flex items-center gap-1">
            <button 
              onClick={() => handleTabToggle('platforms')}
              className={cn(
                "w-10 h-10 rounded-full flex items-center justify-center transition-all",
                activeTab === 'platforms' ? "bg-slate-900 text-white dark:bg-white dark:text-slate-900" : "text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800"
              )}
              title="Social Platforms"
            >
              <Smartphone className="w-5 h-5" />
            </button>
            <button 
              onClick={() => handleTabToggle('ratios')}
              className={cn(
                "w-10 h-10 rounded-full flex items-center justify-center transition-all",
                activeTab === 'ratios' ? "bg-slate-900 text-white dark:bg-white dark:text-slate-900" : "text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800"
              )}
              title="Standard Aspect Ratios"
            >
              <Ruler className="w-5 h-5" />
            </button>
            <button 
              onClick={() => handleTabToggle('custom')}
              className={cn(
                "w-10 h-10 rounded-full flex items-center justify-center transition-all",
                activeTab === 'custom' ? "bg-slate-900 text-white dark:bg-white dark:text-slate-900" : "text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800"
              )}
              title="Custom Dimensions"
            >
              <Maximize className="w-5 h-5" />
            </button>
            <button 
              onClick={() => handleTabToggle('palette')}
              className={cn(
                "w-10 h-10 rounded-full flex items-center justify-center transition-all",
                activeTab === 'palette' ? "bg-slate-900 text-white dark:bg-white dark:text-slate-900" : "text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800"
              )}
              title="Active Palette"
            >
              <Palette className="w-5 h-5" />
            </button>
            <button 
              onClick={() => handleTabToggle('library')}
              className={cn(
                "w-10 h-10 rounded-full flex items-center justify-center transition-all",
                activeTab === 'library' ? "bg-slate-900 text-white dark:bg-white dark:text-slate-900" : "text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800"
              )}
              title="Color Library"
            >
              <Grid3X3 className="w-5 h-5" />
            </button>
            <button 
              onClick={() => handleTabToggle('styles')}
              className={cn(
                "w-10 h-10 rounded-full flex items-center justify-center transition-all",
                activeTab === 'styles' ? "bg-slate-900 text-white dark:bg-white dark:text-slate-900" : "text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800"
              )}
              title="Render Styles"
            >
              <Paintbrush className="w-5 h-5" />
            </button>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden sm:flex flex-col text-right">
              <span className="text-[10px] font-bold text-slate-900 dark:text-white leading-none uppercase">Studio v3</span>
              <span className="text-[8px] font-medium text-slate-400 uppercase tracking-widest">Workspace</span>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
}
