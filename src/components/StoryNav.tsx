interface StoryNavProps {
  currentSlide: number;
  totalSlides: number;
  hiddenUi: boolean;
  onPrev: () => void;
  onNext: () => void;
}

export function StoryNav({
  currentSlide,
  totalSlides,
  hiddenUi,
  onPrev,
  onNext,
}: StoryNavProps) {
  const isFirst = currentSlide === 0;
  const isLast = currentSlide === totalSlides - 1;

  return (
    <>
      <footer
        className={`story-nav${hiddenUi ? ' hidden-ui' : ''}`}
        id="storyNav"
        aria-hidden={hiddenUi}
        inert={hiddenUi}
      >
        <button
          type="button"
          className="nav-btn"
          id="prevBtn"
          aria-label="Slide sebelumnya"
          disabled={isFirst}
          onClick={onPrev}
        >
          ←
        </button>
        <span className="slide-indicator" id="slideIndicator">
          {currentSlide + 1} / {totalSlides}
        </span>
        <button
          type="button"
          className="nav-btn"
          id="nextBtn"
          disabled={isLast}
          onClick={onNext}
        >
          {isLast ? 'SELESAI ✓' : 'LANJUT →'}
        </button>
      </footer>

      <div
        className={`ss-toast${hiddenUi ? ' show' : ''}`}
        id="ssToast"
        role="status"
        aria-live="polite"
      >
        Ketuk layar untuk menampilkan tombol lagi
      </div>
    </>
  );
}
