import React, { useEffect, useState } from 'react';
import { BirthdayCakeSvg, StrawberryMotifSvg } from './Motifs';

const STORAGE_KEY = 'princess_jan8_wishes_v1';

const CONFETTI_PIECES = [
  { tx: '-150px', ty: '-120px', rot: '-140deg', c: '#E76B94' },
  { tx: '-110px', ty: '-160px', rot: '110deg', c: '#F7C6D6' },
  { tx: '-65px', ty: '-140px', rot: '-90deg', c: '#B8295C' },
  { tx: '-20px', ty: '-175px', rot: '160deg', c: '#FDE2EA' },
  { tx: '25px', ty: '-170px', rot: '-120deg', c: '#E76B94' },
  { tx: '72px', ty: '-145px', rot: '140deg', c: '#B8295C' },
  { tx: '120px', ty: '-155px', rot: '-165deg', c: '#F7C6D6' },
  { tx: '155px', ty: '-110px', rot: '130deg', c: '#E76B94' },
  { tx: '-130px', ty: '-40px', rot: '85deg', c: '#B8295C' },
  { tx: '132px', ty: '-45px', rot: '-85deg', c: '#F7C6D6' },
  { tx: '-88px', ty: '25px', rot: '190deg', c: '#E76B94' },
  { tx: '90px', ty: '20px', rot: '-190deg', c: '#B8295C' },
];

