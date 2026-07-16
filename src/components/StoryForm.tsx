import { useMemo, useState, type FormEvent } from 'react';
import {
  AGE_GROUPS,
  CUSTOM_OPTION,
  LANGUAGES,
  STORY_MORALS,
  STORY_SETTINGS,
} from '../constants';
import type { AgeGroup, Language, StoryParams } from '../types';
import { useToast } from './Toast';

interface StoryFormProps {
  busy: boolean;
  onWeave: (params: StoryParams) => void;
}

export default function StoryForm({ busy, onWeave }: StoryFormProps) {
  const { showToast } = useToast();

  const [childName, setChildName] = useState('');
  const [ageGroup, setAgeGroup] = useState<AgeGroup>('6-8 years');
  const [settingChoice, setSettingChoice] = useState(STORY_SETTINGS[0].value);
  const [customSetting, setCustomSetting] = useState('');
  const [moralChoice, setMoralChoice] = useState(STORY_MORALS[0].value);
  const [customMoral, setCustomMoral] = useState('');
  const [language, setLanguage] = useState<Language>('Swahili');

  const ageSubtext = useMemo(
    () => AGE_GROUPS.find((group) => group.value === ageGroup)?.subtext ?? '',
    [ageGroup],
  );

  const settingIsCustom = settingChoice === CUSTOM_OPTION;
  const moralIsCustom = moralChoice === CUSTOM_OPTION;

  function handleSubmit(event: FormEvent) {
    event.preventDefault();

    const name = childName.trim();
    if (!name) {
      showToast('Every hero needs a name — please enter the child’s name.', 'error');
      return;
    }
    const setting = settingIsCustom ? customSetting.trim() : settingChoice;
    if (!setting) {
      showToast('Please describe your own story setting first.', 'error');
      return;
    }
    const moral = moralIsCustom ? customMoral.trim() : moralChoice;
    if (!moral) {
      showToast('Please write your own moral or wisdom lesson first.', 'error');
      return;
    }

    onWeave({ childName: name, ageGroup, setting, moral, language });
  }

  return (
    <form className="story-form" onSubmit={handleSubmit}>
      <div className="field">
        <label className="field__label" htmlFor="child-name">
          Child&rsquo;s Name
        </label>
        <input
          id="child-name"
          className="field__input"
          type="text"
          value={childName}
          maxLength={40}
          placeholder="e.g. Amina, Kato, Liya…"
          onChange={(event) => setChildName(event.target.value)}
          disabled={busy}
        />
      </div>

      <div className="field">
        <span className="field__label">Age Group</span>
        <div className="age-chips" role="radiogroup" aria-label="Age group">
          {AGE_GROUPS.map((group) => (
            <button
              key={group.value}
              type="button"
              role="radio"
              aria-checked={ageGroup === group.value}
              className={`age-chip${ageGroup === group.value ? ' age-chip--active' : ''}`}
              onClick={() => setAgeGroup(group.value)}
              disabled={busy}
            >
              {group.label}
            </button>
          ))}
        </div>
        <p className="age-subtext" key={ageGroup}>
          {ageSubtext}
        </p>
      </div>

      <div className="field">
        <label className="field__label" htmlFor="setting-select">
          Story Setting
        </label>
        <select
          id="setting-select"
          className="field__input field__select"
          value={settingChoice}
          onChange={(event) => setSettingChoice(event.target.value)}
          disabled={busy}
        >
          {STORY_SETTINGS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        {settingIsCustom && (
          <textarea
            className="field__input field__textarea expandable"
            rows={3}
            value={customSetting}
            placeholder="Describe your own magical East African setting…"
            onChange={(event) => setCustomSetting(event.target.value)}
            disabled={busy}
          />
        )}
      </div>

      <div className="field">
        <label className="field__label" htmlFor="moral-select">
          Moral / Wisdom Lesson
        </label>
        <select
          id="moral-select"
          className="field__input field__select"
          value={moralChoice}
          onChange={(event) => setMoralChoice(event.target.value)}
          disabled={busy}
        >
          {STORY_MORALS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        {moralIsCustom && (
          <input
            className="field__input expandable"
            type="text"
            value={customMoral}
            placeholder="Write the wisdom this story should carry…"
            onChange={(event) => setCustomMoral(event.target.value)}
            disabled={busy}
          />
        )}
      </div>

      <div className="field">
        <label className="field__label" htmlFor="language-select">
          Story Language
        </label>
        <select
          id="language-select"
          className="field__input field__select"
          value={language}
          onChange={(event) => setLanguage(event.target.value as Language)}
          disabled={busy}
        >
          {LANGUAGES.map((option) => (
            <option key={option.value} value={option.value}>
              {option.flag} {option.label} · {option.nativeName}
            </option>
          ))}
        </select>
      </div>

      <button className="weave-button" type="submit" disabled={busy}>
        {busy ? (
          <>
            <span className="weave-button__spinner" aria-hidden="true" /> Weaving your
            tale…
          </>
        ) : (
          '🪘 Weave the Story'
        )}
      </button>
    </form>
  );
}
