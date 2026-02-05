export type PlatformSize = {
  id: string;
  name: string;
  width: number;
  height: number;
  aspectRatio: string;
  isCircular?: boolean;
};

export type Platform = {
  id: string;
  name: string;
  icon: string;
  sizes: PlatformSize[];
};

export const STANDARD_RATIOS: PlatformSize[] = [
  { id: 'ratio-2-3', name: '2:3', width: 1000, height: 1500, aspectRatio: '2:3' },
  { id: 'ratio-3-5', name: '3:5', width: 900, height: 1500, aspectRatio: '3:5' },
  { id: 'ratio-4-5', name: '4:5', width: 1080, height: 1350, aspectRatio: '4:5' },
  { id: 'ratio-5-7', name: '5:7', width: 1000, height: 1400, aspectRatio: '5:7' },
  { id: 'ratio-1-1', name: '1:1', width: 1080, height: 1080, aspectRatio: '1:1' },
  { id: 'ratio-9-16', name: '9:16', width: 1080, height: 1920, aspectRatio: '9:16' },
  { id: 'ratio-3-4', name: '3:4', width: 1200, height: 1600, aspectRatio: '3:4' },
  { id: 'ratio-3-2', name: '3:2', width: 1500, height: 1000, aspectRatio: '3:2' },
];

export const PLATFORMS: Platform[] = [
  {
    id: 'facebook',
    name: 'Facebook',
    icon: 'Facebook',
    sizes: [
      { id: 'fb-profile', name: 'Profile Picture', width: 170, height: 170, aspectRatio: '1:1', isCircular: true },
      { id: 'fb-cover', name: 'Cover Photo', width: 820, height: 312, aspectRatio: '2.63:1' },
      { id: 'fb-post', name: 'Shared Image Post', width: 1200, height: 630, aspectRatio: '1.91:1' },
      { id: 'fb-story', name: 'Story', width: 1080, height: 1920, aspectRatio: '9:16' },
    ],
  },
  {
    id: 'whatsapp',
    name: 'WhatsApp',
    icon: 'MessageCircle',
    sizes: [
      { id: 'wa-profile', name: 'Profile Picture', width: 500, height: 500, aspectRatio: '1:1' },
      { id: 'wa-status', name: 'Status', width: 1080, height: 1920, aspectRatio: '9:16' },
    ],
  },
  {
    id: 'instagram',
    name: 'Instagram',
    icon: 'Instagram',
    sizes: [
      { id: 'ig-profile', name: 'Profile Picture', width: 320, height: 320, aspectRatio: '1:1' },
      { id: 'ig-square', name: 'Post (Square)', width: 1080, height: 1080, aspectRatio: '1:1' },
      { id: 'ig-portrait', name: 'Post (Portrait)', width: 1080, height: 1350, aspectRatio: '4:5' },
      { id: 'ig-story', name: 'Story/Reels', width: 1080, height: 1920, aspectRatio: '9:16' },
    ],
  },
  {
    id: 'tiktok',
    name: 'TikTok',
    icon: 'Video',
    sizes: [
      { id: 'tt-profile', name: 'Profile Picture', width: 200, height: 200, aspectRatio: '1:1' },
      { id: 'tt-video', name: 'Video/Thumbnail', width: 1080, height: 1920, aspectRatio: '9:16' },
    ],
  },
  {
    id: 'snapchat',
    name: 'Snapchat',
    icon: 'Ghost',
    sizes: [
      { id: 'snap-story', name: 'Snap/Story', width: 1080, height: 1920, aspectRatio: '9:16' },
    ],
  },
  {
    id: 'twitter',
    name: 'Twitter (X)',
    icon: 'Twitter',
    sizes: [
      { id: 'x-profile', name: 'Profile Picture', width: 400, height: 400, aspectRatio: '1:1' },
      { id: 'x-header', name: 'Header Photo', width: 1500, height: 500, aspectRatio: '3:1' },
      { id: 'x-post', name: 'In-Feed Image', width: 1600, height: 900, aspectRatio: '16:9' },
    ],
  },
  {
    id: 'pinterest',
    name: 'Pinterest',
    icon: 'Pin',
    sizes: [
      { id: 'pin-profile', name: 'Profile Picture', width: 165, height: 165, aspectRatio: '1:1', isCircular: true },
      { id: 'pin-ideal', name: 'Pin (Ideal)', width: 1000, height: 1500, aspectRatio: '2:3' },
    ],
  },
  {
    id: 'reddit',
    name: 'Reddit',
    icon: 'Info',
    sizes: [
      { id: 'red-profile', name: 'Profile Picture', width: 256, height: 256, aspectRatio: '1:1' },
      { id: 'red-banner', name: 'Banner', width: 1920, height: 384, aspectRatio: '5:1' },
    ],
  },
  {
    id: 'linkedin',
    name: 'LinkedIn',
    icon: 'Linkedin',
    sizes: [
      { id: 'li-profile', name: 'Profile Picture', width: 400, height: 400, aspectRatio: '1:1' },
      { id: 'li-cover', name: 'Personal Cover Image', width: 1584, height: 396, aspectRatio: '4:1' },
      { id: 'li-post', name: 'Shared Image Post', width: 1200, height: 627, aspectRatio: '1.91:1' },
    ],
  },
  {
    id: 'telegram',
    name: 'Telegram',
    icon: 'Send',
    sizes: [
      { id: 'tg-profile', name: 'Profile/Group Picture', width: 200, height: 200, aspectRatio: '1:1' },
    ],
  },
  {
    id: 'discord',
    name: 'Discord',
    icon: 'Gamepad2',
    sizes: [
      { id: 'dc-icon', name: 'Profile/Server Icon', width: 512, height: 512, aspectRatio: '1:1' },
      { id: 'dc-banner', name: 'Profile Banner', width: 960, height: 540, aspectRatio: '16:9' },
    ],
  },
  {
    id: 'threads',
    name: 'Threads',
    icon: 'AtSign',
    sizes: [
      { id: 'th-profile', name: 'Profile Picture', width: 500, height: 500, aspectRatio: '1:1' },
      { id: 'th-post', name: 'Post Image', width: 1080, height: 1350, aspectRatio: '4:5' },
    ],
  },
  {
    id: 'twitch',
    name: 'Twitch',
    icon: 'Twitch',
    sizes: [
      { id: 'tw-profile', name: 'Profile Picture', width: 300, height: 300, aspectRatio: '1:1' },
      { id: 'tw-banner', name: 'Channel Banner', width: 1200, height: 480, aspectRatio: '2.5:1' },
      { id: 'tw-thumbnail', name: 'Thumbnail', width: 1280, height: 720, aspectRatio: '16:9' },
    ],
  },
  {
    id: 'youtube',
    name: 'YouTube',
    icon: 'Youtube',
    sizes: [
      { id: 'yt-profile', name: 'Channel Profile Picture', width: 800, height: 800, aspectRatio: '1:1', isCircular: true },
      { id: 'yt-banner', name: 'Channel Banner', width: 2560, height: 1440, aspectRatio: '16:9' },
      { id: 'yt-thumbnail', name: 'Video Thumbnail', width: 1280, height: 720, aspectRatio: '16:9' },
    ],
  },
];