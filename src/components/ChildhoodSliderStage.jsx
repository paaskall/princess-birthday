import React, { useState } from 'react';
import { HoneyBeeSvg, RibbonBowSvg, StrawberryMotifSvg } from './Motifs';

const BURST_HEARTS = [
  { x: '-64px', y: '-86px', delay: '0ms', scale: '1.1' },
  { x: '-26px', y: '-104px', delay: '40ms', scale: '0.9' },
  { x: '12px', y: '-96px', delay: '20ms', scale: '1.15' },
  { x: '56px', y: '-80px', delay: '60ms', scale: '0.95' },
  { x: '-42px', y: '-54px', delay: '80ms', scale: '0.85' },
  { x: '38px', y: '-52px', delay: '50ms', scale: '1.0' },
];

export function ChildhoodSliderStage({ config, onGoToChapter }) {
  // Interactive Childhood <-> Today wipe slider (0..100%)
  const [sliderPos, setSliderPos] = useState(50);
  const [nowPhotoIdx, setNowPhotoIdx] = useState(0);
  const [brokenSrcs, setBrokenSrcs] = useState({});

  // Interactive Honey Bee Sweet Note & Hug Dispenser
  const notes = config.hero.honeyBeeNotes || [];
  const [noteIdx, setNoteIdx] = useState(0);
  const [hugCount, setHugCount] = useState(0);
  const [burstKey, setBurstKey] = useState(0);

  const coverPhotos = config.hero.coverPhotos || [];
  const activeNowPhoto = coverPhotos[nowPhotoIdx] || coverPhotos[0];
  const childhoodPhoto = config.letter.keepsakePhoto;

  const sendHugAndNextNote = () => {
    setHugCount((c) => c + 1);
    setNoteIdx((i) => (i + 1) % notes.length);
    setBurstKey((k) => k + 1);
  };

  return (
    <section id="beranda" className="story-room hero-story-room">
      <div className="container">
        <div className="hero-interactive-grid">
          {/* Left: 100% Hari-H Greeting + Interactive Honey Bee Note & Hug Box */}
          <div className="hero-story-copy">
            <div className="hero-date-note">
              <StrawberryMotifSvg />
              <span>{config.hero.dateLabel}</span>
            </div>

            <h1 className="hero-title">
              {config.hero.headlineLead} <em>{config.princessName}</em>, {config.hero.headlineTail}
            </h1>

            <p className="hero-subtext">{config.hero.subtext}</p>

            {/* Interactive Honey Bee Sweet Note & Hug Burst Card */}
            <div className="honeybee-card">
              {burstKey > 0 && (
                <div key={burstKey} className="hug-burst-layer" aria-hidden="true">
                  {BURST_HEARTS.map((h, idx) => (
                    <span
                      key={idx}
                      className="hug-heart"
                      style={{
                        '--hx': h.x,
                        '--hy': h.y,
                        '--hdelay': h.delay,
                        '--hscale': h.scale,
                      }}
                    >
                      ♥
                    </span>
                  ))}
                </div>
              )}

              <div className="honeybee-card-head">
                <div className="honeybee-badge">
                  <HoneyBeeSvg className="bee-hover" />
                  <span>Pesan dari {config.senderNickname}</span>
                </div>
                <span className="honeybee-counter" aria-live="polite">
                  {hugCount === 0 ? 'Tap peluk!' : `${hugCount} peluk terkirim`}
                </span>
              </div>

              <p key={noteIdx} className="honeybee-quote" aria-live="polite">
                &ldquo;{notes[noteIdx]}&rdquo;
              </p>

              <div className="honeybee-actions">
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={sendHugAndNextNote}
                >
                  Peluk {config.senderNickname} & Ganti Pesan
                </button>
              </div>
            </div>

            <div className="hero-cta-row">
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => onGoToChapter('kenangan')}
              >
                Buka Slide 24 Foto
              </button>
              <button
                type="button"
                className="btn btn-ghost"
                onClick={() => onGoToChapter('surat')}
              >
                Baca Surat & Gosok Hadiah
              </button>
            </div>
          </div>

          {/* Right: Interactive Before/After Childhood <-> Today Wipe Slider */}
          <div className="compare-stage">
            <div className="compare-card">
              <RibbonBowSvg className="portrait-top-bow" />

              <div className="compare-frame">
                {activeNowPhoto && !brokenSrcs[activeNowPhoto.src] ? (
                  <img
                    className="compare-img compare-img--now"
                    src={activeNowPhoto.src}
                    alt={activeNowPhoto.alt}
                    width={activeNowPhoto.width}
                    height={activeNowPhoto.height}
                    fetchPriority="high"
                    onError={() =>
                      setBrokenSrcs((prev) => ({ ...prev, [activeNowPhoto.src]: true }))
                    }
                  />
                ) : (
                  <div className="polaroid-error-fallback">Foto saat ini belum tersedia</div>
                )}

                <div
                  className="compare-childhood-clip"
                  style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
                >
                  {childhoodPhoto && !brokenSrcs[childhoodPhoto.src] ? (
                    <img
                      className="compare-img compare-img--child"
                      src={childhoodPhoto.src}
                      alt={childhoodPhoto.alt}
                      width={childhoodPhoto.width}
                      height={childhoodPhoto.height}
                      onError={() =>
                        setBrokenSrcs((prev) => ({ ...prev, [childhoodPhoto.src]: true }))
                      }
                    />
                  ) : (
                    <div className="polaroid-error-fallback">Foto masa kecil belum tersedia</div>
                  )}
                </div>

                <span className="compare-tag compare-tag--left" aria-hidden="true">
                  Kalsarinda Kecil
                </span>
                <span className="compare-tag compare-tag--right" aria-hidden="true">
                  Hari Ini
                </span>

                <div
                  className="compare-divider"
                  style={{ left: `${sliderPos}%` }}
                  aria-hidden="true"
                >
                  <span className="compare-knob">↔</span>
                </div>

                <label htmlFor="childhood-compare-range" className="sr-only">
                  Geser perbandingan foto Kalsarinda waktu kecil dan hari ini
                </label>
                <input
                  id="childhood-compare-range"
                  type="range"
                  min={0}
                  max={100}
                  value={sliderPos}
                  onChange={(e) => setSliderPos(Number(e.target.value))}
                  className="compare-range-overlay"
                  aria-valuetext={`${sliderPos} persen foto masa kecil`}
                />
              </div>

              <div className="compare-footer">
                <p className="compare-hint">
                  Geser kiri-kanan buat lihat <strong>Kalsarinda dulu & hari ini</strong>!
                </p>

                <div className="compare-quick-row">
                  <button
                    type="button"
                    className="mini-chip-btn"
                    onClick={() => setSliderPos(100)}
                  >
                    Foto Kecil
                  </button>
                  <button
                    type="button"
                    className="mini-chip-btn"
                    onClick={() => setSliderPos(50)}
                  >
                    Bagi Dua
                  </button>
                  <button
                    type="button"
                    className="mini-chip-btn"
                    onClick={() => setSliderPos(0)}
                  >
                    Hari Ini
                  </button>
                  <button
                    type="button"
                    className="mini-chip-btn mini-chip-btn--accent"
                    onClick={() => setNowPhotoIdx((prev) => (prev + 1) % coverPhotos.length)}
                  >
                    Ganti ({nowPhotoIdx + 1}/{coverPhotos.length})
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
