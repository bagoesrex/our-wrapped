export type PosterTheme =
  | 'theme-lime'
  | 'theme-coral'
  | 'theme-cobalt'
  | 'theme-cream';

export type QuizAnswerKey = 'A' | 'B' | 'C';

export interface StatItem {
  id: string;
  count: number;
  label: string;
  accent?: 'lime' | 'coral';
}

export interface QuizOption {
  key: QuizAnswerKey;
  text: string;
  verdict: string;
}

export interface HabitItem {
  rank: string;
  title: string;
  sub: string;
  iconKey: 'noodle' | 'moon' | 'camera' | 'chat' | 'play';
}

export interface AlbumMemory {
  id: number;
  image: string;
  shortCaption: string;
  trackTitle: string;
  month: string;
}

export interface ThemeSwatch {
  id: PosterTheme;
  color: string;
  label: string;
}
