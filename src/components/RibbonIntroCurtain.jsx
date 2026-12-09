import React, { useState } from 'react';
import { HoneyBeeSvg, RibbonBowSvg } from './Motifs';

export function RibbonIntroCurtain({ princessName, senderNickname, isOpen, onUnlock }) {
  const [isOpening, setIsOpening] = useState(false);

  if (!isOpen) return null;

  const handleUntie = () => {
    if (isOpening) return;
    setIsOpening(true);
    window.setTimeout(() => {
      onUnlock();
    }, 680);
  };

  return (
    <div
      className={`curtain-overlay ${isOpening ? 'is-parting' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="curtain-heading"
    >
      <div className="curtain-panel curtain-panel--left" aria-hidden="true" />
      <div className="curtain-panel curtain-panel--right" aria-hidden="true" />

      <div className="curtain-card">
        <div className="curtain-eyebrow">
          <HoneyBeeSvg className="bee-hover" />
          <span>Dari {senderNickname}</span>
        </div>

        <h2 id="curtain-heading" className="curtain-title">
          Selamat Ulang Tahun, <em>{princessName}</em>!
        </h2>

        <button
          type="button"
          className="ribbon-pull-btn"
          onClick={handleUntie}
          disabled={isOpening}
        >
          <RibbonBowSvg className="ribbon-pull-bow" />
          <span>{isOpening ? 'Membuka pita hadiah...' : 'Tarik Pita & Buka Hadiah'}</span>
        </button>
      </div>
    </div>
  );
}
