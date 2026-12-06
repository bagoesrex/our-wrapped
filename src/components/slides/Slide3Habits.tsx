import type { CSSProperties } from 'react';
import { TOP_HABITS } from '../../data/wrappedData';
import type { HabitItem } from '../../types';

interface Slide3HabitsProps {
  isActive: boolean;
  isExitLeft: boolean;
}

type ParallaxStyle = CSSProperties & { '--depth'?: number };

function renderHabitIcon(iconKey: HabitItem['iconKey']) {
  switch (iconKey) {
    case 'noodle':
      return (
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#d2ff4d"
          strokeWidth="2"
        >
          <path d="M3 12h18" />
          <path d="M5 12a7 7 0 0 0 14 0" />
          <path d="M8 7l2-3M14 7l2-3" />
        </svg>
      );
    case 'moon':
      return (
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#d2ff4d"
          strokeWidth="2"
        >
          <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
        </svg>
      );
    case 'camera':
      return (
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#d2ff4d"
          strokeWidth="2"
        >
          <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
          <circle cx="12" cy="13" r="4" />
        </svg>
      );
    case 'chat':
      return (
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#d2ff4d"
          strokeWidth="2"
        >
          <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
        </svg>
      );
    case 'play':
      return (
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#d2ff4d"
          strokeWidth="2"
        >
          <polygon points="5 3 19 12 5 21 5 3" />
        </svg>
      );
  }
}

export function Slide3Habits({ isActive, isExitLeft }: Slide3HabitsProps) {
  const cassetteStyle: ParallaxStyle = {
    top: '128px',
    right: '16px',
    opacity: 0.22,
    '--depth': 1.2,
  };

  return (
    <section
      className={`slide s3${isActive ? ' active' : ''}${isExitLeft ? ' exit-left' : ''}`}
      data-slide="3"
      aria-hidden={!isActive}
      inert={!isActive}
    >
      <div className="marquee-band s3-marquee" aria-hidden="true">
        <div className="marquee-track">
          <span>
            TOP 5 KEBIASAAN ✦ NO. 1 TERSERAH ✦ MIE AYAM ✦ DEEP TALK JAM 1 PAGI ✦
          </span>
          <span>
            TOP 5 KEBIASAAN ✦ NO. 1 TERSERAH ✦ MIE AYAM ✦ DEEP TALK JAM 1 PAGI ✦
          </span>
        </div>
      </div>

      <svg
        className="parallax-asset"
        style={cassetteStyle}
        width="94"
        height="60"
        viewBox="0 0 94 60"
        fill="none"
        aria-hidden="true"
      >
        <rect
          x="2"
          y="2"
          width="90"
          height="56"
          rx="8"
          stroke="#d2ff4d"
          strokeWidth="2"
        />
        <rect
          x="14"
          y="12"
          width="66"
          height="24"
          rx="4"
          stroke="#d2ff4d"
          strokeWidth="1.5"
        />
        <circle cx="32" cy="24" r="6" stroke="#d2ff4d" strokeWidth="1.5" />
        <circle cx="62" cy="24" r="6" stroke="#d2ff4d" strokeWidth="1.5" />
        <path d="M22 58L28 46H66L72 58" stroke="#d2ff4d" strokeWidth="1.5" />
      </svg>

      <div className="slide-content">
        <div className="eyebrow k-item k-d1" style={{ color: 'var(--lime)' }}>
          TOP 5 KEBIASAAN
        </div>
        <h2 className="display-title k-item k-d2" style={{ fontSize: '32px' }}>
          Yang paling bikin kangen.
        </h2>

        <div className="top5-list">
          {TOP_HABITS.map((habit, idx) => (
            <div key={habit.rank} className={`top5-row k-item k-d${idx + 1}`}>
              <span className="top5-rank">{habit.rank}</span>
              <div className="top5-info">
                <div className="top5-title">{habit.title}</div>
                <div className="top5-sub">{habit.sub}</div>
              </div>
              <div className="top5-icon-box" aria-hidden="true">
                {renderHabitIcon(habit.iconKey)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
