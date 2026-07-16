import type { AgeGroup, Language } from './types';

export const CUSTOM_OPTION = '__custom__';

export interface AgeGroupOption {
  value: AgeGroup;
  label: string;
  /** Dynamic subtext explaining the cognitive parameters applied for this group. */
  subtext: string;
}

export const AGE_GROUPS: AgeGroupOption[] = [
  {
    value: '3-5 years',
    label: '3–5',
    subtext:
      'Little Listeners · ~150 words, repetitive lyrical phrasing, playful sound effects, sentences under 8 words, and the simplest vocabulary (animals, greetings, nature).',
  },
  {
    value: '6-8 years',
    label: '6–8',
    subtext:
      'Young Explorers · ~250 words with clear, engaging dialogue, direct character actions and medium-length sentences that build reading confidence.',
  },
  {
    value: '9-12 years',
    label: '9–12',
    subtext:
      'Wisdom Seekers · up to 400 words rich with historical detail, geographical accuracy, cultural customs and dialogue that sparks critical thinking.',
  },
];

export interface SettingOption {
  value: string;
  label: string;
}

export const STORY_SETTINGS: SettingOption[] = [
  { value: 'the snowy slopes of Mount Kilimanjaro, Tanzania', label: '🏔️ Mount Kilimanjaro' },
  { value: 'the spice markets and dhow harbours of Zanzibar', label: '🏝️ Zanzibar' },
  { value: 'the endless golden plains of the Serengeti', label: '🦁 Serengeti Plains' },
  { value: 'the terraced green hills of Kigezi, Uganda', label: '⛰️ Kigezi Highlands' },
  { value: 'the rock-hewn churches of Lalibela, Ethiopia', label: '⛪ Lalibela' },
  { value: 'the banks of the Shebelle River, Somalia', label: '🏞️ Shebelle River' },
  { value: CUSTOM_OPTION, label: '✍️ Write my own setting...' },
];

export interface MoralOption {
  value: string;
  label: string;
}

export const STORY_MORALS: MoralOption[] = [
  { value: 'Undugu — the spirit of community, brotherhood and helping one another', label: '🤝 Undugu (Community)' },
  { value: 'Subira — patience, and the sweetness of things that take time', label: '🕰️ Subira (Patience)' },
  { value: 'Honesty — always telling the truth even when it is difficult', label: '💛 Honesty' },
  { value: 'Respecting Nature — caring for the land, rivers and animals', label: '🌿 Respecting Nature' },
  { value: CUSTOM_OPTION, label: '✍️ Write my own moral/wisdom lesson...' },
];

export interface LanguageOption {
  value: Language;
  label: string;
  nativeName: string;
  flag: string;
}

export const LANGUAGES: LanguageOption[] = [
  { value: 'English', label: 'English', nativeName: 'English', flag: '🌍' },
  { value: 'Swahili', label: 'Swahili', nativeName: 'Kiswahili', flag: '🇹🇿' },
  { value: 'Somali', label: 'Somali', nativeName: 'Af-Soomaali', flag: '🇸🇴' },
  { value: 'Luganda', label: 'Luganda', nativeName: 'Oluganda', flag: '🇺🇬' },
  { value: 'Amharic', label: 'Amharic', nativeName: 'አማርኛ', flag: '🇪🇹' },
  { value: 'Kinyarwanda', label: 'Kinyarwanda', nativeName: 'Ikinyarwanda', flag: '🇷🇼' },
];
