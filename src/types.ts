export type ThemeId = 'A' | 'B' | 'C';

export interface ProjectItem {
  id: string;
  title: string;
  displayTitle: string;
  year: string;
  metaTag?: string;
  isCodingProject?: boolean;
  badgeLabel?: string;
  timelineLabel?: string;
  externalArrow?: boolean;
  summary: string;
  role: string;
  stack: string[];
  highlights: string[];
  accentColor: string;
  url?: string;
}
