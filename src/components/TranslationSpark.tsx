import { useEffect, useRef, useState } from 'react';
import { LANGUAGES } from '../constants';
import type { Language } from '../types';

interface TranslationSparkProps {
  currentLanguage: Language;
  busy: boolean;
  onTranslate: (language: Language) => void;
}

/**
 * The "Gemma Dual-Lang" feature: a gradient spark icon beside the story
 * meta-tags. Tapping it opens a floating dropdown of the 6 languages; picking
 * one instantly re-weaves the same story parameters in that language.
 */
export default function TranslationSpark({
  currentLanguage,
  busy,
  onTranslate,
}: TranslationSparkProps) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    function handlePointerDown(event: PointerEvent) {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    }
    function handleEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') setOpen(false);
    }
    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [open]);

  return (
    <div className="spark" ref={rootRef}>
      <button
        type="button"
        className={`spark__button${busy ? ' spark__button--busy' : ''}`}
        title="Gemma Dual-Lang — hear this story in another language"
        aria-haspopup="listbox"
        aria-expanded={open}
        disabled={busy}
        onClick={() => setOpen((value) => !value)}
      >
        <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
          <path
            fill="currentColor"
            d="M12 2c.6 4.9 4.5 8.8 9.4 9.4v1.2c-4.9.6-8.8 4.5-9.4 9.4h-1.2c-.6-4.9-4.5-8.8-9.4-9.4v-1.2C6.3 10.8 10.2 6.9 10.8 2H12z"
          />
        </svg>
        <span className="spark__label">{busy ? 'Rewriting…' : 'Dual-Lang'}</span>
      </button>

      {open && (
        <ul className="spark__menu" role="listbox" aria-label="Rewrite story in language">
          <li className="spark__menu-title">Rewrite this story in…</li>
          {LANGUAGES.map((option) => {
            const isCurrent = option.value === currentLanguage;
            return (
              <li key={option.value}>
                <button
                  type="button"
                  role="option"
                  aria-selected={isCurrent}
                  className={`spark__menu-item${isCurrent ? ' spark__menu-item--current' : ''}`}
                  disabled={isCurrent}
                  onClick={() => {
                    setOpen(false);
                    onTranslate(option.value);
                  }}
                >
                  <span aria-hidden="true">{option.flag}</span> {option.label}
                  <span className="spark__native">{option.nativeName}</span>
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
