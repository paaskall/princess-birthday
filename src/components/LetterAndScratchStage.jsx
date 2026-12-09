import React, { useEffect, useRef, useState } from 'react';
import { RibbonBowSvg, WaxHeartSvg } from './Motifs';

function ScratchSurpriseCard({ bouquet }) {
  const canvasRef = useRef(null);
  const isDrawingRef = useRef(false);
  const strokesRef = useRef(0);
  const [isRevealed, setIsRevealed] = useState(false);
  const [scratchPct, setScratchPct] = useState(0);
  const [imgBroken, setImgBroken] = useState(false);

  const paintFoil = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.globalCompositeOperation = 'source-over';
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Soft blush-rose foil coat
    const grad = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
    grad.addColorStop(0, '#f7c6d6');
    grad.addColorStop(0.5, '#e76b94');
    grad.addColorStop(1, '#f4a8c3');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Subtle decorative ribbon diagonal sheen
    ctx.strokeStyle = 'rgba(255, 248, 249, 0.35)';
    ctx.lineWidth = 10;
    for (let x = -canvas.height; x < canvas.width + canvas.height; x += 38) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x + canvas.height, canvas.height);
      ctx.stroke();
    }

    // Center prompt on foil
    ctx.fillStyle = '#fff8f9';
    ctx.font = 'bold 20px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('Gosok di sini!', canvas.width / 2, canvas.height / 2 - 8);
    ctx.font = '600 14px sans-serif';
    ctx.fillText('Ada kejutan buat Kalsarinda', canvas.width / 2, canvas.height / 2 + 18);

    strokesRef.current = 0;
    setScratchPct(0);
    setIsRevealed(false);
  };

  useEffect(() => {
    paintFoil();
  }, []);

  const scratchAt = (clientX, clientY) => {
    const canvas = canvasRef.current;
    if (!canvas || isRevealed) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    const x = (clientX - rect.left) * scaleX;
    const y = (clientY - rect.top) * scaleY;

    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath();
    ctx.arc(x, y, 24, 0, Math.PI * 2);
    ctx.fill();

    strokesRef.current += 1;
    const nextPct = Math.min(100, Math.round((strokesRef.current / 36) * 100));
    setScratchPct(nextPct);
    if (nextPct >= 85) {
      setIsRevealed(true);
    }
  };

  const revealAll = () => {
    const canvas = canvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext('2d');
      ctx?.clearRect(0, 0, canvas.width, canvas.height);
    }
    setScratchPct(100);
    setIsRevealed(true);
  };

  return (
    <div className="scratch-card-panel">
      <p className="chapter-eyebrow">Kartu Gosok Kejutan</p>
      <h2 className="scratch-title">Gosok Foil Pink Rahasia</h2>
      <p className="scratch-sub">
        Usap layar dengan jari atau mouse (atau tekan tombol gosok otomatis) untuk membuka hadiah
        kecil di baliknya!
      </p>

      <div className="scratch-stage">
        {/* Underlying Surprise Photo & Sweet Note */}
        <div className="scratch-underlay">
          {bouquet && !imgBroken ? (
            <img
              src={bouquet.src}
              alt={bouquet.alt}
              width={bouquet.width}
              height={bouquet.height}
              loading="lazy"
              onError={() => setImgBroken(true)}
            />
          ) : (
            <div className="polaroid-error-fallback">Kejutan buket Kalsarinda</div>
          )}
          <div className="scratch-secret-caption">
            <strong>Buket Paling Cantik Sedunia!</strong>
            <span>Khusus buat Kalsarinda dari Honey Bee</span>
          </div>
        </div>

        {/* Interactive Scratch Canvas Layer */}
        <canvas
          ref={canvasRef}
          width={320}
          height={420}
          className={`scratch-canvas ${isRevealed ? 'is-cleared' : ''}`}
          aria-label="Area gosok foil pink rahasia"
          onPointerDown={(e) => {
            isDrawingRef.current = true;
            e.currentTarget.setPointerCapture?.(e.pointerId);
            scratchAt(e.clientX, e.clientY);
          }}
          onPointerMove={(e) => {
            if (!isDrawingRef.current) return;
            scratchAt(e.clientX, e.clientY);
          }}
          onPointerUp={() => {
            isDrawingRef.current = false;
          }}
          onPointerCancel={() => {
            isDrawingRef.current = false;
          }}
        />
      </div>

      <div className="scratch-actions">
        <span className="char-counter" aria-live="polite">
          {isRevealed ? 'Kejutan terbuka 100%!' : `Tergosok ${scratchPct}%`}
        </span>
        {isRevealed ? (
          <button type="button" className="btn btn-secondary" onClick={paintFoil}>
            Tutup Foil Lagi
          </button>
        ) : (
          <button type="button" className="btn btn-primary" onClick={revealAll}>
            Gosok Otomatis
          </button>
        )}
      </div>
    </div>
  );
}

