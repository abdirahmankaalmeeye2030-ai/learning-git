import { GoogleGenAI } from '@google/genai';

let cachedClient: GoogleGenAI | null = null;

export function getClient(): GoogleGenAI {
  if (cachedClient) return cachedClient;

  const apiKey = import.meta.env.VITE_GEMINI_API_KEY as string | undefined;
  if (!apiKey) {
    throw new Error(
      'Missing API key. Copy .env.example to .env and set VITE_GEMINI_API_KEY.',
    );
  }

  cachedClient = new GoogleGenAI({ apiKey });
  return cachedClient;
}

/** Turns SDK/network failures into a single friendly sentence for the toast system. */
export function toFriendlyError(error: unknown, fallback: string): string {
  if (error instanceof Error && error.message.startsWith('Missing API key')) {
    return error.message;
  }
  const raw = error instanceof Error ? error.message : String(error);
  if (/quota|429|RESOURCE_EXHAUSTED/i.test(raw)) {
    return 'The storyteller needs a short rest — API quota exceeded. Please try again in a moment.';
  }
  if (/API key|401|403|PERMISSION_DENIED/i.test(raw)) {
    return 'The API key was rejected. Check VITE_GEMINI_API_KEY in your .env file.';
  }
  if (/fetch|network|Failed to fetch/i.test(raw)) {
    return 'Could not reach the storytelling service. Check your internet connection.';
  }
  return fallback;
}
