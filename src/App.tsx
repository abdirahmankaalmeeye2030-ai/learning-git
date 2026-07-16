import { useCallback, useRef, useState } from 'react';
import StoryForm from './components/StoryForm';
import StoryPanel from './components/StoryPanel';
import { useToast } from './components/Toast';
import { generateStory } from './services/storyService';
import { generateArtwork } from './services/imageService';
import { generateNarration } from './services/ttsService';
import { toFriendlyError } from './services/client';
import type { Language, StoryParams, WovenStory } from './types';

export default function App() {
  const { showToast } = useToast();

  const [story, setStory] = useState<WovenStory | null>(null);
  const [weaving, setWeaving] = useState(false);
  const [translating, setTranslating] = useState(false);

  const [artworkUrl, setArtworkUrl] = useState<string | null>(null);
  const [artworkLoading, setArtworkLoading] = useState(false);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [audioLoading, setAudioLoading] = useState(false);

  const previousAudioUrl = useRef<string | null>(null);

  const releaseAudio = useCallback(() => {
    if (previousAudioUrl.current) {
      URL.revokeObjectURL(previousAudioUrl.current);
      previousAudioUrl.current = null;
    }
    setAudioUrl(null);
  }, []);

  const weaveStory = useCallback(
    async (params: StoryParams, mode: 'new' | 'translate') => {
      const setBusy = mode === 'new' ? setWeaving : setTranslating;
      setBusy(true);
      try {
        const payload = await generateStory(params);
        setStory({ params, payload });
        // The narration belongs to the old text; the artwork only depends on
        // the setting, so a same-setting translation keeps it.
        releaseAudio();
        if (mode === 'new') setArtworkUrl(null);
        showToast(
          mode === 'new'
            ? `“${payload.title}” has been woven for ${params.childName}!`
            : `Story rewoven in ${params.language} — compare and learn!`,
          'success',
        );
      } catch (error) {
        showToast(
          toFriendlyError(error, 'The storyteller lost the thread. Please try again.'),
          'error',
        );
      } finally {
        setBusy(false);
      }
    },
    [releaseAudio, showToast],
  );

  const handleWeave = useCallback(
    (params: StoryParams) => void weaveStory(params, 'new'),
    [weaveStory],
  );

  const handleTranslate = useCallback(
    (language: Language) => {
      if (!story) return;
      void weaveStory({ ...story.params, language }, 'translate');
    },
    [story, weaveStory],
  );

  const handleGenerateArtwork = useCallback(async () => {
    if (!story) return;
    setArtworkLoading(true);
    try {
      setArtworkUrl(await generateArtwork(story.params.setting));
      showToast('The artwork has dried — beautiful!', 'success');
    } catch (error) {
      showToast(
        toFriendlyError(error, 'The paintbrush slipped. Please try the artwork again.'),
        'error',
      );
    } finally {
      setArtworkLoading(false);
    }
  }, [story, showToast]);

  const handleGenerateAudio = useCallback(async () => {
    if (!story) return;
    setAudioLoading(true);
    try {
      const url = await generateNarration(story.payload.podcastDialogueText);
      previousAudioUrl.current = url;
      setAudioUrl(url);
      showToast('The cassette is ready — press play!', 'success');
    } catch (error) {
      showToast(
        toFriendlyError(error, 'The tape jammed. Please try recording again.'),
        'error',
      );
    } finally {
      setAudioLoading(false);
    }
  }, [story, showToast]);

  return (
    <div className="app">
      <header className="app__header">
        <h1>
          🪘 Hadithi <span>za Afrika</span>
        </h1>
        <p>Weave authentic East African tales — in the languages of home.</p>
      </header>

      <main className="app__layout">
        <aside className="app__left" aria-label="Story parameters">
          <StoryForm busy={weaving} onWeave={handleWeave} />
        </aside>

        <section className="app__right" aria-label="Woven story">
          {story ? (
            <StoryPanel
              story={story}
              translating={translating}
              onTranslate={handleTranslate}
              artworkUrl={artworkUrl}
              artworkLoading={artworkLoading}
              onGenerateArtwork={() => void handleGenerateArtwork()}
              audioUrl={audioUrl}
              audioLoading={audioLoading}
              onGenerateAudio={() => void handleGenerateAudio()}
            />
          ) : (
            <div className="empty-state">
              <span className="empty-state__drum" aria-hidden="true">
                🪘
              </span>
              <h2>Karibu! The fire is lit.</h2>
              <p>
                Choose a name, an age, a setting and a lesson on the left — then weave a
                story told the way grandmothers tell them, from Kilimanjaro to Lalibela.
              </p>
            </div>
          )}
        </section>
      </main>

      <footer className="app__footer">
        Crafted with Gemini · Imagen 4 · dual-speaker narration — for the children of
        East Africa and everywhere.
      </footer>
    </div>
  );
}
