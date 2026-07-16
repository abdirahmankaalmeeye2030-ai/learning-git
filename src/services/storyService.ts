import { Type } from '@google/genai';
import { getClient } from './client';
import type { StoryParams, StoryPayload } from '../types';

const STORY_MODEL = 'gemini-2.5-flash';

const SYSTEM_INSTRUCTIONS = `You are a master East African cultural storyteller and linguist.
You are writing a story specifically tailored for children.
Your output must be structurally clean, culturally evocative, and absolutely authentic.

CRITICAL LINGUISTIC DIRECTIVES:
1. NATIVE FLUENCY (No Literal Translations): Do NOT translate literally from English. Write the story with natural, colloquial, and age-appropriate vocabulary directly in the chosen language.
2. DIALECT CONSISTENCY: The entire narrative must remain purely in the selected language. Do not slip back into English or mix dialects.
3. SPECIFIC LANGUAGE POLISHING:
   - If SWAHILI: Use clean, standardized East African Kiswahili (Kiswahili Sanifu). Use rich metaphors ("henga").
   - If SOMALI: Use standard Somali grammar (Af-Soomaali), preserving traditional oral storytelling flow, incorporating descriptive nomadic/coastal imagery.
   - If LUGANDA: Ensure proper noun-class concord agreements. Prefix agreement of verbs, adjectives, and subject classes must be absolutely flawless.
   - If AMHARIC: Write in standard Ethiopian Amharic script (Ge'ez script) with gentle children-oriented grammar.
   - If KINYARWANDA: Use beautiful standard Kinyarwanda children's storytelling style with clear tone and morals.
4. CULTURAL GLOSSARY: Extract exactly 3 key regional vocabulary words used in the story context with their phonetics/pronunciations and friendly English explanations. These must be local terms from the chosen culture that help explain the story context.

CRITICAL AGE-APPROPRIATE COMPLEXITY RULES:
- If Age Group is "3-5 years":
  * STRICTLY Limit story length to 150 words.
  * Use repetitive, lyrical phrasing, simple rhymes, and fun sound effects (like splash, roar, swoosh written in the target language).
  * Keep sentence lengths under 8 words.
  * The 3 vocabulary words must be incredibly simple (e.g. basic animals, greetings, natural objects).

- If Age Group is "6-8 years":
  * STRICTLY Limit story length to 250 words.
  * Focus on clear, engaging dialogues and direct character actions/interactions.
  * Use moderate, medium-length sentences.

- If Age Group is "9-12 years":
  * Allow a richer narrative up to 400 words.
  * Focus heavily on historical details, geographical accuracy, cultural customs, and complex vocabulary.
  * Ensure the dialogue in the audio script stimulates critical thinking rather than just simple recall.

PODCAST DIALOGUE FORMAT: The podcastDialogueText must be a warm conversation between an Elder Storyteller and a curious Child about this story. Format every single line strictly as "Elder: <speech>" or "Child: <speech>" on its own line, with no stage directions, so it can be voiced by a two-speaker audio engine. Keep it between 6 and 10 exchanged lines.

Return your entire output strictly in a structured JSON payload conforming to the provided schema.`;

const RESPONSE_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    title: { type: Type.STRING, description: 'Title of the story' },
    body: {
      type: Type.STRING,
      description: 'The complete story in the selected target language',
    },
    moralExplanation: {
      type: Type.STRING,
      description:
        'A child-friendly explanation of the moral/wisdom in the selected language',
    },
    vocabulary: {
      type: Type.ARRAY,
      description: 'Exactly 3 key regional vocabulary words used in the story',
      items: {
        type: Type.OBJECT,
        properties: {
          word: { type: Type.STRING },
          phonetic: { type: Type.STRING },
          englishMeaning: { type: Type.STRING },
        },
        required: ['word', 'phonetic', 'englishMeaning'],
      },
    },
    linguisticInsight: {
      type: Type.STRING,
      description: 'A brief linguistic note about local dialectic features used',
    },
    podcastDialogueText: {
      type: Type.STRING,
      description:
        'Formatted transcript of an Elder Storyteller talking to a child about this story',
    },
  },
  required: [
    'title',
    'body',
    'moralExplanation',
    'vocabulary',
    'linguisticInsight',
    'podcastDialogueText',
  ],
} as const;

function buildUserPrompt(params: StoryParams): string {
  return [
    `Weave a brand-new children's story with these parameters:`,
    `- Protagonist child's name: ${params.childName}`,
    `- Age group: ${params.ageGroup}`,
    `- Story setting: ${params.setting}`,
    `- Moral / wisdom lesson: ${params.moral}`,
    `- Target language: ${params.language}`,
  ].join('\n');
}

function assertPayload(value: unknown): StoryPayload {
  const payload = value as Partial<StoryPayload> | null;
  if (
    !payload ||
    typeof payload.title !== 'string' ||
    typeof payload.body !== 'string' ||
    typeof payload.moralExplanation !== 'string' ||
    typeof payload.linguisticInsight !== 'string' ||
    typeof payload.podcastDialogueText !== 'string' ||
    !Array.isArray(payload.vocabulary)
  ) {
    throw new Error('The story model returned an incomplete payload.');
  }
  return payload as StoryPayload;
}

/**
 * Weaves a story (or re-weaves it in another language — the "Gemma Dual-Lang"
 * translation simply calls this again with the same params and a new language).
 */
export async function generateStory(params: StoryParams): Promise<StoryPayload> {
  const ai = getClient();

  const response = await ai.models.generateContent({
    model: STORY_MODEL,
    contents: buildUserPrompt(params),
    config: {
      systemInstruction: SYSTEM_INSTRUCTIONS,
      responseMimeType: 'application/json',
      responseSchema: RESPONSE_SCHEMA,
      temperature: 0.9,
    },
  });

  const text = response.text;
  if (!text) {
    throw new Error('The story model returned an empty response.');
  }
  return assertPayload(JSON.parse(text));
}
