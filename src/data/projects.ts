import type { ProjectItem } from '../types';

export const PROJECTS: ProjectItem[] = [
  {
    id: 'deflecto',
    title: 'DEFLECTO',
    displayTitle: 'Deflecto',
    year: '2026',
    badgeLabel: 'Game',
    timelineLabel: 'Made in November 2026',
    summary:
      'At Hack Club Haven in Lahore, I led our two-person team, Team Sonion, to build Deflecto in under 48 hours around the theme "Bounce Back." It\'s a river obstacle game we put together in Godot 4, juggling code, level flow, and last-minute fixes against the clock. Getting it wrapped up and live on Itch.io and GitHub before the deadline was chaotic, definitely one of the funnest sprints I\'ve done.',
    role: 'Game-Jam Team Lead',
    stack: ['Engine: Godot 4', 'Language: GDScript', 'Hosting / Version Control: Itch.io & GitHub'],
    highlights: [],
    accentColor: '#38bdf8',
    url: 'https://abdi-dev1.itch.io/deflecto',
  },
  {
    id: 'dungeon-crawler',
    title: 'DUNGEON CRAWLER',
    displayTitle: 'Dungeon Crawler',
    year: '2026',
    badgeLabel: 'Game',
    timelineLabel: 'Created in Feb–March 2026',
    summary:
      "At Hack Club's Campfire Flagship game jam in Lahore, I teamed up with Team Dungeons to build Dungeon Crawler, a 2D maze game put together in under 48 hours using GameMaker Studio. It was a fast, messy sprint just trying to get the maze layout, movement, and everything working cleanly before time ran out. Publishing it on Itch.io and walking out with the participation lanyard made the whole weekend worth it.",
    role: 'Game Jam Developer · Team Dungeons',
    stack: ['Engine: GameMaker Studio', 'Language: GML (GameMaker Language)', 'Hosting: Itch.io'],
    highlights: [],
    accentColor: '#7e3b5e',
  },
  {
    id: 'splitt',
    title: 'SPLITT',
    displayTitle: 'Splitt',
    year: '2026',
    isCodingProject: true,
    timelineLabel: 'Created in November 2026',
    summary:
      'I built Splitt to take the awkward math out of splitting bills and group expenses. Instead of manually figuring out who owes what, it uses AI to handle the breakdowns quickly and cleanly. I put it together using Google AI Studio Build and the Gemini API.',
    role: 'Founder',
    stack: [],
    highlights: [],
    accentColor: '#7b1eff',
  },
];
