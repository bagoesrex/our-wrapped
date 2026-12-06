import type { CSSProperties } from 'react';
import { QUIZ_OPTIONS } from '../../data/wrappedData';
import type { QuizAnswerKey } from '../../types';

interface Slide2QuizProps {
  isActive: boolean;
  isExitLeft: boolean;
  selectedAnswer: QuizAnswerKey | null;
  onSelectAnswer: (key: QuizAnswerKey) => void;
}

type ParallaxStyle = CSSProperties & { '--depth'?: number };

export function Slide2Quiz({
  isActive,
  isExitLeft,
  selectedAnswer,
  onSelectAnswer,
}: Slide2QuizProps) {
  const verdict =
    QUIZ_OPTIONS.find((option) => option.key === selectedAnswer)?.verdict ?? '';

  const ticketStyle: ParallaxStyle = {
    bottom: '86px',
    right: '-10px',
    opacity: 0.24,
    '--depth': 1.3,
  };

  return (
    <section
      className={`slide s2${isActive ? ' active' : ''}${isExitLeft ? ' exit-left' : ''}`}
      data-slide="2"
      aria-hidden={!isActive}
      inert={!isActive}
    >
      <svg
        className="parallax-asset"
        style={ticketStyle}
        width="120"
        height="68"
        viewBox="0 0 116 64"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M4 8H112V24C106 24 106 40 112 40V56H4V40C10 40 10 24 4 24V8Z"
          stroke="#fff"
          strokeWidth="2.5"
        />
        <line
          x1="34"
          y1="8"
          x2="34"
          y2="56"
          stroke="#fff"
          strokeWidth="1.5"
          strokeDasharray="4 4"
        />
      </svg>

      <div className="slide-content">
        <div className="eyebrow k-item k-d1" style={{ color: 'var(--lime)' }}>
          MINI QUIZ
        </div>
        <h2 className="display-title k-item k-d2" style={{ fontSize: '32px' }}>
          Kalimat apa yang paling sering kamu ucapin?
        </h2>

        <div className="quiz-options k-item k-d3" id="quizOptions">
          {QUIZ_OPTIONS.map((option) => {
            const isChosen = selectedAnswer === option.key;
            return (
              <button
                key={option.key}
                type="button"
                className={`quiz-btn${isChosen ? ' chosen' : ''}`}
                data-ans={option.key}
                aria-pressed={isChosen}
                onClick={() => onSelectAnswer(option.key)}
              >
                <span className="quiz-key">{option.key}</span>
                <span>{option.text}</span>
              </button>
            );
          })}
        </div>

        <div
          className={`quiz-verdict${verdict ? ' show' : ''}`}
          id="quizVerdict"
          aria-live="polite"
        >
          {verdict}
        </div>
      </div>
    </section>
  );
}
