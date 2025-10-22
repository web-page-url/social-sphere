
import type { FC, SVGProps } from 'react';

export interface SocialPost {
  text: string;
  imageUrl: string;
}

export type Platform = 'linkedin' | 'twitter' | 'instagram';

export type GeneratedContent = {
  [key in Platform]?: SocialPost;
};

export const TONES = ['Professional', 'Witty', 'Urgent', 'Casual', 'Inspirational'] as const;
export type Tone = typeof TONES[number];

export interface PlatformConfig {
  name: string;
  aspectRatio: '1:1' | '16:9' | '4:3';
  icon: FC<SVGProps<SVGSVGElement>>;
  color: string;
}
