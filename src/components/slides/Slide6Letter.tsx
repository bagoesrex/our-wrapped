interface Slide6LetterProps {
  isActive: boolean;
  isExitLeft: boolean;
}

export function Slide6Letter({ isActive, isExitLeft }: Slide6LetterProps) {
  return (
    <section
      className={`slide s6${isActive ? ' active' : ''}${isExitLeft ? ' exit-left' : ''}`}
      data-slide="6"
      aria-hidden={!isActive}
      inert={!isActive}
    >
      <div className="slide-content">
        <div className="letter-box k-item k-d1">
          <div className="eyebrow" style={{ color: '#9e542a' }}>
            SATU PESAN TERAKHIR
          </div>
          <div className="letter-lines">
            <p className="letter-line k-item k-d2">
              Di antara semua tawa dan hari-hari biasa yang kita lewati...
            </p>
            <p className="letter-line k-item k-d3">
              terima kasih sudah tetap tinggal, sabar, dan tumbuh bareng.
            </p>
            <p className="letter-line k-item k-d4">
              Kamu bukan cuma <em>cerita terbaik</em> tahun ini, tapi rumah
              paling tenang yang selalu ingin kutuju.
            </p>
            <div className="letter-sign k-item k-d5">— Aku 💛</div>
          </div>
          <div className="wax-seal-abs" aria-hidden="true">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="#f9e6c4">
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
