import { ComponentType } from 'react';

export enum AppState {
  LANDING = 'LANDING',
  CAMERA = 'CAMERA',
  PREVIEW = 'PREVIEW',
  PROCESSING = 'PROCESSING',
  RESULT = 'RESULT',
  ERROR = 'ERROR'
}

export interface HeroMask {
  id: string;
  name: string;
  tagline: string;
  description: string;
  color: string;
  textColor: string;
  promptModifier: string;
  icon: ComponentType<{ size?: number | string; className?: string }>;
}

export interface GeneratedImageResult {
  imageUrl: string | null;
  error?: string;
}