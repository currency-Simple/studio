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
    id: 'qq',
    name: 'Tencent QQ',
    icon: 'MessagesSquare',
    sizes: [
      { id: 'qq-profile', name: 'Profile Picture', width: 200, height: 200, aspectRatio: '1:1' },
      { id: 'qq-album', name: 'Album Photo', width: 640, height: 640, aspectRatio: '1:1' },
    ],
  },
  {
    id: 'wechat',
    name: 'WeChat',
    icon: 'MessageSquare',
    sizes: [
      { id: 'wc-profile', name: 'Profile Picture', width: 640, height: 640, aspectRatio: '1:1' },
      { id: 'wc-timeline', name: 'Moment (Timeline) Image', width: 1080, height: 1260, aspectRatio: '6:7' },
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
    id: 'weibo',
    name: 'Sina Weibo',
    icon: 'Globe',
    sizes: [
      { id: 'wb-profile', name: 'Profile Picture', width: 200, height: 200, aspectRatio: '1:1' },
      { id: 'wb-cover', name: 'Cover Photo', width: 920, height: 300, aspectRatio: '3.07:1' },
    ],
  },
  {
    id: 'kwai',
    name: 'Kwai',
    icon: 'PlayCircle',
    sizes: [
      { id: 'kw-profile', name: 'Profile Picture', width: 1080, height: 1080, aspectRatio: '1:1' },
      { id: 'kw-video', name: 'Video Content', width: 1080, height: 1920, aspectRatio: '9:16' },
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
    id: 'bluesky',
    name: 'Bluesky',
    icon: 'Cloud',
    sizes: [
      { id: 'bs-profile', name: 'Profile Picture', width: 1000, height: 1000, aspectRatio: '1:1' },
      { id: 'bs-banner', name: 'Banner', width: 1500, height: 500, aspectRatio: '3:1' },
    ],
  },
  {
    id: 'mastodon',
    name: 'Mastodon',
    icon: 'Hash',
    sizes: [
      { id: 'md-profile', name: 'Profile Picture', width: 400, height: 400, aspectRatio: '1:1' },
      { id: 'md-header', name: 'Header Image', width: 1500, height: 500, aspectRatio: '3:1' },
    ],
  },
  {
    id: 'vimeo',
    name: 'Vimeo',
    icon: 'Vimeo',
    sizes: [
      { id: 'vm-profile', name: 'Profile Picture', width: 250, height: 250, aspectRatio: '1:1' },
      { id: 'vm-thumbnail', name: 'Channel Thumbnail', width: 640, height: 360, aspectRatio: '16:9' },
      { id: 'vm-video', name: 'Video Thumbnail', width: 1920, height: 1080, aspectRatio: '16:9' },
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