export function LetterAndScratchStage({ config }) {
  const [isOpen, setIsOpen] = useState(false);
  const [keepsakeBroken, setKeepsakeBroken] = useState(false);

  const toggleEnvelope = () => setIsOpen((prev) => !prev);
  const keepsake = config.letter.keepsakePhoto;

  return (
    <section id="surat" className="story-room">
      <div className="container">
        <div className="letter-scratch-grid">
          {/* Left: 3D Wax-Sealed Love Letter Envelope */}
          <div className="letter-column">
            <p className="chapter-eyebrow">Surat Rahasia</p>
            <h1 className="chapter-title">{config.letter.sectionTitle}</h1>
            <p className="chapter-lead">{config.letter.sectionLead}</p>

            <div className="envelope-desk">
              <div className={`envelope-container ${isOpen ? 'is-open' : ''}`}>
                <div className="envelope-back" aria-hidden="true" />
                <div className="envelope-peek-sheet" aria-hidden="true" />
                <div className="envelope-flap" aria-hidden="true" />
                <div className="envelope-pocket" aria-hidden="true" />
                <div className="envelope-bottom-fold" aria-hidden="true" />

                <div className="envelope-address" aria-hidden="true">
                  <span>{config.letter.envelopeTo}</span>
                  <span>{config.letter.envelopeFrom}</span>
                </div>

                <button
                  type="button"
                  className="wax-seal-btn"
                  onClick={toggleEnvelope}
                  aria-expanded={isOpen}
                  aria-controls="love-letter-sheet"
                  aria-label={
                    isOpen ? 'Tutup segel surat cinta' : 'Buka segel hati untuk membaca surat cinta'
                  }
                >
                  <WaxHeartSvg />
                </button>
              </div>

              {isOpen && (
                <article id="love-letter-sheet" className="letter-paper" aria-live="polite">
                  <div className="letter-header-row">
                    <span className="letter-date">{config.letter.dateWritten}</span>
                    <RibbonBowSvg className="brand-bow" />
                  </div>

                  <div className="letter-content-grid">
                    <div>
                      <h2 className="letter-salutation">{config.letter.salutation}</h2>
                      <div className="letter-body">
                        {config.letter.paragraphs.map((paragraph, index) => (
                          <p key={index}>{paragraph}</p>
                        ))}
                      </div>
                    </div>

                    {keepsake && (
                      <figure className="letter-keepsake-clip">
                        <span className="paper-clip-tape" aria-hidden="true" />
                        <div className="letter-keepsake-media">
                          {keepsakeBroken ? (
                            <div className="polaroid-error-fallback">
                              <span>Foto masa kecil tidak ditemukan</span>
                            </div>
                          ) : (
                            <img
                              src={keepsake.src}
                              alt={keepsake.alt}
                              width={keepsake.width}
                              height={keepsake.height}
                              loading="lazy"
                              onError={() => setKeepsakeBroken(true)}
                            />
                          )}
                        </div>
                        <figcaption className="letter-keepsake-caption">
                          {keepsake.caption}
                        </figcaption>
                      </figure>
                    )}
                  </div>

                  <div className="letter-signoff">
                    <p className="letter-closing">{config.letter.closing}</p>
                    <p className="letter-signature">{config.letter.signature}</p>
                  </div>
                </article>
              )}

              <div className="envelope-controls">
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={toggleEnvelope}
                  aria-expanded={isOpen}
                  aria-controls="love-letter-sheet"
                >
                  {isOpen ? 'Lipat & Tutup Amplop' : 'Buka Amplop Surat'}
                </button>
              </div>
            </div>
          </div>

          {/* Right: Interactive Scratch-Off Surprise Card */}
          <ScratchSurpriseCard bouquet={config.cake.surpriseBouquet} />
        </div>
      </div>
    </section>
  );
}