export function CakeAndWishesSection({ config }) {
  const candleTotal = config.cake.candleCount || 5;
  const [candlesLit, setCandlesLit] = useState(() => Array(candleTotal).fill(true));
  const [confettiKey, setConfettiKey] = useState(0);
  const [bouquetBroken, setBouquetBroken] = useState(false);

  // Wish notebook states (R-27: empty, loading, error, populated)
  const [wishes, setWishes] = useState([]);
  const [isInitialLoading, setIsInitialLoading] = useState(true);
  const [wishInput, setWishInput] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [wishError, setWishError] = useState('');

  useEffect(() => {
    const timer = window.setTimeout(() => {
      try {
        const raw = window.localStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (Array.isArray(parsed)) {
            setWishes(parsed);
          }
        }
      } catch {
        setWishError('Catatan tersimpan tidak dapat dibaca dari browser. Kamu tetap bisa menulis harapan baru.');
      } finally {
        setIsInitialLoading(false);
      }
    }, 180);
    return () => window.clearTimeout(timer);
  }, []);

  const litCount = candlesLit.filter(Boolean).length;
  const allBlown = litCount === 0;
  const bouquet = config.cake.surpriseBouquet;

  const toggleCandle = (index) => {
    setCandlesLit((prev) => {
      const next = [...prev];
      next[index] = !next[index];
      const remaining = next.filter(Boolean).length;
      if (remaining === 0 && prev.filter(Boolean).length > 0) {
        setConfettiKey((k) => k + 1);
      }
      return next;
    });
  };

  const blowAllCandles = () => {
    if (allBlown) return;
    setCandlesLit(Array(candleTotal).fill(false));
    setConfettiKey((k) => k + 1);
  };

  const relightAllCandles = () => {
    setCandlesLit(Array(candleTotal).fill(true));
  };

  const handleWishSubmit = (event) => {
    event.preventDefault();
    const trimmed = wishInput.trim();
    if (!trimmed) {
      setWishError('Tulis dulu harapan manisnya sebelum disimpan.');
      return;
    }
    if (trimmed.length < 3) {
      setWishError('Harapan minimal 3 karakter agar lebih bermakna.');
      return;
    }
    if (trimmed.length > 220) {
      setWishError('Harapan maksimal 220 karakter ya.');
      return;
    }

    setWishError('');
    setIsSaving(true);

    window.setTimeout(() => {
      const newWish = {
        id: `wish-${Date.now()}`,
        text: trimmed,
        createdAt: new Date().toLocaleDateString('id-ID', {
          day: 'numeric',
          month: 'short',
          year: 'numeric',
        }),
      };
      const updated = [newWish, ...wishes];
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
        setWishes(updated);
        setWishInput('');
      } catch {
        setWishError('Gagal menyimpan ke penyimpanan browser. Coba hapus beberapa catatan atau cek izin penyimpanan.');
      } finally {
        setIsSaving(false);
      }
    }, 220);
  };

  const deleteWish = (id) => {
    const updated = wishes.filter((item) => item.id !== id);
    setWishes(updated);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch {
      setWishError('Tidak bisa memperbarui penyimpanan browser saat menghapus.');
    }
  };

  return (
    <section id="kue" className="story-room">
      <div className="container">
        <p className="chapter-eyebrow">Ruang Kue & Harapan</p>
        <h1 className="chapter-title">{config.cake.sectionTitle}</h1>
        <p className="chapter-lead">{config.cake.sectionLead}</p>

        <div className="cake-atelier-grid">
          <div className="cake-stage-card reveal">
            {confettiKey > 0 && allBlown && (
              <div key={confettiKey} className="confetti-layer" aria-hidden="true">
                {CONFETTI_PIECES.map((piece, idx) => (
                  <span
                    key={idx}
                    className="confetti-piece"
                    style={{
                      '--tx': piece.tx,
                      '--ty': piece.ty,
                      '--rot': piece.rot,
                      '--c': piece.c,
                    }}
                  />
                ))}
              </div>
            )}

            <div className="cake-status-pill" aria-live="polite">
              <StrawberryMotifSvg />
              <span>
                {allBlown
                  ? 'Semua lilin sudah ditiup!'
                  : `${litCount} dari ${candleTotal} lilin menyala`}
              </span>
            </div>

            <div className="cake-interactive-wrap">
              <div className="candles-row" role="group" aria-label="Lilin kue ulang tahun">
                {candlesLit.map((isLit, index) => (
                  <button
                    key={index}
                    type="button"
                    className="candle-btn"
                    onClick={() => toggleCandle(index)}
                    aria-pressed={!isLit}
                    aria-label={
                      isLit
                        ? `Tiup lilin nomor ${index + 1}`
                        : `Nyalakan kembali lilin nomor ${index + 1}`
                    }
                  >
                    {isLit ? (
                      <svg
                        className="candle-flame"
                        viewBox="0 0 24 36"
                        width="18"
                        height="28"
                        fill="none"
                        aria-hidden="true"
                      >
                        <path
                          d="M12 2C12 2 22 14 22 23C22 29 17.5 34 12 34C6.5 34 2 29 2 23C2 14 12 2 12 2Z"
                          fill="#F59E0B"
                        />
                        <path
                          d="M12 11C12 11 18 19 18 24.5C18 28.2 15.3 31 12 31C8.7 31 6 28.2 6 24.5C6 19 12 11 12 11Z"
                          fill="#FEF08A"
                        />
                      </svg>
                    ) : (
                      <svg
                        className="candle-smoke"
                        viewBox="0 0 20 30"
                        width="14"
                        height="24"
                        fill="none"
                        aria-hidden="true"
                      >
                        <path
                          d="M10 28C6 22 14 16 10 10C7 6 12 3 11 1"
                          stroke="#9E7C87"
                          strokeWidth="2.4"
                          strokeLinecap="round"
                        />
                      </svg>
                    )}
                    <span className="candle-stick" aria-hidden="true" />
                  </button>
                ))}
              </div>

              <BirthdayCakeSvg />
            </div>

            <div className="cake-actions">
              <button
                type="button"
                className="btn btn-primary"
                onClick={blowAllCandles}
                disabled={allBlown}
              >
                Tiup Semua Lilin
              </button>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={relightAllCandles}
                disabled={litCount === candleTotal}
              >
                Nyalakan Lilin Lagi
              </button>
            </div>

            {allBlown && (
              <div className="cake-celebration-box" role="status">
                <p className="cake-celebration-note">{config.cake.afterBlowMessage}</p>
                {bouquet && (
                  <figure className="bouquet-surprise-card">
                    <div className="bouquet-surprise-media">
                      {bouquetBroken ? (
                        <div className="polaroid-error-fallback">
                          <span>Buket kejutan belum ditemukan</span>
                        </div>
                      ) : (
                        <img
                          src={bouquet.src}
                          alt={bouquet.alt}
                          width={bouquet.width}
                          height={bouquet.height}
                          loading="lazy"
                          onError={() => setBouquetBroken(true)}
                        />
                      )}
                    </div>
                    <figcaption className="bouquet-surprise-caption">{bouquet.caption}</figcaption>
                  </figure>
                )}
              </div>
            )}
          </div>

          <div className="wish-notebook reveal">
            <h2>{config.cake.wishPromptTitle}</h2>
            <p className="wish-subtitle">{config.cake.wishPromptSubtitle}</p>

            <form className="wish-form" onSubmit={handleWishSubmit} noValidate>
              <label htmlFor="wish-input" className="form-label">
                Harapan untuk tahun yang baru
              </label>
              <textarea
                id="wish-input"
                className="wish-textarea"
                placeholder="Contoh: Semoga tahun ini makin banyak momen bahagia, sehat selalu, dan bisa liburan bareng lagi..."
                value={wishInput}
                onChange={(e) => {
                  setWishInput(e.target.value);
                  if (wishError) setWishError('');
                }}
                maxLength={240}
                disabled={isSaving}
                aria-invalid={Boolean(wishError)}
                aria-describedby={wishError ? 'wish-error-msg' : 'wish-char-count'}
              />

              {wishError && (
                <div id="wish-error-msg" className="form-feedback form-feedback--error" role="alert">
                  {wishError}
                </div>
              )}

              {isSaving && (
                <div className="form-feedback form-feedback--loading" role="status" aria-live="polite">
                  Menyimpan harapanmu ke catatan...
                </div>
              )}

              <div className="wish-form-footer">
                <span id="wish-char-count" className="char-counter">
                  {wishInput.trim().length} / 220 karakter
                </span>
                <button type="submit" className="btn btn-primary" disabled={isSaving}>
                  {isSaving ? 'Menyimpan...' : 'Simpan Harapan'}
                </button>
              </div>
            </form>

            {isInitialLoading ? (
              <div className="form-feedback form-feedback--loading" role="status" aria-live="polite">
                Memuat catatan harapanmu...
              </div>
            ) : wishes.length === 0 ? (
              <div className="wish-empty-state">
                <strong>Belum ada harapan yang ditulis</strong>
                <p>
                  Tulis harapan pertamamu di kotak atas setelah meniup lilin, nanti catatanmu
                  muncul rapi di sini.
                </p>
              </div>
            ) : (
              <ul className="wish-list" aria-label="Daftar harapan tersimpan">
                {wishes.map((wish) => (
                  <li key={wish.id} className="wish-item">
                    <div>
                      <p className="wish-text">{wish.text}</p>
                      <span className="wish-time">Disimpan pada {wish.createdAt}</span>
                    </div>
                    <button
                      type="button"
                      className="wish-delete-btn"
                      onClick={() => deleteWish(wish.id)}
                      aria-label={`Hapus harapan: ${wish.text}`}
                    >
                      Hapus
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
