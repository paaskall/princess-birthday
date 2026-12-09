import React, { useEffect, useRef, useState } from 'react';
import { RibbonBowSvg } from './Motifs';

export function PhotoSlideshowStage({ config, motionPaused, onVideoSoundChange }) {
  const allItems = config.memories.items || [];
  const categories = config.memories.categories || [{ id: 'all', label: 'Semua' }];
  const videoMemory = config.memories.videoMemory;

  const [viewMode, setViewMode] = useState('slideshow'); // 'slideshow' | 'deck' | 'grid'
  const [activeCategory, setActiveCategory] = useState('all');
  const [slideIndex, setSlideIndex] = useState(0);
  const [slideDir, setSlideDir] = useState('next');
  const [isTossing, setIsTossing] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [brokenIds, setBrokenIds] = useState({});
  const [videoError, setVideoError] = useState(false);
  const [videoMuted, setVideoMuted] = useState(false);
  const [videoPlaying, setVideoPlaying] = useState(false);

  const videoRef = useRef(null);
  const touchStartX = useRef(null);
  const closeBtnRef = useRef(null);
  const lastTriggerRef = useRef(null);

  useEffect(() => {
    onVideoSoundChange?.(videoPlaying && !videoMuted);
    return () => onVideoSoundChange?.(false);
  }, [videoPlaying, videoMuted, onVideoSoundChange]);

  const toggleVideoMute = () => {
    const nextMuted = !videoMuted;
    setVideoMuted(nextMuted);
    if (videoRef.current) {
      videoRef.current.muted = nextMuted;
    }
  };

  const visibleItems =
    activeCategory === 'all'
      ? allItems
      : allItems.filter((item) => item.category === activeCategory);

  const safeIndex = visibleItems.length > 0 ? slideIndex % visibleItems.length : 0;
  const currentSlide = visibleItems[safeIndex] || null;

  const countByCategory = (catId) =>
    catId === 'all' ? allItems.length : allItems.filter((item) => item.category === catId).length;

  const goNext = () => {
    if (visibleItems.length === 0) return;
    setSlideDir('next');
    setSlideIndex((prev) => (prev + 1) % visibleItems.length);
  };

  const goPrev = () => {
    if (visibleItems.length === 0) return;
    setSlideDir('prev');
    setSlideIndex((prev) => (prev === 0 ? visibleItems.length - 1 : prev - 1));
  };

  const handleDeckToss = () => {
    if (visibleItems.length <= 1 || isTossing) return;
    setIsTossing(true);
    window.setTimeout(() => {
      setSlideDir('next');
      setSlideIndex((prev) => (prev + 1) % visibleItems.length);
      setIsTossing(false);
    }, 340);
  };

  // Automatic slideshow (pauses cleanly when Lightbox is open or global motion is paused - R-39)
  useEffect(() => {
    if (
      motionPaused ||
      lightboxIndex !== null ||
      viewMode !== 'slideshow' ||
      visibleItems.length <= 1
    ) {
      return undefined;
    }
    const timer = window.setInterval(() => {
      setSlideDir('next');
      setSlideIndex((prev) => (prev + 1) % visibleItems.length);
    }, 3400);
    return () => window.clearInterval(timer);
  }, [motionPaused, lightboxIndex, viewMode, visibleItems.length]);

  // Lightbox keyboard navigation
  const openLightbox = (idx, triggerEl) => {
    lastTriggerRef.current = triggerEl;
    setLightboxIndex(idx);
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
    if (lastTriggerRef.current) {
      window.setTimeout(() => lastTriggerRef.current?.focus(), 0);
    }
  };

  useEffect(() => {
    if (lightboxIndex === null) return undefined;
    closeBtnRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        closeLightbox();
      } else if (event.key === 'ArrowLeft') {
        setLightboxIndex((prev) => (prev === 0 ? visibleItems.length - 1 : prev - 1));
      } else if (event.key === 'ArrowRight') {
        setLightboxIndex((prev) => (prev + 1) % visibleItems.length);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, visibleItems.length]);

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) > 45) {
      if (delta < 0) {
        viewMode === 'deck' ? handleDeckToss() : goNext();
      } else {
        goPrev();
      }
    }
  };

  const activeLightboxItem = lightboxIndex !== null ? visibleItems[lightboxIndex] : null;

  // Prepare top 3 cards for 3D Polaroid Stack view
  const deckStack = [];
  for (let offset = 0; offset < Math.min(3, visibleItems.length); offset++) {
    const idx = (safeIndex + offset) % visibleItems.length;
    deckStack.push({ item: visibleItems[idx], idx, offset });
  }

  return (
    <section id="kenangan" className="story-room chapter--blush">
      <div className="container">
        <div className="slideshow-header-row">
          <div>
            <p className="chapter-eyebrow">Galeri Ulang Tahun Princess Indah</p>
            <h1 className="chapter-title">{config.memories.sectionTitle}</h1>
          </div>

          {/* Interactive View Mode Switcher */}
          <div className="view-mode-switcher" role="tablist" aria-label="Pilih mode tampilan album">
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === 'slideshow'}
              className="view-mode-btn"
              onClick={() => setViewMode('slideshow')}
            >
              Slide Foto
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === 'deck'}
              className="view-mode-btn"
              onClick={() => setViewMode('deck')}
            >
              Tumpukan Kartu
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === 'grid'}
              className="view-mode-btn"
              onClick={() => setViewMode('grid')}
            >
              Semua 24 Foto
            </button>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div
          className="memory-filter-bar"
          role="tablist"
          aria-label="Filter kategori foto kenangan"
        >
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={activeCategory === cat.id}
              className="filter-tab"
              onClick={() => {
                setActiveCategory(cat.id);
                setSlideIndex(0);
                setLightboxIndex(null);
              }}
            >
              {cat.label} ({countByCategory(cat.id)})
            </button>
          ))}
        </div>

        {/* MAIN INTERACTIVE STAGE + MALINO CAMCORDER SIDEBAR */}
        <div className="album-stage-layout">
          <div className="album-main-panel">
            {visibleItems.length === 0 ? (
              <div className="coupons-empty" role="status">
                <strong>Belum ada foto di kategori ini</strong>
                <p>Pilih kategori lain untuk melihat koleksi foto lainnya.</p>
              </div>
            ) : viewMode === 'slideshow' && currentSlide ? (
              <div
                className="slideshow-box"
                onTouchStart={handleTouchStart}
                onTouchEnd={handleTouchEnd}
              >
                <div className="slideshow-stage-grid">
                  {/* Framed Active Polaroid Slide */}
                  <div className="slideshow-photo-col">
                    <div
                      key={`${currentSlide.id}-${safeIndex}`}
                      className={`slideshow-polaroid slideshow-polaroid--${slideDir}`}
                    >
                      <span className="washi-tape" aria-hidden="true" />
                      <div className="slideshow-media-frame">
                        {brokenIds[currentSlide.id] ? (
                          <div className="polaroid-error-fallback">
                            <span>Foto tidak ditemukan ({currentSlide.src})</span>
                          </div>
                        ) : (
                          <img
                            src={currentSlide.src}
                            alt={currentSlide.alt}
                            width={currentSlide.width || 720}
                            height={currentSlide.height || 1280}
                            onError={() =>
                              setBrokenIds((prev) => ({ ...prev, [currentSlide.id]: true }))
                            }
                          />
                        )}
                        <button
                          type="button"
                          className="expand-icon-btn"
                          onClick={(e) => openLightbox(safeIndex, e.currentTarget)}
                          aria-label={`Perbesar foto penuh: ${currentSlide.caption}`}
                          title="Perbesar foto"
                        >
                          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" aria-hidden="true">
                            <path
                              d="M15 4H20V9M9 20H4V15M20 4L14 10M4 20L10 14"
                              stroke="currentColor"
                              strokeWidth="2.2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </button>
                      </div>
                      <div className="slideshow-polaroid-foot">
                        <span className="polaroid-caption">{currentSlide.caption}</span>
                        <span className="polaroid-date">
                          Slide {safeIndex + 1} / {visibleItems.length}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Clean Story Card (Auto-Sliding, No Button Clutter) */}
                  <div className="slideshow-story-col">
                    <span className="story-date-pill">{currentSlide.date}</span>
                    <h2 className="story-slide-title">{currentSlide.caption}</h2>
                    <p className="story-slide-note">{currentSlide.note}</p>

                    <div className="slideshow-progress-track" aria-hidden="true">
                      <div
                        className="slideshow-progress-fill"
                        style={{
                          width: `${((safeIndex + 1) / visibleItems.length) * 100}%`,
                        }}
                      />
                    </div>
                  </div>
                </div>

                {/* Clickable Thumbnail Filmstrip (All Visible Photos!) */}
                <div className="filmstrip-wrap" role="region" aria-label="Daftar thumbnail slide foto">
                  <div className="filmstrip-track">
                    {visibleItems.map((item, idx) => (
                      <button
                        key={item.id}
                        type="button"
                        className={`filmstrip-thumb ${idx === safeIndex ? 'is-active' : ''}`}
                        onClick={() => {
                          setSlideDir(idx >= safeIndex ? 'next' : 'prev');
                          setSlideIndex(idx);
                        }}
                        aria-label={`Pilih slide ${idx + 1}: ${item.caption}`}
                        aria-current={idx === safeIndex ? 'true' : undefined}
                      >
                        <img
                          src={item.src}
                          alt={item.alt}
                          width={item.width || 720}
                          height={item.height || 1280}
                          loading="lazy"
                        />
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            ) : viewMode === 'deck' ? (
              /* INTERACTIVE 3D SWIPEABLE / TOSSABLE POLAROID CARD STACK */
              <div
                className="deck-playground"
                onTouchStart={handleTouchStart}
                onTouchEnd={handleTouchEnd}
              >
                <p className="deck-instruction">
                  Klik atau geser kartu polaroid paling atas untuk melemparnya ke kartu berikutnya!
                </p>

                <div className="deck-stack-arena">
                  {deckStack
                    .slice()
                    .reverse()
                    .map(({ item, idx, offset }) => {
                      const isTop = offset === 0;
                      return (
                        <div
                          key={`${item.id}-${offset}`}
                          className={`deck-card deck-card--layer-${offset} ${
                            isTop && isTossing ? 'is-tossing' : ''
                          }`}
                        >
                          {isTop ? (
                            <button
                              type="button"
                              className="deck-card-trigger"
                              onClick={handleDeckToss}
                              aria-label={`Kartu ${idx + 1} dari ${visibleItems.length}: ${item.caption}. Klik untuk lanjut ke kartu berikutnya`}
                            >
                              <span className="washi-tape" aria-hidden="true" />
                              <div className="deck-card-media">
                                <img
                                  src={item.src}
                                  alt={item.alt}
                                  width={item.width || 720}
                                  height={item.height || 1280}
                                />
                              </div>
                              <div className="deck-card-meta">
                                <span className="polaroid-caption">{item.caption}</span>
                                <span className="polaroid-date">
                                  {item.date} ({idx + 1}/{visibleItems.length})
                                </span>
                              </div>
                            </button>
                          ) : (
                            <div className="deck-card-surface" aria-hidden="true">
                              <div className="deck-card-media">
                                <img
                                  src={item.src}
                                  alt=""
                                  width={item.width || 720}
                                  height={item.height || 1280}
                                  loading="lazy"
                                />
                              </div>
                            </div>
                          )}
                        </div>
                      );
                    })}
                </div>

                {currentSlide && <p className="deck-active-note">{currentSlide.note}</p>}

                <div className="slideshow-controls deck-controls">
                  <button type="button" className="btn btn-secondary" onClick={goPrev}>
                    Kartu Sebelumnya
                  </button>
                  <button type="button" className="btn btn-primary" onClick={handleDeckToss}>
                    Lempar Kartu Berikutnya
                  </button>
                  <button
                    type="button"
                    className="btn btn-ghost"
                    onClick={(e) => openLightbox(safeIndex, e.currentTarget)}
                  >
                    Perbesar
                  </button>
                </div>
              </div>
            ) : (
              /* FULL 24-PHOTO SCRAPBOOK GRID MODE */
              <div className="polaroid-wall polaroid-wall--compact">
                {visibleItems.map((memory, index) => (
                  <div key={memory.id} className="polaroid-slot">
                    <button
                      type="button"
                      className="polaroid-btn"
                      style={{ '--tilt': memory.tilt || '0deg' }}
                      onClick={(e) => openLightbox(index, e.currentTarget)}
                      aria-label={`Lihat foto penuh: ${memory.caption}`}
                    >
                      <span className="washi-tape" aria-hidden="true" />
                      <div className="polaroid-media">
                        {brokenIds[memory.id] ? (
                          <div className="polaroid-error-fallback">
                            <span>Foto tidak ditemukan</span>
                          </div>
                        ) : (
                          <img
                            src={memory.src}
                            alt={memory.alt}
                            width={memory.width || 720}
                            height={memory.height || 1280}
                            loading="lazy"
                            onError={() =>
                              setBrokenIds((prev) => ({ ...prev, [memory.id]: true }))
                            }
                          />
                        )}
                      </div>
                      <div className="polaroid-meta">
                        <span className="polaroid-caption">{memory.caption}</span>
                        <span className="polaroid-date">{memory.date}</span>
                      </div>
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* RIGHT SIDE: MALINO 1927 MINI-CAMCORDER VIDEO CARD */}
          {videoMemory && (
            <aside className="video-reel-card" aria-label={videoMemory.title}>
              <div className="video-reel-top">
                <span className="video-reel-tag">{videoMemory.locationTag}</span>
                <RibbonBowSvg className="brand-bow" />
              </div>

              <div className="video-frame-wrap">
                {videoError ? (
                  <div className="polaroid-error-fallback">
                    <span>Video perjalanan tidak dapat diputar di browser ini.</span>
                  </div>
                ) : (
                  <video
                    ref={videoRef}
                    className="memory-video"
                    controls
                    muted={videoMuted}
                    playsInline
                    preload="metadata"
                    poster={videoMemory.poster}
                    width={videoMemory.width}
                    height={videoMemory.height}
                    onPlay={() => setVideoPlaying(true)}
                    onPause={() => setVideoPlaying(false)}
                    onEnded={() => setVideoPlaying(false)}
                    onVolumeChange={(e) => {
                      setVideoMuted(e.currentTarget.muted || e.currentTarget.volume === 0);
                    }}
                    onError={() => setVideoError(true)}
                  >
                    <source src={videoMemory.src} type="video/mp4" />
                    Browser kamu belum mendukung pemutar video HTML5.
                  </video>
                )}
              </div>

              <h2 className="video-reel-title">{videoMemory.title}</h2>
              <p className="video-reel-caption">{videoMemory.caption}</p>
              <div className="video-audio-controls">
                <button
                  type="button"
                  className={`mini-chip-btn ${!videoMuted ? 'mini-chip-btn--accent' : ''}`}
                  aria-pressed={!videoMuted}
                  onClick={toggleVideoMute}
                >
                  {videoMuted ? 'Aktifkan Suara Video' : 'Bisukan Suara Video'}
                </button>
              </div>
            </aside>
          )}
        </div>
      </div>

      {/* FULL-SIZE LIGHTBOX MODAL */}
      {activeLightboxItem && (
        <div
          className="lightbox-backdrop"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeLightbox();
          }}
        >
          <div
            className="lightbox-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="lightbox-caption"
          >
            <div className="lightbox-top">
              <h2 id="lightbox-caption" className="lightbox-title">
                {activeLightboxItem.caption}
              </h2>
              <button
                ref={closeBtnRef}
                type="button"
                className="btn btn-ghost"
                onClick={closeLightbox}
              >
                Tutup
              </button>
            </div>

            <div className="lightbox-media">
              <img
                src={activeLightboxItem.src}
                alt={activeLightboxItem.alt}
                width={activeLightboxItem.width || 720}
                height={activeLightboxItem.height || 1280}
              />
            </div>

            <p className="lightbox-note">
              <strong>{activeLightboxItem.date}:</strong> {activeLightboxItem.note}
            </p>

            <div className="lightbox-nav">
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() =>
                  setLightboxIndex((prev) => (prev === 0 ? visibleItems.length - 1 : prev - 1))
                }
              >
                Foto Sebelumnya
              </button>
              <span className="char-counter">
                Foto {lightboxIndex + 1} dari {visibleItems.length}
              </span>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => setLightboxIndex((prev) => (prev + 1) % visibleItems.length)}
              >
                Foto Berikutnya
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
