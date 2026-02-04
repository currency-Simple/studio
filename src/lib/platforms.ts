export type PlatformSize = {
  id: string;
  name: string;
  width: number;
  height: number;
  aspectRatio: string;
};

export type Platform = {
  id: string;
  name: string;
  icon: string;
  sizes: PlatformSize[];
};

export const PLATFORMS: Platform[] = [
  {
    id: 'instagram',
    name: 'Instagram',
    icon: 'Instagram',
    sizes: [
      { id: 'ig-square', name: 'Square Post', width: 1080, height: 1080, aspectRatio: '1:1' },
      { id: 'ig-story', name: 'Story / Reel', width: 1080, height: 1920, aspectRatio: '9:16' },
      { id: 'ig-portrait', name: 'Portrait Post', width: 1080, height: 1350, aspectRatio: '4:5' },
    ],
  },
  {
    id: 'twitter',
    name: 'Twitter / X',
    icon: 'Twitter',
    sizes: [
      { id: 'x-header', name: 'Header', width: 1500, height: 500, aspectRatio: '3:1' },
      { id: 'x-post', name: 'Post Image', width: 1200, height: 675, aspectRatio: '16:9' },
    ],
  },
  {
    id: 'linkedin',
    name: 'LinkedIn',
    icon: 'Linkedin',
    sizes: [
      { id: 'li-banner', name: 'Profile Banner', width: 1584, height: 396, aspectRatio: '4:1' },
      { id: 'li-post', name: 'Post Image', width: 1200, height: 627, aspectRatio: '1.91:1' },
    ],
  },
  {
    id: 'desktop',
    name: 'Desktop',
    icon: 'Monitor',
    sizes: [
      { id: 'pc-hd', name: 'Full HD', width: 1920, height: 1080, aspectRatio: '16:9' },
      { id: 'pc-2k', name: '2K QHD', width: 2560, height: 1440, aspectRatio: '16:9' },
      { id: 'pc-4k', name: '4K UHD', width: 3840, height: 2160, aspectRatio: '16:9' },
    ],
  },
  {
    id: 'mobile',
    name: 'Mobile',
    icon: 'Smartphone',
    sizes: [
      { id: 'mob-standard', name: 'Standard', width: 1080, height: 1920, aspectRatio: '9:16' },
      { id: 'mob-iphone', name: 'iPhone Pro Max', width: 1284, height: 2778, aspectRatio: '19.5:9' },
      { id: 'mob-android', name: 'Modern Android', width: 1080, height: 2400, aspectRatio: '20:9' },
    ],
  },
];