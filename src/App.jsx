import React, { useEffect, useRef, useState } from 'react';
import { birthdayConfig } from './config/birthday';
import { RibbonIntroCurtain } from './components/RibbonIntroCurtain';
import { ChildhoodSliderStage } from './components/ChildhoodSliderStage';
import { PhotoSlideshowStage } from './components/PhotoSlideshowStage';
import { PhotoboothStage } from './components/PhotoboothStage';
import { LetterAndScratchStage } from './components/LetterAndScratchStage';
import { CakeAndWishesSection } from './components/CakeAndWishesSection';
import { CouponsSection } from './components/CouponsSection';
import { DockIconSvg, HoneyBeeSvg, RibbonBowSvg } from './components/Motifs';
import { createRomanticMusicEngine } from './utils/musicEngine';

const PETALS = [
  { left: '8%', dur: '4.6s', delay: '0s', sway: '28px', deep: false },
  { left: '22%', dur: '4.8s', delay: '0.2s', sway: '-24px', deep: true },
  { left: '38%', dur: '4.5s', delay: '0.1s', sway: '32px', deep: false },
  { left: '54%', dur: '4.7s', delay: '0.25s', sway: '-26px', deep: true },
  { left: '70%', dur: '4.4s', delay: '0.15s', sway: '26px', deep: false },
  { left: '86%', dur: '4.8s', delay: '0.05s', sway: '-28px', deep: true },
];

const CHAPTERS = [
  { id: 'beranda', label: 'Beranda', short: 'Beranda' },
  { id: 'kenangan', label: 'Slide 24 Foto', short: 'Slide' },
  { id: 'surat', label: 'Surat & Gosok', short: 'Surat' },
  { id: 'kue', label: 'Kue & Harapan', short: 'Kue' },
  { id: 'booth', label: 'Photobooth', short: 'Booth' },
  { id: 'kupon', label: 'Kupon Honey Bee', short: 'Kupon' },
];

