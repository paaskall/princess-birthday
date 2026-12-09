import React, { useEffect, useState } from 'react';

const COUPON_STORAGE_KEY = 'princess_jan8_claimed_coupons_v1';

export function CouponsSection({ config }) {
  const allCoupons = config.coupons.items || [];
  const [claimedIds, setClaimedIds] = useState([]);
  const [activeFilter, setActiveFilter] = useState('all');

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(COUPON_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) setClaimedIds(parsed);
      }
    } catch {
      // Ignore storage read failure gracefully
    }
  }, []);

  const persistClaimed = (next) => {
    setClaimedIds(next);
    try {
      window.localStorage.setItem(COUPON_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage write failure gracefully
    }
  };

  const toggleClaim = (id) => {
    if (claimedIds.includes(id)) {
      persistClaimed(claimedIds.filter((item) => item !== id));
    } else {
      persistClaimed([...claimedIds, id]);
    }
  };

  const resetAllCoupons = () => {
    persistClaimed([]);
  };

  const filteredCoupons = allCoupons.filter((coupon) => {
    const isClaimed = claimedIds.includes(coupon.id);
    if (activeFilter === 'available') return !isClaimed;
    if (activeFilter === 'claimed') return isClaimed;
    return true;
  });

  return (
    <section id="kupon" className="story-room">
      <div className="container">
        <div className="coupons-top">
          <div>
            <p className="chapter-eyebrow">Kupon Kencan</p>
            <h1 className="chapter-title">{config.coupons.sectionTitle}</h1>
            <p className="chapter-lead">{config.coupons.sectionLead}</p>
          </div>

          <div className="coupon-filters" role="tablist" aria-label="Filter status kupon kencan">
            <button
              type="button"
              role="tab"
              aria-selected={activeFilter === 'all'}
              className="filter-tab"
              onClick={() => setActiveFilter('all')}
            >
              Semua ({allCoupons.length})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeFilter === 'available'}
              className="filter-tab"
              onClick={() => setActiveFilter('available')}
            >
              Tersedia ({allCoupons.length - claimedIds.length})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeFilter === 'claimed'}
              className="filter-tab"
              onClick={() => setActiveFilter('claimed')}
            >
              Diklaim ({claimedIds.length})
            </button>
          </div>
        </div>

        {filteredCoupons.length === 0 ? (
          <div className="coupons-empty" role="status">
            <strong>
              {activeFilter === 'claimed'
                ? 'Belum ada kupon yang diklaim'
                : 'Semua kupon sudah diklaim!'}
            </strong>
            <p>
              {activeFilter === 'claimed'
                ? 'Pindah ke tab Semua atau Tersedia untuk memilih kupon kencan manismu.'
                : 'Semua kupon spesial sudah kamu amankan. Siap-siap ditraktir ya!'}
            </p>
          </div>
        ) : (
          <div className="coupon-stack">
            {filteredCoupons.map((coupon) => {
              const isClaimed = claimedIds.includes(coupon.id);
              return (
                <article
                  key={coupon.id}
                  className={`ticket-card reveal ${isClaimed ? 'is-claimed' : ''}`}
                >
                  <div className="ticket-stub">
                    <span className="ticket-code">{coupon.code}</span>
                    <span className="ticket-label">Kupon Manis</span>
                  </div>

                  <div className="ticket-body">
                    <h2>{coupon.title}</h2>
                    <p>{coupon.description}</p>
                    <span className="ticket-validity">{coupon.validity}</span>
                  </div>

                  <div className="ticket-action">
                    {isClaimed && <span className="claimed-stamp">SUDAH DIKLAIM</span>}
                    <button
                      type="button"
                      className={`btn ${isClaimed ? 'btn-ghost' : 'btn-primary'}`}
                      onClick={() => toggleClaim(coupon.id)}
                      aria-pressed={isClaimed}
                    >
                      {isClaimed ? 'Batalkan Klaim' : 'Klaim Kupon Ini'}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        <div className="coupons-footer-bar">
          <p className="coupons-summary" aria-live="polite">
            {claimedIds.length} dari {allCoupons.length} kupon spesial sudah diklaim.
          </p>
          {claimedIds.length > 0 && (
            <button type="button" className="btn btn-ghost" onClick={resetAllCoupons}>
              Reset Semua Kupon
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
