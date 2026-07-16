import { useState } from 'react';
import type { Language, WovenStory } from '../types';
import TranslationSpark from './TranslationSpark';
import CassettePlayer from './CassettePlayer';

type Tab = 'story' | 'artwork' | 'audio';

interface StoryPanelProps {
  story: WovenStory;
  translating: boolean;
  onTranslate: (language: Language) => void;
  artworkUrl: string | null;
  artworkLoading: boolean;
  onGenerateArtwork: () => void;
  audioUrl: string | null;
  audioLoading: boolean;
  onGenerateAudio: () => void;
}

const TABS: { id: Tab; label: string }[] = [
  { id: 'story', label: '📖 Story' },
  { id: 'artwork', label: '🎨 Traditional Artwork' },
  { id: 'audio', label: '📻 Storytelling Audio' },
];

export default function StoryPanel({
  story,
  translating,
  onTranslate,
  artworkUrl,
  artworkLoading,
  onGenerateArtwork,
  audioUrl,
  audioLoading,
  onGenerateAudio,
}: StoryPanelProps) {
  const [tab, setTab] = useState<Tab>('story');
  const { params, payload } = story;

  return (
    <article className={`story-panel${translating ? ' story-panel--translating' : ''}`}>
      <header className="story-panel__header">
        <div className="story-panel__meta">
          <span className="meta-tag">🌍 {params.language}</span>
          <span className="meta-tag">🧒 {params.ageGroup}</span>
          <span className="meta-tag meta-tag--moral">💛 {shorten(params.moral)}</span>
          <TranslationSpark
            currentLanguage={params.language}
            busy={translating}
            onTranslate={onTranslate}
          />
        </div>
        <h2 className="story-panel__title">{payload.title}</h2>
      </header>

      <nav className="tabs" role="tablist" aria-label="Story presentation">
        {TABS.map((entry) => (
          <button
            key={entry.id}
            type="button"
            role="tab"
            aria-selected={tab === entry.id}
            className={`tabs__button${tab === entry.id ? ' tabs__button--active' : ''}`}
            onClick={() => setTab(entry.id)}
          >
            {entry.label}
          </button>
        ))}
      </nav>

      {tab === 'story' && (
        <section className="tab-content" role="tabpanel">
          <div className="story-body">
            {payload.body.split(/\n{2,}|\n/).map(
              (paragraph, index) =>
                paragraph.trim() && <p key={index}>{paragraph.trim()}</p>,
            )}
          </div>

          <div className="story-moral">
            <h3>🌟 The Wisdom Within</h3>
            <p>{payload.moralExplanation}</p>
          </div>

          <div className="story-vocab">
            <h3>🗝️ Cultural Glossary</h3>
            <ul>
              {payload.vocabulary.map((entry) => (
                <li key={entry.word} className="vocab-card">
                  <span className="vocab-card__word">{entry.word}</span>
                  <span className="vocab-card__phonetic">/{entry.phonetic}/</span>
                  <span className="vocab-card__meaning">{entry.englishMeaning}</span>
                </li>
              ))}
            </ul>
          </div>

          <p className="story-insight">
            <strong>Linguist&rsquo;s note:</strong> {payload.linguisticInsight}
          </p>
        </section>
      )}

      {tab === 'artwork' && (
        <section className="tab-content tab-content--center" role="tabpanel">
          {artworkUrl ? (
            <figure className="artwork">
              <img src={artworkUrl} alt={`Storybook illustration of ${params.setting}`} />
              <figcaption>{params.setting}</figcaption>
            </figure>
          ) : (
            <div className="tab-placeholder">
              <p>
                Summon a warm, textured East African flat-art illustration of{' '}
                <strong>{params.setting}</strong> painted by Imagen&nbsp;4.
              </p>
              <button
                type="button"
                className="action-button"
                onClick={onGenerateArtwork}
                disabled={artworkLoading}
              >
                {artworkLoading ? (
                  <>
                    <span className="weave-button__spinner" aria-hidden="true" /> Painting…
                  </>
                ) : (
                  '🎨 Paint the Artwork'
                )}
              </button>
            </div>
          )}
        </section>
      )}

      {tab === 'audio' && (
        <section className="tab-content tab-content--center" role="tabpanel">
          {audioUrl ? (
            <>
              <CassettePlayer audioUrl={audioUrl} title={payload.title} />
              <details className="transcript">
                <summary>Read the elder &amp; child transcript</summary>
                <pre>{payload.podcastDialogueText}</pre>
              </details>
            </>
          ) : (
            <div className="tab-placeholder">
              <p>
                Record an Elder Storyteller and a curious Child talking about this tale —
                two real voices woven by Gemini&rsquo;s dual-speaker narrator.
              </p>
              <button
                type="button"
                className="action-button"
                onClick={onGenerateAudio}
                disabled={audioLoading}
              >
                {audioLoading ? (
                  <>
                    <span className="weave-button__spinner" aria-hidden="true" /> Recording
                    the tape…
                  </>
                ) : (
                  '📻 Record the Tale'
                )}
              </button>
            </div>
          )}
        </section>
      )}
    </article>
  );
}

function shorten(text: string): string {
  const head = text.split('—')[0].trim();
  return head.length > 28 ? `${head.slice(0, 28)}…` : head;
}
