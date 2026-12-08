import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from 'react';
import type { PointerEvent } from 'react';
import {
  playIntroDropSfx,
  playQuizPopSfx,
  playSlideSwipeSfx,
  warmupAudio,
} from './audio/soundEffects';
import { ContinuityLayer } from './components/ContinuityLayer';
import { StoryChrome } from './components/StoryChrome';
import { StoryNav } from './components/StoryNav';
import { Slide0Intro } from './components/slides/Slide0Intro';
import { Slide1Stats } from './components/slides/Slide1Stats';
import { Slide2Quiz } from './components/slides/Slide2Quiz';
import { Slide3Habits } from './components/slides/Slide3Habits';
import { Slide4Album } from './components/slides/Slide4Album';
import { Slide5Soundtrack } from './components/slides/Slide5Soundtrack';
import { Slide6Letter } from './components/slides/Slide6Letter';
import { Slide7Poster } from './components/slides/Slide7Poster';
import {
  ALBUM_MEMORIES,
  TOTAL_SLIDES,
  WIPE_COLORS,
} from './data/wrappedData';
import type { PosterTheme, QuizAnswerKey } from './types';
import { computeStageLayout } from './utils/stageLayout';

const DESIGN_W = 460;
const DESIGN_H = 840;

interface WipeState {
  key: number;
  dir: 1 | -1;
  color: string;
}

