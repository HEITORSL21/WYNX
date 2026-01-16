// src/types/feature.ts
export type Feature = {
  id: string;
  title: string;
  short: string;
  long: string;
  icon?: string;
  tags: string[];
  screenshot?: string;
  benefits?: string[];
  useCases?: string[];
};