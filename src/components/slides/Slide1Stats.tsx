import { useEffect, useRef, useState } from 'react';
import { STATS_ITEMS } from '../../data/wrappedData';

interface Slide1StatsProps {
  isActive: boolean;
  isExitLeft: boolean;
  animateTrigger: number;
}

const ZERO_VALUES = STATS_ITEMS.map(() => 0);
const COUNT_DURATION_MS = 1100;

function formatStatValue(value: number, target: number): string {
  return target >= 1000 ? value.toLocaleString('id-ID') : String(value);
}

function renderStatIcon(id: string) {
  switch (id) {
    case 'days':
      return (
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#d2ff4d"
          strokeWidth="2.2"
        >
          <rect x="3" y="4" width="18" height="18" rx="3" />
          <path d="M16 2v4M8 2v4M3 10h18" />
        </svg>
      );
    case 'hours':
      return (
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#f7bd4f"
          strokeWidth="2.2"
        >
          <circle cx="12" cy="12" r="9" />
          <path d="M12 7v5l3 2" />
        </svg>
      );
    case 'food':
      return (
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#ff5747"
          strokeWidth="2.2"
        >
          <path d="M17 8h1a4 4 0 0 1 0 8h-1" />
          <path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z" />
        </svg>
      );
    default:
      return (
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#fff"
          strokeWidth="2.2"
        >
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
        </svg>
      );
  }
}

export function Slide1Stats({
  isActive,
  isExitLeft,
  animateTrigger,
}: Slide1StatsProps) {
  const [counterState, setCounterState] = useState<{
    trigger: number;
    values: number[];
  }>({
    trigger: 0,
    values: ZERO_VALUES,
  });
  const completedTriggerRef = useRef(0);

  useEffect(() => {
    if (animateTrigger === 0) {
      completedTriggerRef.current = 0;
      return;
    }

    if (!isActive || completedTriggerRef.current === animateTrigger) {
      return;
    }

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let rafId = 0;
    const startTime = performance.now();

    const step = (now: number) => {
      if (prefersReducedMotion) {
        completedTriggerRef.current = animateTrigger;
        setCounterState({
          trigger: animateTrigger,
          values: STATS_ITEMS.map((item) => item.count),
        });
        return;
      }

      const progress = Math.min(1, (now - startTime) / COUNT_DURATION_MS);
      const eased = 1 - Math.pow(1 - progress, 3);
      const nextValues = STATS_ITEMS.map((item) =>
        Math.round(item.count * eased),
      );

      setCounterState({
        trigger: animateTrigger,
        values: nextValues,
      });

      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      } else {
        completedTriggerRef.current = animateTrigger;
      }
    };

    rafId = requestAnimationFrame(step);

    return () => {
      cancelAnimationFrame(rafId);
    };
  }, [isActive, animateTrigger]);

  const shownValues =
    animateTrigger > 0 && counterState.trigger === animateTrigger
      ? counterState.values
      : ZERO_VALUES;

  return (
    <section
      className={`slide s1${isActive ? ' active' : ''}${isExitLeft ? ' exit-left' : ''}`}
      data-slide="1"
      aria-hidden={!isActive}
      inert={!isActive}
    >
      <div className="marquee-band s1-marquee" aria-hidden="true">
        <div className="marquee-track">
          <span>
            365 HARI • 8.760 JAM • 47× BINGUNG MAKAN • 128× OTW • STATISTIK KITA •
          </span>
          <span>
            365 HARI • 8.760 JAM • 47× BINGUNG MAKAN • 128× OTW • STATISTIK KITA •
          </span>
        </div>
      </div>

      <div className="slide-content">
        <div className="eyebrow k-item k-d1" style={{ color: 'var(--lime)' }}>
          STATISTIK KITA
        </div>
        <h2 className="display-title k-item k-d2" style={{ fontSize: '34px' }}>
          Angka yang nggak bisa bohong.
        </h2>

        <div className="stat-grid">
          {STATS_ITEMS.map((item, idx) => {
            const accentClass = item.accent ? ` accent-${item.accent}` : '';
            const delayClass = `k-d${idx + 2}`;
            return (
              <div
                key={item.id}
                className={`stat-card${accentClass} k-item ${delayClass}`}
              >
                <div className="stat-badge-icon" aria-hidden="true">
                  {renderStatIcon(item.id)}
                </div>
                <div className="stat-num" data-count={item.count}>
                  {formatStatValue(shownValues[idx] ?? 0, item.count)}
                </div>
                <div className="stat-label">{item.label}</div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
