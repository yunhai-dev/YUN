export interface MiroTuning {
  snowNight: boolean;
  swapTranslation: boolean;
  transparent: boolean;
  keywordColors: boolean;
  themeColorMix: number;
}

export const DEFAULT_MIRO_TUNING: MiroTuning = {
  snowNight: false,
  swapTranslation: false,
  transparent: false,
  keywordColors: true,
  themeColorMix: 1,
};
