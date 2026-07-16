import { useEffect, useRef, useState, type ChangeEvent } from 'react';

interface CassettePlayerProps {
  /** Object URL of the WAV compiled from the dual-speaker TTS response. */
  audioUrl: string;
  title: string;
}

function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds)) return '0:00';
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60)
    .toString()
    .padStart(2, '0');
  return `${mins}:${secs}`;
}

/**
 * A vintage cassette tape player. The reels spin while the tape plays and the
 * timeline scrubber stays live in both directions (drag to seek, plays along).
 */
export default function CassettePlayer({ audioUrl, title }: CassettePlayerProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  useEffect(() => {
    const audio = new Audio(audioUrl);
    audioRef.current = audio;

    const onLoaded = () => setDuration(audio.duration);
    const onTime = () => setCurrentTime(audio.currentTime);
    const onEnded = () => {
      setPlaying(false);
      setCurrentTime(0);
      audio.currentTime = 0;
    };

    audio.addEventListener('loadedmetadata', onLoaded);
    audio.addEventListener('timeupdate', onTime);
    audio.addEventListener('ended', onEnded);

    return () => {
      audio.pause();
      audio.removeEventListener('loadedmetadata', onLoaded);
      audio.removeEventListener('timeupdate', onTime);
      audio.removeEventListener('ended', onEnded);
      audioRef.current = null;
    };
  }, [audioUrl]);

  function togglePlayback() {
    const audio = audioRef.current;
    if (!audio) return;
    if (playing) {
      audio.pause();
      setPlaying(false);
    } else {
      void audio.play().then(() => setPlaying(true));
    }
  }

  function handleScrub(event: ChangeEvent<HTMLInputElement>) {
    const audio = audioRef.current;
    if (!audio || !Number.isFinite(duration) || duration === 0) return;
    const next = (Number(event.target.value) / 100) * duration;
    audio.currentTime = next;
    setCurrentTime(next);
  }

  const progress = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <div className="cassette">
      <div className="cassette__shell">
        <div className="cassette__label">
          <span className="cassette__brand">HADITHI · Side A</span>
          <span className="cassette__title">{title}</span>
        </div>
        <div className="cassette__window">
          <Reel spinning={playing} />
          <div className="cassette__tape" />
          <Reel spinning={playing} />
        </div>
        <div className="cassette__screws" aria-hidden="true">
          <span /> <span /> <span /> <span />
        </div>
      </div>

      <div className="cassette__controls">
        <button
          type="button"
          className="cassette__play"
          onClick={togglePlayback}
          aria-label={playing ? 'Pause narration' : 'Play narration'}
        >
          {playing ? '⏸' : '▶'}
        </button>
        <span className="cassette__time">{formatTime(currentTime)}</span>
        <input
          className="cassette__scrubber"
          type="range"
          min={0}
          max={100}
          step={0.1}
          value={progress}
          onChange={handleScrub}
          aria-label="Narration timeline"
          style={{ '--progress': `${progress}%` } as React.CSSProperties}
        />
        <span className="cassette__time">{formatTime(duration)}</span>
      </div>
    </div>
  );
}

function Reel({ spinning }: { spinning: boolean }) {
  return (
    <div className={`reel${spinning ? ' reel--spinning' : ''}`} aria-hidden="true">
      <div className="reel__hub">
        <span /> <span /> <span />
      </div>
    </div>
  );
}
