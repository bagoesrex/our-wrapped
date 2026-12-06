import { SPOTIFY_EMBED_URL } from '../../data/wrappedData';

interface Slide5SoundtrackProps {
  isActive: boolean;
  isExitLeft: boolean;
}

export function Slide5Soundtrack({
  isActive,
  isExitLeft,
}: Slide5SoundtrackProps) {
  return (
    <section
      className={`slide s5${isActive ? ' active' : ''}${isExitLeft ? ' exit-left' : ''}`}
      data-slide="5"
      aria-hidden={!isActive}
      inert={!isActive}
    >
      <div className="slide-content">
        <div className="eyebrow k-item k-d1" style={{ color: 'var(--lime)' }}>
          SOUNDTRACK FAVORIT KITA
        </div>
        <h2 className="display-title k-item k-d2" style={{ fontSize: '32px' }}>
          1 lagu yang selalu bikin inget kamu.
        </h2>

        <div className="soundtrack-wrap k-item k-d3">
          <div className="soundtrack-card">
            <div className="soundtrack-badge-row">
              <span className="soundtrack-pill">♪ TRACK #01</span>
              <span>SPOTIFY PREVIEW</span>
            </div>

            <iframe
              className="spotify-embed-frame"
              src={SPOTIFY_EMBED_URL}
              allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
              loading="lazy"
              title="Spotify Preview - Penjaga Hati"
            />

            <p className="soundtrack-quote">
              “Tiap kali lagu ini keputar, yang langsung kebayang cuma kamu dan
              semua hari tenang kita.”
            </p>
            <div className="soundtrack-sub">
              TEKAN PLAY DI ATAS UNTUK DENGARKAN PREVIEW
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
