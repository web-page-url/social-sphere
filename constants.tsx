
import type { Tone, Platform, PlatformConfig } from './types';
import { LinkedInIcon, TwitterIcon, InstagramIcon } from './components/icons';

export const TONES: readonly Tone[] = ['Professional', 'Witty', 'Urgent', 'Casual', 'Inspirational'];

export const PLATFORM_CONFIG: { [key in Platform]: PlatformConfig } = {
  linkedin: {
    name: 'LinkedIn',
    aspectRatio: '4:3',
    icon: LinkedInIcon,
    color: 'hover:bg-blue-100 text-blue-700',
  },
  twitter: {
    name: 'Twitter / X',
    aspectRatio: '16:9',
    icon: TwitterIcon,
    color: 'hover:bg-slate-200 text-slate-800',
  },
  instagram: {
    name: 'Instagram',
    aspectRatio: '1:1',
    icon: InstagramIcon,
    color: 'hover:bg-pink-100 text-pink-600',
  },
};
