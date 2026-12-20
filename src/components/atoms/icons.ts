// UI アイコンの唯一の定義元。
// Lucide の一般的な 24x24 / stroke ベースのアイコンに統一する。
// https://lucide.dev/icons/

export const ICONS = {
  // Lucide: Heart / Star
  heart: ['M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z'],
  star: ['m12 3 2.8 5.7 6.3.9-4.55 4.45 1.07 6.28L12 17.36l-5.62 2.97 1.07-6.28L2.9 9.6l6.3-.9L12 3z'],
  // Lucide: Sun
  sun: [
    'M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0z',
    'M12 2v2',
    'M12 20v2',
    'm4.93 4.93 1.41 1.41',
    'm17.66 17.66 1.41 1.41',
    'M2 12h2',
    'M20 12h2',
    'm6.34 17.66-1.41 1.41',
    'm19.07 4.93-1.41 1.41',
  ],
  // Lucide: Moon
  moon: ['M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9'],
  // Lucide: Menu
  menu: ['M4 12h16', 'M4 6h16', 'M4 18h16'],
  // Lucide: X
  close: ['M18 6 6 18', 'm6 6 12 12'],
  // Lucide: ExternalLink
  external: ['M15 3h6v6', 'M10 14 21 3', 'M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6'],
  // Lucide: Tags
  tags: ['M9 5H4a2 2 0 0 0-2 2v5l7 7 7-7-7-7z', 'M13 5h2l7 7-7 7-2-2', 'M6.5 9.5h.01'],
  // Lucide: ArrowUpDown
  sort: ['m3 16 4 4 4-4', 'M7 20V4', 'm21 8-4-4-4 4', 'M17 4v16'],
  // Lucide: ChevronDown
  chevronDown: ['m6 9 6 6 6-6'],
  // Lucide: ChevronLeft
  chevronLeft: ['m15 18-6-6 6-6'],
  // Lucide: ChevronRight
  chevronRight: ['m9 18 6-6-6-6'],
  // Lucide: Maximize2
  expand: ['M15 3h6v6', 'm21 3-7 7', 'm3 21 7-7', 'M9 21H3v-6'],
  // Lucide: Play
  play: ['M6 3l14 9-14 9V3z'],
} as const;

export type IconName = keyof typeof ICONS;
