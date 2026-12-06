interface StoryChromeProps {
  currentSlide: number;
  totalSlides: number;
  soundEnabled: boolean;
  hiddenUi: boolean;
  onToggleSound: () => void;
}

export function StoryChrome({
  currentSlide,
  totalSlides,
  soundEnabled,
  hiddenUi,
  onToggleSound,
}: StoryChromeProps) {
  return (
    <header
      className={`story-chrome${hiddenUi ? ' hidden-ui' : ''}`}
      id="storyChrome"
      aria-hidden={hiddenUi}
      inert={hiddenUi}
    >
      <div className="progress-segments" id="progressSegments">
        {Array.from({ length: totalSlides }, (_, idx) => {
          const segClass = [
            'seg-track',
            idx < currentSlide ? 'done' : '',
            idx === currentSlide ? 'active' : '',
          ]
            .filter(Boolean)
            .join(' ');
          return (
            <div key={idx} className={segClass}>
              <div className="seg-fill" />
            </div>
          );
        })}
      </div>

      <div className="chrome-row">
        <div className="brand-pill">
          <span className="brand-dot" />
          <span>OUR WRAPPED • 2026</span>
        </div>
        <button
          type="button"
          className={`sound-btn${soundEnabled ? '' : ' muted'}`}
          id="soundToggle"
          aria-pressed={soundEnabled}
          onClick={onToggleSound}
        >
          <span>♪</span>
          <span id="soundLabel">{soundEnabled ? 'SUARA ON' : 'SUARA OFF'}</span>
        </button>
      </div>
    </header>
  );
}