export default function App() {
  const stageRef = useRef<HTMLElement | null>(null);
  const statsSeqRef = useRef(0);

  const [currentSlide, setCurrentSlide] = useState(0);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [selectedQuizAnswer, setSelectedQuizAnswer] =
    useState<QuizAnswerKey | null>(null);
  const [albumActiveIdx, setAlbumActiveIdx] = useState(0);
  const [posterTheme, setPosterTheme] = useState<PosterTheme>('theme-lime');
  const [screenshotMode, setScreenshotMode] = useState(false);
  const [statsRunId, setStatsRunId] = useState(0);
  const [wipeState, setWipeState] = useState<WipeState>({
    key: 0,
    dir: 1,
    color: WIPE_COLORS[0] ?? '#d2ff4d',
  });

  useLayoutEffect(() => {
    const updateStageScale = () => {
      const stageEl = stageRef.current;
      if (!stageEl) return;
      const vw = window.visualViewport
        ? window.visualViewport.width
        : window.innerWidth;
      const vh = window.visualViewport
        ? window.visualViewport.height
        : window.innerHeight;
      const layout = computeStageLayout(vw, vh, DESIGN_W, DESIGN_H);
      stageEl.style.height = `${layout.height.toFixed(2)}px`;
      stageEl.style.transform = `scale(${layout.scale.toFixed(6)})`;
      stageEl.style.borderRadius = layout.borderRadius;
    };

    updateStageScale();
    window.addEventListener('resize', updateStageScale);
    window.addEventListener('orientationchange', updateStageScale);
    const visualViewport = window.visualViewport;
    visualViewport?.addEventListener('resize', updateStageScale);

    return () => {
      window.removeEventListener('resize', updateStageScale);
      window.removeEventListener('orientationchange', updateStageScale);
      visualViewport?.removeEventListener('resize', updateStageScale);
    };
  }, []);

  const goToSlide = useCallback(
    (targetIdx: number, withWipe: boolean) => {
      const clamped = Math.max(0, Math.min(TOTAL_SLIDES - 1, targetIdx));
      if (withWipe && clamped !== currentSlide) {
        const dir: 1 | -1 = clamped >= currentSlide ? 1 : -1;
        const color = WIPE_COLORS[clamped] ?? '#d2ff4d';
        setWipeState((prev) => ({ key: prev.key + 1, dir, color }));
      }
      setCurrentSlide(clamped);
      if (clamped === 1 && statsRunId === 0) {
        statsSeqRef.current += 1;
        setStatsRunId(statsSeqRef.current);
      }
    },
    [currentSlide, statsRunId],
  );

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (screenshotMode) {
        if (
          e.metaKey ||
          e.ctrlKey ||
          e.altKey ||
          ['Shift', 'Control', 'Alt', 'Meta', 'PrintScreen'].includes(e.key)
        ) {
          return;
        }
        e.preventDefault();
        setScreenshotMode(false);
        return;
      }
      if (e.metaKey || e.ctrlKey || e.altKey) {
        return;
      }
      if (e.key === 'ArrowRight') {
        if (currentSlide < TOTAL_SLIDES - 1) {
          e.preventDefault();
          warmupAudio();
          playSlideSwipeSfx(soundEnabled, currentSlide + 1);
          goToSlide(currentSlide + 1, true);
        }
      } else if (e.key === 'ArrowLeft') {
        if (currentSlide > 0) {
          e.preventDefault();
          warmupAudio();
          playSlideSwipeSfx(soundEnabled, currentSlide - 1);
          goToSlide(currentSlide - 1, true);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [currentSlide, goToSlide, screenshotMode, soundEnabled]);

  const handlePointerMove = (e: PointerEvent<HTMLElement>) => {
    const stageEl = stageRef.current;
    if (!stageEl) return;
    const rect = stageEl.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    stageEl.style.setProperty('--mx', `${(nx * 12).toFixed(1)}px`);
    stageEl.style.setProperty('--my', `${(ny * 12).toFixed(1)}px`);
  };

  const handlePointerLeave = () => {
    const stageEl = stageRef.current;
    if (!stageEl) return;
    stageEl.style.setProperty('--mx', '0px');
    stageEl.style.setProperty('--my', '0px');
  };

  const handleStageClick = () => {
    if (screenshotMode) {
      setScreenshotMode(false);
    }
  };

  const handleStart = () => {
    warmupAudio();
    playIntroDropSfx(soundEnabled);
    goToSlide(1, true);
  };

  const handleVinylClick = () => {
    warmupAudio();
    playQuizPopSfx(soundEnabled);
  };

  const handlePrev = () => {
    if (currentSlide > 0) {
      warmupAudio();
      playSlideSwipeSfx(soundEnabled, currentSlide - 1);
      goToSlide(currentSlide - 1, true);
    }
  };

  const handleNext = () => {
    if (currentSlide < TOTAL_SLIDES - 1) {
      warmupAudio();
      playSlideSwipeSfx(soundEnabled, currentSlide + 1);
      goToSlide(currentSlide + 1, true);
    }
  };

  const handleToggleSound = () => {
    const nextEnabled = !soundEnabled;
    setSoundEnabled(nextEnabled);
    if (nextEnabled) {
      warmupAudio();
      playQuizPopSfx(true);
    }
  };

  const handleSelectQuizAnswer = (key: QuizAnswerKey) => {
    warmupAudio();
    playQuizPopSfx(soundEnabled);
    setSelectedQuizAnswer(key);
  };

  const handleCycleAlbumPhoto = () => {
    warmupAudio();
    playQuizPopSfx(soundEnabled);
    setAlbumActiveIdx((prev) => (prev + 1) % ALBUM_MEMORIES.length);
  };

  const handleSelectAlbumPhoto = (idx: number) => {
    const total = ALBUM_MEMORIES.length;
    warmupAudio();
    playQuizPopSfx(soundEnabled);
    setAlbumActiveIdx(((idx % total) + total) % total);
  };

  const handleSelectTheme = (theme: PosterTheme) => {
    warmupAudio();
    playQuizPopSfx(soundEnabled);
    setPosterTheme(theme);
  };

  const handleEnterScreenshotMode = () => {
    warmupAudio();
    playQuizPopSfx(soundEnabled);
    setScreenshotMode(true);
  };

  const handleReplay = () => {
    warmupAudio();
    playSlideSwipeSfx(soundEnabled, 0);
    setStatsRunId(0);
    setAlbumActiveIdx(0);
    setSelectedQuizAnswer(null);
    setScreenshotMode(false);
    goToSlide(0, true);
  };

  return (
    <div id="viewport-lock">
      <main
        ref={stageRef}
        id="stage"
        data-scene={currentSlide}
        aria-label="Our Wrapped 2026 Giftkuy"
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        onClick={handleStageClick}
      >
        <ContinuityLayer
          wipeKey={wipeState.key}
          wipeDir={wipeState.dir}
          wipeColor={wipeState.color}
        />

        <StoryChrome
          currentSlide={currentSlide}
          totalSlides={TOTAL_SLIDES}
          soundEnabled={soundEnabled}
          hiddenUi={screenshotMode}
          onToggleSound={handleToggleSound}
        />

        <div className="slides-wrap" id="slidesWrap">
          <Slide0Intro
            isActive={currentSlide === 0}
            isExitLeft={currentSlide > 0}
            onStart={handleStart}
            onVinylClick={handleVinylClick}
          />
          <Slide1Stats
            isActive={currentSlide === 1}
            isExitLeft={currentSlide > 1}
            animateTrigger={statsRunId}
          />
          <Slide2Quiz
            isActive={currentSlide === 2}
            isExitLeft={currentSlide > 2}
            selectedAnswer={selectedQuizAnswer}
            onSelectAnswer={handleSelectQuizAnswer}
          />
          <Slide3Habits
            isActive={currentSlide === 3}
            isExitLeft={currentSlide > 3}
          />
          <Slide4Album
            isActive={currentSlide === 4}
            isExitLeft={currentSlide > 4}
            activePhotoIdx={albumActiveIdx}
            onCyclePhoto={handleCycleAlbumPhoto}
            onSelectPhoto={handleSelectAlbumPhoto}
          />
          <Slide5Soundtrack
            isActive={currentSlide === 5}
            isExitLeft={currentSlide > 5}
          />
          <Slide6Letter
            isActive={currentSlide === 6}
            isExitLeft={currentSlide > 6}
          />
          <Slide7Poster
            isActive={currentSlide === 7}
            isExitLeft={currentSlide > 7}
            activeTheme={posterTheme}
            screenshotMode={screenshotMode}
            onSelectTheme={handleSelectTheme}
            onEnterScreenshotMode={handleEnterScreenshotMode}
            onReplay={handleReplay}
          />
        </div>

        <StoryNav
          currentSlide={currentSlide}
          totalSlides={TOTAL_SLIDES}
          hiddenUi={screenshotMode}
          onPrev={handlePrev}
          onNext={handleNext}
        />
      </main>
    </div>
  );
}
