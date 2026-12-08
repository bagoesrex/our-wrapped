import { useEffect, useRef, useState } from 'react';
import type { CSSProperties, KeyboardEvent } from 'react';
import { INTRO_BG_IMAGE } from '../../data/wrappedData';

interface Slide0IntroProps {
  isActive: boolean;
  isExitLeft: boolean;
  onStart: () => void;
  onVinylClick: () => void;
}

type ParallaxStyle = CSSProperties & { '--depth'?: number };

export function Slide0Intro({
  isActive,
  isExitLeft,
  onStart,
  onVinylClick,
}: Slide0IntroProps) {
  const [vinylRot, setVinylRot] = useState(0);
  const [vinylPop, setVinylPop] = useState(false);
  const popTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (popTimerRef.current !== null) {
        window.clearTimeout(popTimerRef.current);
      }
    };
  }, []);

  const handleVinylTrigger = () => {
    onVinylClick();
    setVinylRot((prev) => prev + 180);
    setVinylPop(true);
    if (popTimerRef.current !== null) {
      window.clearTimeout(popTimerRef.current);
    }
    popTimerRef.current = window.setTimeout(() => {
      setVinylPop(false);
      popTimerRef.current = null;
    }, 200);
  };

  const handleVinylKeyDown = (e: KeyboardEvent<SVGSVGElement>) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleVinylTrigger();
    }
  };

  const vinylStyle: ParallaxStyle = {
    top: '156px',
    left: '22px',
    '--depth': 1.1,
    pointerEvents: 'auto',
    transform:
      vinylRot > 0 || vinylPop
        ? `translate3d(calc(var(--mx) * 1.1), calc(var(--my) * 1.1), 0) rotate(${vinylRot}deg) scale(${vinylPop ? 1.12 : 1})`
        : undefined,
  };

  return (
    <section
      className={`slide s0${isActive ? ' active' : ''}${isExitLeft ? ' exit-left' : ''}`}
      data-slide="0"
      aria-hidden={!isActive}
      inert={!isActive}
    >
      <img
        className="s0-bg-img"
        src={INTRO_BG_IMAGE}
        alt=""
        fetchPriority="high"
      />
      <div className="s0-vignette" />

      <div className="marquee-band intro-marquee-top" aria-hidden="true">
        <div className="marquee-track">
          <span>
            OUR WRAPPED 2026 ✦ UNTUK TOLE ✦ 365 HARI KENANGAN ✦ SIAP DIBUKA ✦
          </span>
          <span>
            OUR WRAPPED 2026 ✦ UNTUK TOLE ✦ 365 HARI KENANGAN ✦ SIAP DIBUKA ✦
          </span>
        </div>
      </div>

      <div className="marquee-band reverse intro-marquee-bot" aria-hidden="true">
        <div className="marquee-track">
          <span>
            GIFTKUY EDITION ✦ REKAP SPESIAL KITA ✦ PUTAR SUARA ✦ TAP UNTUK MULAI ✦
          </span>
          <span>
            GIFTKUY EDITION ✦ REKAP SPESIAL KITA ✦ PUTAR SUARA ✦ TAP UNTUK MULAI ✦
          </span>
        </div>
      </div>

      <svg
        className="interactive-sticker parallax-asset"
        id="introVinyl"
        style={vinylStyle}
        width="58"
        height="58"
        viewBox="0 0 64 64"
        fill="none"
        role="button"
        tabIndex={0}
        aria-label="Stiker piringan hitam"
        onClick={handleVinylTrigger}
        onKeyDown={handleVinylKeyDown}
      >
        <circle
          cx="32"
          cy="32"
          r="29"
          fill="#18181b"
          stroke="#d2ff4d"
          strokeWidth="2.5"
        />
        <circle
          cx="32"
          cy="32"
          r="19"
          stroke="#d2ff4d"
          strokeWidth="1"
          strokeDasharray="4 4"
        />
        <circle cx="32" cy="32" r="9" fill="#ff5747" />
        <circle cx="32" cy="32" r="2.5" fill="#18181b" />
      </svg>

      <div className="slide-content">
        <div className="intro-hero-card k-item k-d1">
          <div className="suspense-kicker k-item k-d1">● SIAP MELIHATNYA?</div>
          <h1 className="intro-title k-item k-d2">
            Our Wrapped
            <br />
            <span className="year-pop">2026</span>
            <span className="here-line">is here.</span>
          </h1>
          <p className="intro-sub k-item k-d3">
            365 hari penuh tawa, kebiasaan unik, dan momen yang diam-diam aku
            simpan khusus untuk <strong>Tole</strong>.
          </p>
          <button
            type="button"
            className="intro-cta k-item k-d4"
            id="startBtn"
            onClick={onStart}
          >
            <span>BUKA SEKARANG</span>
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M5 12h14" />
              <path d="m12 5 7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