export default function App() {
  const [curtainOpen, setCurtainOpen] = useState(true);
  const [activeChapter, setActiveChapter] = useState('beranda');
  const [musicPlaying, setMusicPlaying] = useState(false);
  const [videoAudioActive, setVideoAudioActive] = useState(false);

  const musicEngineRef = useRef(null);
  const tracks = birthdayConfig.soundtrack?.tracks || {};
  const currentTrack = tracks[activeChapter] || {
    title: 'Melodi Ulang Tahun',
    artist: 'Honey Bee',
    mp3Src: '',
    melodyId: activeChapter,
  };

  useEffect(() => {
    document.title = birthdayConfig.pageTitle;
    musicEngineRef.current = createRomanticMusicEngine();
    return () => {
      musicEngineRef.current?.destroy();
    };
  }, []);

  useEffect(() => {
    const engine = musicEngineRef.current;
    if (!engine) return;
    if (musicPlaying && !videoAudioActive) {
      engine.playTrack(currentTrack);
    } else {
      engine.pause();
    }
  }, [activeChapter, musicPlaying, videoAudioActive]);

  const handleUnlockCurtain = () => {
    setCurtainOpen(false);
    setMusicPlaying(true);
  };

  const toggleMusic = () => {
    setMusicPlaying((prev) => !prev);
  };

  const goToChapter = (chapterId) => {
    setActiveChapter(chapterId);
    window.scrollTo?.({ top: 0, behavior: 'smooth' });
  };

  const currentIdx = CHAPTERS.findIndex((c) => c.id === activeChapter);
  const prevChapter = currentIdx > 0 ? CHAPTERS[currentIdx - 1] : null;
  const nextChapter = currentIdx < CHAPTERS.length - 1 ? CHAPTERS[currentIdx + 1] : null;

  return (
    <div className="page-shell page-shell--storybook">
      <a href="#konten-utama" className="skip-link">
        Langsung ke konten utama
      </a>

      <RibbonIntroCurtain
        princessName={birthdayConfig.princessName}
        senderNickname={birthdayConfig.senderNickname}
        isOpen={curtainOpen}
        onUnlock={handleUnlockCurtain}
      />

      {/* Brief celebratory blush petal shower on page enter (<5s, R-39 compliant without pause button!) */}
      <div key={activeChapter} className="petal-stage" aria-hidden="true">
        {PETALS.map((petal, idx) => (
          <span
            key={idx}
            className={`petal ${petal.deep ? 'petal--deep' : ''}`}
            style={{
              left: petal.left,
              '--dur': petal.dur,
              '--delay': petal.delay,
              '--sway': petal.sway,
            }}
          />
        ))}
      </div>

      {/* Compact Top Bar: Pink Ribbon Bow + Princess Kalsarinda + Icon-Only Music Pill */}
      <header className="site-header site-header--compact">
        <div className="container header-inner">
          <button
            type="button"
            className="brand-mark brand-mark--btn"
            onClick={() => goToChapter('beranda')}
          >
            <RibbonBowSvg className="brand-bow" />
            <span>Princess {birthdayConfig.princessName}</span>
          </button>

          <div className="header-actions">
            <button
              type="button"
              className={`music-pill music-pill--icon-only ${musicPlaying ? 'is-playing' : ''}`}
              aria-pressed={musicPlaying}
              onClick={toggleMusic}
              aria-label={
                musicPlaying
                  ? `Jeda lagu halaman ini: ${currentTrack.title}`
                  : `Putar lagu romantis halaman ini: ${currentTrack.title}`
              }
            >
              <span className="music-bars" aria-hidden="true">
                <span />
                <span />
                <span />
              </span>
            </button>
          </div>
        </div>
      </header>

      <main id="konten-utama" className="storybook-main">
        <div key={activeChapter} className="room-transition">
          {activeChapter === 'beranda' && (
            <ChildhoodSliderStage config={birthdayConfig} onGoToChapter={goToChapter} />
          )}
          {activeChapter === 'kenangan' && (
            <PhotoSlideshowStage
              config={birthdayConfig}
              motionPaused={false}
              onVideoSoundChange={setVideoAudioActive}
            />
          )}
          {activeChapter === 'booth' && <PhotoboothStage />}
          {activeChapter === 'surat' && <LetterAndScratchStage config={birthdayConfig} />}
          {activeChapter === 'kue' && <CakeAndWishesSection config={birthdayConfig} />}
          {activeChapter === 'kupon' && <CouponsSection config={birthdayConfig} />}
        </div>

        <div className="container chapter-pager">
          {prevChapter ? (
            <button
              type="button"
              className="btn btn-secondary pager-btn"
              onClick={() => goToChapter(prevChapter.id)}
            >
              Sebelumnya: {prevChapter.short}
            </button>
          ) : (
            <span className="pager-spacer" />
          )}

          <span className="char-counter" aria-live="polite">
            {currentIdx + 1} / {CHAPTERS.length}
          </span>

          {nextChapter ? (
            <button
              type="button"
              className="btn btn-primary pager-btn"
              onClick={() => goToChapter(nextChapter.id)}
            >
              Lanjut: {nextChapter.short}
            </button>
          ) : (
            <button
              type="button"
              className="btn btn-primary pager-btn"
              onClick={() => goToChapter('beranda')}
            >
              Kembali ke Awal
            </button>
          )}
        </div>
      </main>

      <footer className="site-footer site-footer--docked">
        <div className="container footer-inner">
          <div className="footer-emblems" aria-hidden="true">
            <RibbonBowSvg className="brand-bow" />
            <HoneyBeeSvg className="bee-hover" />
          </div>
          <p className="footer-dedication">{birthdayConfig.footer.dedication}</p>
        </div>
      </footer>

      {/* Floating Bottom Storybook Dock */}
      <nav className="storybook-dock" aria-label="Navigasi halaman buku kenangan">
        <div className="storybook-dock-inner">
          {CHAPTERS.map((chapter) => {
            const isActive = chapter.id === activeChapter;
            return (
              <button
                key={chapter.id}
                type="button"
                className={`dock-item ${isActive ? 'is-active' : ''}`}
                aria-current={isActive ? 'page' : undefined}
                onClick={() => goToChapter(chapter.id)}
              >
                <DockIconSvg kind={chapter.id} />
                <span className="dock-label">{chapter.short}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
