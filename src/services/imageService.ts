import { getClient } from './client';

const IMAGE_MODEL = 'imagen-4.0-generate-001';

/**
 * Generates the traditional artwork for a story setting with Imagen 4 and
 * returns it as a data URL ready for an <img> tag.
 */
export async function generateArtwork(setting: string): Promise<string> {
  const ai = getClient();

  const prompt =
    `A beautiful, vibrant, child-friendly illustration of ${setting} ` +
    `in a rich, warm, textured East African flat-art storybook style.`;

  const response = await ai.models.generateImages({
    model: IMAGE_MODEL,
    prompt,
    config: {
      numberOfImages: 1,
      aspectRatio: '4:3',
      outputMimeType: 'image/jpeg',
    },
  });

  const image = response.generatedImages?.[0]?.image;
  if (!image?.imageBytes) {
    throw new Error('Imagen returned no image data.');
  }
  return `data:image/jpeg;base64,${image.imageBytes}`;
}
