import { getClient } from './client';

const TTS_MODEL = 'gemini-2.5-flash-preview-tts';

/** Gemini TTS streams raw signed 16-bit PCM at 24 kHz mono. */
const SAMPLE_RATE = 24_000;
const NUM_CHANNELS = 1;
const BITS_PER_SAMPLE = 16;

/**
 * Decodes the base64 PCM returned by the TTS API into a real WAV binary
 * (RIFF header + samples) and returns an object URL playable by <audio>.
 */
export function pcmBase64ToWavUrl(base64Pcm: string): string {
  const binary = atob(base64Pcm);
  const pcmBytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    pcmBytes[i] = binary.charCodeAt(i);
  }

  const blockAlign = (NUM_CHANNELS * BITS_PER_SAMPLE) / 8;
  const byteRate = SAMPLE_RATE * blockAlign;
  const header = new ArrayBuffer(44);
  const view = new DataView(header);

  const writeAscii = (offset: number, text: string) => {
    for (let i = 0; i < text.length; i++) {
      view.setUint8(offset + i, text.charCodeAt(i));
    }
  };

  writeAscii(0, 'RIFF');
  view.setUint32(4, 36 + pcmBytes.length, true);
  writeAscii(8, 'WAVE');
  writeAscii(12, 'fmt ');
  view.setUint32(16, 16, true); // fmt chunk size
  view.setUint16(20, 1, true); // PCM format
  view.setUint16(22, NUM_CHANNELS, true);
  view.setUint32(24, SAMPLE_RATE, true);
  view.setUint32(28, byteRate, true);
  view.setUint16(32, blockAlign, true);
  view.setUint16(34, BITS_PER_SAMPLE, true);
  writeAscii(36, 'data');
  view.setUint32(40, pcmBytes.length, true);

  const wav = new Blob([header, pcmBytes], { type: 'audio/wav' });
  return URL.createObjectURL(wav);
}

/**
 * Voices the elder/child podcast dialogue with Gemini's dual-speaker TTS —
 * Fenrir as the Elder Storyteller and Aoede as the Child — and returns a
 * WAV object URL for the cassette player.
 */
export async function generateNarration(podcastDialogueText: string): Promise<string> {
  const ai = getClient();

  const response = await ai.models.generateContent({
    model: TTS_MODEL,
    contents: [{ parts: [{ text: podcastDialogueText }] }],
    config: {
      responseModalities: ['AUDIO'],
      speechConfig: {
        multiSpeakerVoiceConfig: {
          speakerVoiceConfigs: [
            {
              speaker: 'Elder',
              voiceConfig: { prebuiltVoiceConfig: { voiceName: 'Fenrir' } },
            },
            {
              speaker: 'Child',
              voiceConfig: { prebuiltVoiceConfig: { voiceName: 'Aoede' } },
            },
          ],
        },
      },
    },
  });

  const audioPart = response.candidates?.[0]?.content?.parts?.find(
    (part) => part.inlineData?.data,
  );
  const base64Pcm = audioPart?.inlineData?.data;
  if (!base64Pcm) {
    throw new Error('The TTS engine returned no audio data.');
  }
  return pcmBase64ToWavUrl(base64Pcm);
}
