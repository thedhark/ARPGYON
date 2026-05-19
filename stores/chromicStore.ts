import { create } from 'zustand';

export interface ChromicConfig {
  borderThickness: number;
  borderBlur: number;
  borderContrast: number;
  innerBlur: number;
  animSpeed: number;
  frameRadius: number;
  shadowY: number;
  shadowBlur: number;
  shadowOpacity: number;
  isDarkEnv: boolean;
  isLiquidEnabled: boolean;
  grainOpacity: number;
  chromaticAberration: number;
  bevelIntensity: number;
  specularSharpness: number;
  reflectionIntensity: number;
  edgeSharpness: number;
  isPulseAnimated: boolean;
  brightness: number;
  borderTint: number;
  matteIntensity: number;
  innerTheme: 'light' | 'dark';
}

export const DEFAULT_CONFIG: ChromicConfig = {
  borderThickness: 5,
  borderBlur: 6.9,
  borderContrast: 0.75,
  innerBlur: 1,
  animSpeed: 0.5,
  frameRadius: 60,
  shadowY: 25,
  shadowBlur: 50,
  shadowOpacity: 0.25,
  isDarkEnv: false,
  isLiquidEnabled: true,
  grainOpacity: 0,
  chromaticAberration: 0.1,
  bevelIntensity: 0,
  specularSharpness: 1.2,
  reflectionIntensity: 1.95,
  edgeSharpness: 1,
  isPulseAnimated: false,
  brightness: 0.8,
  borderTint: 0.05,
  matteIntensity: 0,
  innerTheme: 'light',
};

interface ChromicStore {
  config: ChromicConfig;
  set: <K extends keyof ChromicConfig>(key: K, value: ChromicConfig[K]) => void;
  reset: () => void;
}

export const useChromicStore = create<ChromicStore>((setStore) => ({
  config: { ...DEFAULT_CONFIG },
  set: (key, value) =>
    setStore((state) => ({
      config: { ...state.config, [key]: value },
    })),
  reset: () => setStore({ config: { ...DEFAULT_CONFIG } }),
}));
