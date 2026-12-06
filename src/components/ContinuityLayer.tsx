interface ContinuityLayerProps {
  wipeKey: number;
  wipeDir: 1 | -1;
  wipeColor: string;
}

export function ContinuityLayer({
  wipeKey,
  wipeDir,
  wipeColor,
}: ContinuityLayerProps) {
  return (
    <>
      <div className="continuity-layer" aria-hidden="true">
        <div className="morph-ring" />
        <svg
          className="morph-star"
          width="44"
          height="44"
          viewBox="0 0 52 52"
          fill="none"
        >
          <path
            d="M26 2L31 19L48 16L35 28L46 42L29 36L26 50L23 36L6 42L17 28L4 16L21 19L26 2Z"
            fill="#ff5747"
            stroke="#f4eee1"
            strokeWidth="1.5"
          />
        </svg>
      </div>

      {wipeKey > 0 ? (
        <div
          key={wipeKey}
          className={`transition-wipe ${wipeDir >= 0 ? 'play-next' : 'play-prev'}`}
          id="transitionWipe"
          style={{ background: wipeColor }}
          aria-hidden="true"
        />
      ) : (
        <div
          className="transition-wipe"
          id="transitionWipe"
          aria-hidden="true"
        />
      )}
    </>
  );
}
