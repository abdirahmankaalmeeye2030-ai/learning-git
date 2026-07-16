export type AgeGroup = '3-5 years' | '6-8 years' | '9-12 years';

export type Language =
  | 'English'
  | 'Swahili'
  | 'Somali'
  | 'Luganda'
  | 'Amharic'
  | 'Kinyarwanda';

export interface VocabularyEntry {
  word: string;
  phonetic: string;
  englishMeaning: string;
}

/** Structured payload returned by the story model. */
export interface StoryPayload {
  title: string;
  body: string;
  moralExplanation: string;
  vocabulary: VocabularyEntry[];
  linguisticInsight: string;
  podcastDialogueText: string;
}

/** Everything the user chose on the left panel. */
export interface StoryParams {
  childName: string;
  ageGroup: AgeGroup;
  setting: string;
  moral: string;
  language: Language;
}

export interface WovenStory {
  params: StoryParams;
  payload: StoryPayload;
}
