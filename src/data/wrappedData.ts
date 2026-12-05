import type {
  AlbumMemory,
  HabitItem,
  QuizOption,
  StatItem,
  ThemeSwatch,
} from '../types';

export const TOTAL_SLIDES = 8;

export const INTRO_BG_IMAGE = 'images/intro-bg.jpg';

export const WIPE_COLORS: readonly string[] = [
  '#d2ff4d',
  '#d2ff4d',
  '#ff5747',
  '#d2ff4d',
  '#f7bd4f',
  '#f7bd4f',
  '#f4eee1',
  '#d2ff4d',
];

export const STATS_ITEMS: readonly StatItem[] = [
  {
    id: 'days',
    count: 365,
    label: 'Hari kita lewati bersama',
    accent: 'lime',
  },
  {
    id: 'hours',
    count: 8760,
    label: 'Jam penuh cerita & tawa',
  },
  {
    id: 'food',
    count: 47,
    label: 'Kali bingung mau makan apa',
  },
  {
    id: 'otw',
    count: 128,
    label: 'Kali bilang “bentar lagi nyampe”',
    accent: 'coral',
  },
];

export const QUIZ_OPTIONS: readonly QuizOption[] = [
  {
    key: 'A',
    text: '“Terserah kamu aja deh”',
    verdict:
      'Tepat banget! “Terserah” resmi jadi juara #1 tahun ini—padahal ujungnya tetap mie ayam 😂',
  },
  {
    key: 'B',
    text: '“Aku udah di jalan kok” (baru mandi)',
    verdict:
      'Valid banget! “Udah di jalan” versi kamu artinya masih cari baju, tapi untung selalu gemes 😂',
  },
  {
    key: 'C',
    text: '“Laper, tapi gak tau mau makan apa”',
    verdict:
      'Hampir bener! Itu runner-up paling kuat setelah kalimat legendaris “Terserah kamu aja” 😄',
  },
];

export const TOP_HABITS: readonly HabitItem[] = [
  {
    rank: '01',
    title: 'Bilang “terserah”',
    sub: 'Ujung-ujungnya tetap mie ayam',
    iconKey: 'noodle',
  },
  {
    rank: '02',
    title: 'Ketiduran pas lagi call',
    sub: 'Rekor tercepat: 7 menit',
    iconKey: 'moon',
  },
  {
    rank: '03',
    title: 'Foto makanan dulu',
    sub: 'Wajib sebelum sendok pertama',
    iconKey: 'camera',
  },
  {
    rank: '04',
    title: 'Deep talk jam 1 pagi',
    sub: 'Dari hal receh sampai masa depan',
    iconKey: 'chat',
  },
  {
    rank: '05',
    title: 'Kirim 15 reels sehari',
    sub: 'Dan harus ditonton semuanya',
    iconKey: 'play',
  },
];

export const ALBUM_MEMORIES: readonly AlbumMemory[] = [
  {
    id: 0,
    image: 'images/album-1.jpg',
    shortCaption: 'Hujan & Payung',
    trackTitle: 'Hujan & Payung Pertama',
    month: 'FEB',
  },
  {
    id: 1,
    image: 'images/album-2.jpg',
    shortCaption: 'Kopi Sore Kafe',
    trackTitle: 'Kopi Sore di Sudut Kafe',
    month: 'APR',
  },
  {
    id: 2,
    image: 'images/album-3.jpg',
    shortCaption: 'Mie Malam Kita',
    trackTitle: 'Mie Ayam Malam Favorit',
    month: 'JUL',
  },
  {
    id: 3,
    image: 'images/album-4.jpg',
    shortCaption: 'Senja di Atap',
    trackTitle: 'Senja Tenang di Atap Kota',
    month: 'OKT',
  },
  {
    id: 4,
    image: 'images/album-5.jpg',
    shortCaption: 'Tepi Pantai',
    trackTitle: 'Jalan Sore di Tepi Pantai',
    month: 'DES',
  },
];

export const SPOTIFY_EMBED_URL =
  'https://open.spotify.com/embed/track/7F4tV8SiUy6itZTdAzdafO?utm_source=generator&theme=0';

export const THEME_SWATCHES: readonly ThemeSwatch[] = [
  { id: 'theme-lime', color: '#d2ff4d', label: 'Tema Neon Lime' },
  { id: 'theme-coral', color: '#ff5747', label: 'Tema Vermilion Coral' },
  { id: 'theme-cobalt', color: '#2938c7', label: 'Tema Swiss Cobalt' },
  { id: 'theme-cream', color: '#f4eee1', label: 'Tema Paper Cream' },
];
