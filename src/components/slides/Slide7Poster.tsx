import { THEME_SWATCHES } from '../../data/wrappedData';
import type { PosterTheme } from '../../types';

interface Slide7PosterProps {
  isActive: boolean;
  isExitLeft: boolean;
  activeTheme: PosterTheme;
  screenshotMode: boolean;
  onSelectTheme: (theme: PosterTheme) => void;
  onEnterScreenshotMode: () => void;
  onReplay: () => void;
}

export function Slide7Poster({
  isActive,
  isExitLeft,
  activeTheme,
  screenshotMode,
  onSelectTheme,
  onEnterScreenshotMode,
  onReplay,
}: Slide7PosterProps) {
  return (
    <section
      className={`slide s7${isActive ? ' active' : ''}${isExitLeft ? ' exit-left' : ''}`}
      data-slide="7"
      aria-hidden={!isActive}
      inert={!isActive}
    >
      <div
        className="marquee-band s7-marquee"
        id="s7Marquee"
        aria-hidden="true"
        style={{ opacity: screenshotMode ? 0 : 1 }}
      >
        <div className="marquee-track">
          <span>
            OUR WRAPPED 2026 • DARI AKU 💛 • SHARE YOUR STORY • 365 HARI •
          </span>
          <span>
            OUR WRAPPED 2026 • DARI AKU 💛 • SHARE YOUR STORY • 365 HARI •
          </span>
        </div>
      </div>

      <div className="slide-content">
        <div
          className={`wrapped-poster ${activeTheme} k-item k-d1`}
          id="wrappedPoster"
        >
          <span className="reg-mark tl">+</span>
          <span className="reg-mark tr">+</span>

          <svg
            className="poster-abs-star"
            width="42"
            height="42"
            viewBox="0 0 52 52"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M26 2L31 19L48 16L35 28L46 42L29 36L26 50L23 36L6 42L17 28L4 16L21 19L26 2Z"
              fill="#ff5747"
              stroke="#141517"
              strokeWidth="1.8"
            />
          </svg>

          <svg
            className="poster-abs-vinyl"
            width="118"
            height="118"
            viewBox="0 0 120 120"
            fill="none"
            aria-hidden="true"
          >
            <circle
              cx="60"
              cy="60"
              r="54"
              stroke="currentColor"
              strokeWidth="3"
            />
            <circle
              cx="60"
              cy="60"
              r="38"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeDasharray="5 5"
            />
            <circle
              cx="60"
              cy="60"
              r="16"
              stroke="currentColor"
              strokeWidth="2"
            />
            <circle cx="60" cy="60" r="5" fill="currentColor" />
          </svg>

          <div className="poster-top">
            <span>OUR WRAPPED 2026</span>
            <span>UNTUK TOLE ✦</span>
          </div>
          <div className="poster-headline">
            365 Hari
            <br />
            Penuh Cerita
          </div>
          <div className="poster-stats">
            <div className="poster-box">
              <div className="poster-box-lbl">MASA BERLAKU</div>
              <div
                className="poster-box-val poster-val-flex"
                style={{ fontSize: '15px' }}
              >
                <svg
                  width="22"
                  height="14"
                  viewBox="0 0 28 16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  aria-hidden="true"
                >
                  <path d="M8.5 3C5.5 3 3 5.2 3 8s2.5 5 5.5 5c3.5 0 6-10 11-10C22.5 3 25 5.2 25 8s-2.5 5-5.5 5c-5 0-7.5-10-11-10Z" />
                </svg>
                <span>UNLIMITED</span>
              </div>
            </div>
            <div className="poster-box">
              <div className="poster-abs-heart" aria-hidden="true">
                <svg
                  width="12"
                  height="12"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                </svg>
              </div>
              <div className="poster-box-lbl">KECOCOKAN</div>
              <div className="poster-box-val">99.9%</div>
            </div>
          </div>
          <div className="poster-list">
            <div className="poster-list-title">TOP 3 KEBIASAAN KITA</div>
            <div className="poster-list-item">
              1. Bilang “terserah” (ujungnya mie ayam)
            </div>
            <div className="poster-list-item">
              2. Ketiduran pas lagi teleponan
            </div>
            <div className="poster-list-item">3. Deep talk jam 1 pagi</div>
          </div>
          <div className="poster-foot">
            <span>STATUS: RUMAH PALING NYAMAN</span>
            <span>DARI: AKU 💛</span>
          </div>
        </div>

        <div
          className="theme-picker k-item k-d2"
          id="themePicker"
          style={{
            opacity: screenshotMode ? 0 : 1,
            pointerEvents: screenshotMode ? 'none' : 'auto',
          }}
          aria-hidden={screenshotMode}
          inert={screenshotMode}
        >
          {THEME_SWATCHES.map((swatch) => {
            const isSelected = activeTheme === swatch.id;
            return (
              <button
                key={swatch.id}
                type="button"
                className={`theme-swatch${isSelected ? ' active' : ''}`}
                data-theme={swatch.id}
                style={{ background: swatch.color }}
                aria-label={swatch.label}
                aria-pressed={isSelected}
                onClick={() => onSelectTheme(swatch.id)}
              />
            );
          })}
        </div>

        <div
          className="poster-actions k-item k-d3"
          id="posterActions"
          style={{
            opacity: screenshotMode ? 0 : 1,
            pointerEvents: screenshotMode ? 'none' : 'auto',
          }}
          aria-hidden={screenshotMode}
          inert={screenshotMode}
        >
          <button
            type="button"
            className="poster-btn primary"
            id="screenshotModeBtn"
            onClick={(e) => {
              e.stopPropagation();
              onEnterScreenshotMode();
            }}
          >
            📸 MODE SCREENSHOT
          </button>
          <button
            type="button"
            className="poster-btn"
            id="replayBtn"
            onClick={onReplay}
          >
            ↻ PUTAR ULANG
          </button>
        </div>
      </div>
    </section>
  );
}
