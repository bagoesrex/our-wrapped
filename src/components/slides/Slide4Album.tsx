import type { KeyboardEvent } from 'react';
import { ALBUM_MEMORIES } from '../../data/wrappedData';

interface Slide4AlbumProps {
  isActive: boolean;
  isExitLeft: boolean;
  activePhotoIdx: number;
  onCyclePhoto: () => void;
  onSelectPhoto: (idx: number) => void;
}

export function Slide4Album({
  isActive,
  isExitLeft,
  activePhotoIdx,
  onCyclePhoto,
  onSelectPhoto,
}: Slide4AlbumProps) {
  const total = ALBUM_MEMORIES.length;
  const normalizedActive = ((activePhotoIdx % total) + total) % total;

  const handleStageKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onCyclePhoto();
    }
  };

  return (
    <section
      className={`slide s4${isActive ? ' active' : ''}${isExitLeft ? ' exit-left' : ''}`}
      data-slide="4"
      aria-hidden={!isActive}
      inert={!isActive}
    >
      <div className="slide-content">
        <div className="eyebrow k-item k-d1" style={{ color: 'var(--lime)' }}>
          TOP 5 ALBUM KENANGAN
        </div>
        <h2 className="display-title k-item k-d2" style={{ fontSize: '29px' }}>
          5 momen yang selalu kuputar ulang.
        </h2>

        <div
          className="polaroid-album-stage k-item k-d3"
          id="polaroidAlbum"
          title="Klik untuk ganti foto berikutnya"
          role="button"
          tabIndex={0}
          aria-label="Ganti foto kenangan berikutnya"
          onClick={onCyclePhoto}
          onKeyDown={handleStageKeyDown}
        >
          {ALBUM_MEMORIES.map((memory, idx) => {
            const pos = (idx - normalizedActive + total) % total;
            return (
              <article
                key={memory.id}
                className="p-album-card"
                data-pos={pos}
                data-idx={idx}
              >
                <div className="p-album-img-wrap">
                  <img
                    className="p-album-img"
                    src={memory.image}
                    alt={memory.trackTitle}
                  />
                </div>
                <div className="p-album-foot">
                  <span className="p-album-cap">{memory.shortCaption}</span>
                  <span className="p-album-num">
                    #{String(idx + 1).padStart(2, '0')}
                  </span>
                </div>
              </article>
            );
          })}
        </div>

        <div className="album-tracklist k-item k-d4" id="albumTracklist">
          {ALBUM_MEMORIES.map((memory, idx) => {
            const isSelected = idx === normalizedActive;
            return (
              <button
                key={memory.id}
                type="button"
                className={`album-row${isSelected ? ' active' : ''}`}
                data-select={idx}
                aria-pressed={isSelected}
                onClick={() => onSelectPhoto(idx)}
              >
                <span className="album-row-num">{idx + 1}</span>
                <span className="album-row-title">{memory.trackTitle}</span>
                <span className="album-row-date">{memory.month}</span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
