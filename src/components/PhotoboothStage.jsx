import React, { useEffect, useRef, useState } from 'react';
import {
  PHOTOBOOTH_FILTERS,
  PHOTOBOOTH_LAYOUTS,
  PHOTOBOOTH_TEMPLATES,
  getLayoutGeometry,
  renderPhotoboothCanvas,
} from '../utils/photoboothCanvas';

function loadImageElement(src) {
  return new Promise((resolve, reject) => {
    const img = new window.Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error('Gagal memuat gambar'));
    img.src = src;
  });
}

export function PhotoboothStage() {
  const [templateId, setTemplateId] = useState('coquette');
  const [layoutId, setLayoutId] = useState('4-portrait');
  const [filterId, setFilterId] = useState('normal');
  const [sourceTab, setSourceTab] = useState('camera'); // 'camera' | 'upload'
  const [caption, setCaption] = useState('');

  // Array of slot entries: { dataUrl, imgEl } | null
  const [slots, setSlots] = useState([null, null, null, null]);

  // Camera states (R-27: idle, loading, active, error)
  const [cameraStatus, setCameraStatus] = useState('idle'); // 'idle' | 'loading' | 'active' | 'error'
  const [cameraError, setCameraError] = useState('');
  const [facingMode, setFacingMode] = useState('user');
  const [mirrored, setMirrored] = useState(true);
  const [countdown, setCountdown] = useState(null);
  const [flashActive, setFlashActive] = useState(false);

  // Upload & download feedback states
  const [uploadError, setUploadError] = useState('');
  const [uploadLoading, setUploadLoading] = useState(false);
  const [downloadStatus, setDownloadStatus] = useState('');
  const [isExporting, setIsExporting] = useState(false);
  const [exportedResult, setExportedResult] = useState(null); // { url, blob, fileName, width, height }
  const exportedUrlRef = useRef(null);

  const videoRef = useRef(null);
  const streamRef = useRef(null);
  const previewCanvasRef = useRef(null);
  const countdownTimerRef = useRef(null);

  const activeLayout =
    PHOTOBOOTH_LAYOUTS.find((l) => l.id === layoutId) || PHOTOBOOTH_LAYOUTS[3];
  const activeTemplate =
    PHOTOBOOTH_TEMPLATES.find((t) => t.id === templateId) || PHOTOBOOTH_TEMPLATES[0];
  const activeFilter =
    PHOTOBOOTH_FILTERS.find((f) => f.id === filterId) || PHOTOBOOTH_FILTERS[0];
  const geometry = getLayoutGeometry(layoutId);

  const activeSlots = slots.slice(0, activeLayout.count);
  const filledCount = activeSlots.filter(Boolean).length;

  // Keep slots array resized when layout changes without losing captured photos
  useEffect(() => {
    setSlots((prev) => {
      const next = Array.from({ length: activeLayout.count }, (_, i) => prev[i] || null);
      return next;
    });
  }, [activeLayout.count]);

  // Re-render live high-resolution Canvas preview whenever anything changes
  useEffect(() => {
    const canvas = previewCanvasRef.current;
    if (!canvas) return;
    renderPhotoboothCanvas(canvas, {
      templateId,
      layoutId,
      filterId,
      images: activeSlots.map((item) => item?.imgEl || null),
      caption,
    });
  }, [templateId, layoutId, filterId, caption, slots, activeLayout.count]);

  // Stop camera stream cleanly on unmount
  const stopCamera = () => {
    if (countdownTimerRef.current) {
      window.clearInterval(countdownTimerRef.current);
      countdownTimerRef.current = null;
      setCountdown(null);
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
    setCameraStatus('idle');
  };

  useEffect(() => {
    return () => {
      stopCamera();
      if (exportedUrlRef.current) {
        URL.revokeObjectURL(exportedUrlRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!exportedResult) return undefined;
    const handleEsc = (e) => {
      if (e.key === 'Escape') setExportedResult(null);
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [exportedResult]);

  const startCamera = async (requestedFacing = facingMode) => {
    setCameraError('');
    setDownloadStatus('');
    if (
      typeof navigator === 'undefined' ||
      !navigator.mediaDevices ||
      !navigator.mediaDevices.getUserMedia
    ) {
      setCameraStatus('error');
      setCameraError(
        'Kamera tidak tersedia di browser atau perangkat ini. Gunakan tab Upload Galeri untuk memilih foto!'
      );
      return;
    }

    stopCamera();
    setCameraStatus('loading');

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: requestedFacing,
          width: { ideal: 1280 },
          height: { ideal: 960 },
        },
        audio: false,
      });
      streamRef.current = stream;
      setCameraStatus('active');
      window.setTimeout(() => {
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          videoRef.current.play?.().catch(() => {});
        }
      }, 30);
    } catch {
      setCameraStatus('error');
      setCameraError(
        'Izin kamera ditolak atau kamera sedang dipakai aplikasi lain. Izinkan kamera di browser atau pakai Upload Galeri.'
      );
    }
  };

  const switchCameraFacing = () => {
    const nextFacing = facingMode === 'user' ? 'environment' : 'user';
    setFacingMode(nextFacing);
    setMirrored(nextFacing === 'user');
    if (cameraStatus === 'active') {
      startCamera(nextFacing);
    }
  };

  const captureFromCamera = async () => {
    const video = videoRef.current;
    if (!video || cameraStatus !== 'active') return;

    const vw = video.videoWidth || 960;
    const vh = video.videoHeight || 720;
    const snapCanvas = document.createElement('canvas');
    snapCanvas.width = vw;
    snapCanvas.height = vh;
    const sctx = snapCanvas.getContext('2d');
    if (!sctx) return;

    if (mirrored) {
      sctx.translate(vw, 0);
      sctx.scale(-1, 1);
    }
    sctx.drawImage(video, 0, 0, vw, vh);
    const dataUrl = snapCanvas.toDataURL('image/jpeg', 0.92);

    // Crisp flash visual cue
    setFlashActive(true);
    window.setTimeout(() => setFlashActive(false), 220);

    try {
      const imgEl = await loadImageElement(dataUrl);
      setSlots((prev) => {
        const next = Array.from({ length: activeLayout.count }, (_, i) => prev[i] || null);
        const emptyIdx = next.findIndex((s) => s === null);
        const targetIdx = emptyIdx !== -1 ? emptyIdx : activeLayout.count - 1;
        next[targetIdx] = { dataUrl, imgEl };
        return next;
      });
      setDownloadStatus('');
    } catch {
      setCameraError('Gagal mengambil gambar dari kamera. Coba jepret sekali lagi.');
    }
  };

  const triggerTimerCapture = () => {
    if (cameraStatus !== 'active' || countdown !== null) return;
    let remaining = 3;
    setCountdown(remaining);

    countdownTimerRef.current = window.setInterval(() => {
      remaining -= 1;
      if (remaining > 0) {
        setCountdown(remaining);
      } else {
        window.clearInterval(countdownTimerRef.current);
        countdownTimerRef.current = null;
        setCountdown(null);
        captureFromCamera();
      }
    }, 900);
  };

  const readFileAsDataUrl = (file) =>
    new Promise((resolve, reject) => {
      const reader = new window.FileReader();
      reader.onload = () => resolve(String(reader.result));
      reader.onerror = () => reject(new Error('Gagal membaca file'));
      reader.readAsDataURL(file);
    });

  const handleBulkUpload = async (event) => {
    const files = Array.from(event.target.files || []);
    event.target.value = '';
    if (files.length === 0) return;

    const validFiles = files.filter((f) => f.type && f.type.startsWith('image/'));
    if (validFiles.length === 0) {
      setUploadError('Pilih file gambar (JPG, PNG, atau WEBP) ya.');
      return;
    }

    setUploadError('');
    setUploadLoading(true);
    setDownloadStatus('');

    try {
      const loaded = [];
      for (const file of validFiles.slice(0, activeLayout.count)) {
        const dataUrl = await readFileAsDataUrl(file);
        const imgEl = await loadImageElement(dataUrl);
        loaded.push({ dataUrl, imgEl });
      }

      setSlots((prev) => {
        const next = Array.from({ length: activeLayout.count }, (_, i) => prev[i] || null);
        let cursor = 0;
        for (const item of loaded) {
          const emptyIdx = next.findIndex((s) => s === null);
          if (emptyIdx !== -1) {
            next[emptyIdx] = item;
          } else {
            next[cursor % activeLayout.count] = item;
            cursor += 1;
          }
        }
        return next;
      });
    } catch {
      setUploadError('Sebagian foto gagal dimuat. Coba pilih file gambar lain.');
    } finally {
      setUploadLoading(false);
    }
  };

  const handleSingleSlotUpload = async (slotIdx, event) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;
    if (!file.type || !file.type.startsWith('image/')) {
      setUploadError('File harus berupa gambar (JPG, PNG, atau WEBP).');
      return;
    }

    setUploadError('');
    setUploadLoading(true);
    setDownloadStatus('');
    try {
      const dataUrl = await readFileAsDataUrl(file);
      const imgEl = await loadImageElement(dataUrl);
      setSlots((prev) => {
        const next = Array.from({ length: activeLayout.count }, (_, i) => prev[i] || null);
        next[slotIdx] = { dataUrl, imgEl };
        return next;
      });
    } catch {
      setUploadError('Foto tidak dapat dimuat ke slot ini.');
    } finally {
      setUploadLoading(false);
    }
  };

  const clearSlot = (slotIdx) => {
    setSlots((prev) => {
      const next = [...prev];
      next[slotIdx] = null;
      return next;
    });
    setDownloadStatus('');
  };

  const clearAllSlots = () => {
    setSlots(Array(activeLayout.count).fill(null));
    setDownloadStatus('');
  };

  const canvasToPngBlob = (canvas) =>
    new Promise((resolve, reject) => {
      if (typeof canvas.toBlob === 'function') {
        canvas.toBlob((blob) => {
          if (blob) {
            resolve(blob);
          } else {
            reject(new Error('Blob kosong'));
          }
        }, 'image/png');
        return;
      }
      try {
        const dataUrl = canvas.toDataURL('image/png');
        const parts = dataUrl.split(',');
        const binary = window.atob(parts[1]);
        const bytes = new Uint8Array(binary.length);
        for (let i = 0; i < binary.length; i++) {
          bytes[i] = binary.charCodeAt(i);
        }
        resolve(new window.Blob([bytes], { type: 'image/png' }));
      } catch (err) {
        reject(err);
      }
    });

  const handleDownloadPng = async () => {
    const canvas = previewCanvasRef.current;
    if (!canvas || filledCount === 0 || isExporting) return;

    setIsExporting(true);
    setDownloadStatus('');

    try {
      const blob = await canvasToPngBlob(canvas);
      const fileName = `photobooth-indah-${templateId}-${layoutId}.png`;
      const blobUrl = URL.createObjectURL(blob);

      if (exportedUrlRef.current) {
        URL.revokeObjectURL(exportedUrlRef.current);
      }
      exportedUrlRef.current = blobUrl;

      // Trigger direct blob download (far more reliable on mobile than base64 data URLs)
      const link = document.createElement('a');
      link.download = fileName;
      link.href = blobUrl;
      link.rel = 'noopener';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      // Also open mobile-friendly Save Sheet (supports iOS Safari & WhatsApp/IG in-app browsers)
      setExportedResult({
        url: blobUrl,
        blob,
        fileName,
        width: canvas.width,
        height: canvas.height,
      });
      setDownloadStatus('Foto siap disimpan! Jika belum terunduh otomatis, simpan lewat pratinjau.');
    } catch {
      setDownloadStatus('Gagal menyiapkan gambar PNG di browser ini.');
    } finally {
      setIsExporting(false);
    }
  };

  const handleNativeShare = async () => {
    if (!exportedResult || typeof navigator === 'undefined' || !navigator.share) return;
    try {
      const file = new window.File([exportedResult.blob], exportedResult.fileName, {
        type: 'image/png',
      });
      if (navigator.canShare && !navigator.canShare({ files: [file] })) {
        setDownloadStatus('Tekan & tahan gambar di atas, lalu pilih Simpan ke Foto.');
        return;
      }
      await navigator.share({
        title: 'Photobooth Princess Indah',
        text: 'Hasil photobooth ulang tahun Indah!',
        files: [file],
      });
      setDownloadStatus('Berhasil membuka menu Simpan / Bagikan HP!');
    } catch (err) {
      if (err?.name !== 'AbortError') {
        setDownloadStatus('Tekan & tahan gambar di atas lalu pilih Simpan ke Foto.');
      }
    }
  };

  const canUseNativeShare =
    typeof navigator !== 'undefined' && typeof navigator.share === 'function';

  return (
    <section id="booth" className="story-room">
      <div className="container">
        <p className="chapter-eyebrow">Studio Photobooth Indah</p>
        <h1 className="chapter-title">Photobooth Ulang Tahun</h1>
        <p className="chapter-lead">
          Pilih 5 nuansa template dan jumlah slot foto sesukamu, jepret langsung pakai kamera atau
          upload dari galeri, lalu unduh hasil cetakannya.
        </p>

        <div className="booth-studio-grid">
          {/* LEFT COLUMN: Controls, Templates, Layouts, Camera / Upload */}
          <div className="booth-controls-col">
            {/* 1. 5 Distinct Vibes Template Picker */}
            <div className="booth-panel">
              <h2 className="booth-step-title">1. Pilih Nuansa Template (5 Vibes)</h2>
              <div
                className="template-grid"
                role="radiogroup"
                aria-label="Pilih 5 template photobooth"
              >
                {PHOTOBOOTH_TEMPLATES.map((tpl) => {
                  const selected = tpl.id === templateId;
                  return (
                    <button
                      key={tpl.id}
                      type="button"
                      role="radio"
                      aria-checked={selected}
                      className={`template-card ${selected ? 'is-selected' : ''}`}
                      onClick={() => setTemplateId(tpl.id)}
                    >
                      <span
                        className="template-swatch"
                        style={{ background: tpl.swatchStyle, borderColor: tpl.accent }}
                        aria-hidden="true"
                      >
                        <span style={{ backgroundColor: tpl.accent }} />
                      </span>
                      <span className="template-card-text">
                        <strong>{tpl.name}</strong>
                        <span>{tpl.vibe}</span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 2. Flexible Slot & Orientation Picker */}
            <div className="booth-panel">
              <h2 className="booth-step-title">2. Pilih Jumlah & Posisi Foto</h2>
              <div
                className="layout-pill-row"
                role="radiogroup"
                aria-label="Pilih jumlah slot dan orientasi foto"
              >
                {PHOTOBOOTH_LAYOUTS.map((lay) => {
                  const selected = lay.id === layoutId;
                  return (
                    <button
                      key={lay.id}
                      type="button"
                      role="radio"
                      aria-checked={selected}
                      className={`layout-chip ${selected ? 'is-selected' : ''}`}
                      onClick={() => setLayoutId(lay.id)}
                    >
                      {lay.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 3. Camera or Upload Source Panel */}
            <div className="booth-panel">
              <div className="booth-source-head">
                <h2 className="booth-step-title">3. Isi Slot Foto ({filledCount}/{activeLayout.count})</h2>
                <div className="source-tabs" role="tablist" aria-label="Pilih sumber foto">
                  <button
                    type="button"
                    role="tab"
                    aria-selected={sourceTab === 'camera'}
                    className="source-tab-btn"
                    onClick={() => setSourceTab('camera')}
                  >
                    Kamera
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={sourceTab === 'upload'}
                    className="source-tab-btn"
                    onClick={() => {
                      stopCamera();
                      setSourceTab('upload');
                    }}
                  >
                    Upload Galeri
                  </button>
                </div>
              </div>

              {sourceTab === 'camera' ? (
                <div className="camera-stage">
                  <div className="camera-viewport">
                    {cameraStatus === 'active' ? (
                      <>
                        <video
                          ref={videoRef}
                          className={`camera-video ${mirrored ? 'is-mirrored' : ''}`}
                          style={{ filter: activeFilter.css }}
                          autoPlay
                          playsInline
                          muted
                          width="640"
                          height="480"
                        />
                        {countdown !== null && (
                          <div className="camera-countdown" aria-live="assertive">
                            {countdown}
                          </div>
                        )}
                        {flashActive && <div className="camera-flash" aria-hidden="true" />}
                      </>
                    ) : (
                      <div className="camera-placeholder">
                        <p>
                          {cameraStatus === 'loading'
                            ? 'Sedang membuka kamera...'
                            : 'Klik tombol di bawah untuk mengaktifkan kamera dan mulai berpose.'}
                        </p>
                      </div>
                    )}
                  </div>

                  {cameraError && (
                    <div className="form-feedback form-feedback--error" role="alert">
                      {cameraError}
                    </div>
                  )}

                  <div className="camera-controls">
                    {cameraStatus !== 'active' ? (
                      <button
                        type="button"
                        className="btn btn-primary"
                        onClick={() => startCamera(facingMode)}
                        disabled={cameraStatus === 'loading'}
                      >
                        {cameraStatus === 'loading' ? 'Membuka Kamera...' : 'Buka Kamera'}
                      </button>
                    ) : (
                      <>
                        <button
                          type="button"
                          className="btn btn-primary"
                          onClick={triggerTimerCapture}
                          disabled={countdown !== null}
                        >
                          {countdown !== null ? `Bersiap (${countdown})...` : 'Jepret Timer 3-2-1'}
                        </button>
                        <button
                          type="button"
                          className="btn btn-secondary"
                          onClick={captureFromCamera}
                          disabled={countdown !== null}
                        >
                          Jepret Langsung
                        </button>
                        <button
                          type="button"
                          className="mini-chip-btn"
                          onClick={switchCameraFacing}
                        >
                          Ganti Kamera
                        </button>
                        <button
                          type="button"
                          className={`mini-chip-btn ${mirrored ? 'mini-chip-btn--accent' : ''}`}
                          aria-pressed={mirrored}
                          onClick={() => setMirrored((m) => !m)}
                        >
                          Cermin
                        </button>
                        <button type="button" className="mini-chip-btn" onClick={stopCamera}>
                          Tutup Kamera
                        </button>
                      </>
                    )}
                  </div>
                </div>
              ) : (
                <div className="upload-stage">
                  <label htmlFor="booth-bulk-upload" className="upload-dropzone">
                    <strong>Pilih Foto dari Galeri</strong>
                    <span>
                      Bisa langsung pilih sampai {activeLayout.count} foto sekaligus (JPG, PNG,
                      WEBP)
                    </span>
                    <input
                      id="booth-bulk-upload"
                      type="file"
                      accept="image/*"
                      multiple
                      className="sr-only"
                      onChange={handleBulkUpload}
                    />
                  </label>

                  {uploadLoading && (
                    <div className="form-feedback form-feedback--loading" role="status">
                      Memproses foto ke bingkai photobooth...
                    </div>
                  )}

                  {uploadError && (
                    <div className="form-feedback form-feedback--error" role="alert">
                      {uploadError}
                    </div>
                  )}
                </div>
              )}

              {/* Per-Slot Strip Manager */}
              <div className="slot-manager">
                <div className="slot-manager-head">
                  <span className="char-counter">Kelola tiap slot foto:</span>
                  {filledCount > 0 && (
                    <button type="button" className="mini-chip-btn" onClick={clearAllSlots}>
                      Kosongkan Semua
                    </button>
                  )}
                </div>

                <div className="slot-thumb-grid">
                  {activeSlots.map((slot, idx) => (
                    <div key={idx} className="slot-thumb-card">
                      <div className="slot-thumb-media">
                        {slot ? (
                          <img
                            src={slot.dataUrl}
                            alt={`Foto slot ${idx + 1}`}
                            width="120"
                            height="120"
                          />
                        ) : (
                          <span className="slot-empty-num">Slot {idx + 1}</span>
                        )}
                      </div>
                      <div className="slot-thumb-actions">
                        <label htmlFor={`slot-upload-${idx}`} className="slot-mini-action">
                          {slot ? 'Ganti' : 'Isi'}
                          <input
                            id={`slot-upload-${idx}`}
                            type="file"
                            accept="image/*"
                            className="sr-only"
                            onChange={(e) => handleSingleSlotUpload(idx, e)}
                          />
                        </label>
                        {slot && (
                          <button
                            type="button"
                            className="slot-mini-action slot-mini-action--del"
                            onClick={() => clearSlot(idx)}
                            aria-label={`Hapus foto di slot ${idx + 1}`}
                          >
                            Hapus
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* 4. Filter & Custom Caption */}
            <div className="booth-panel">
              <h2 className="booth-step-title">4. Filter Warna & Teks Cetakan</h2>
              <div className="filter-chip-row" role="radiogroup" aria-label="Pilih filter foto">
                {PHOTOBOOTH_FILTERS.map((flt) => {
                  const selected = flt.id === filterId;
                  return (
                    <button
                      key={flt.id}
                      type="button"
                      role="radio"
                      aria-checked={selected}
                      className={`mini-chip-btn ${selected ? 'mini-chip-btn--accent' : ''}`}
                      onClick={() => setFilterId(flt.id)}
                    >
                      {flt.label}
                    </button>
                  );
                })}
              </div>

              <div className="booth-caption-field">
                <label htmlFor="booth-caption-input" className="form-label">
                  Teks di bawah cetakan (opsional)
                </label>
                <input
                  id="booth-caption-input"
                  type="text"
                  className="booth-text-input"
                  maxLength={42}
                  placeholder={activeTemplate.footerDefault}
                  value={caption}
                  onChange={(e) => setCaption(e.target.value)}
                />
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Live High-Res Canvas Preview & Download */}
          <aside className="booth-preview-col" aria-label="Pratinjau hasil cetakan photobooth">
            <div className="booth-preview-card">
              <div className="booth-preview-head">
                <h2>Pratinjau Cetakan</h2>
                <span className="booth-progress-badge" aria-live="polite">
                  {filledCount} / {activeLayout.count} foto
                </span>
              </div>

              <div className="booth-canvas-wrap">
                <canvas
                  ref={previewCanvasRef}
                  width={geometry.width}
                  height={geometry.height}
                  className="booth-canvas"
                  aria-label={`Pratinjau photobooth template ${activeTemplate.name} tata letak ${activeLayout.label}`}
                />
              </div>

              <div className="booth-download-bar">
                <button
                  type="button"
                  className="btn btn-primary booth-download-btn"
                  onClick={handleDownloadPng}
                  disabled={filledCount === 0 || isExporting}
                >
                  {filledCount === 0
                    ? 'Isi Minimal 1 Foto untuk Unduh'
                    : isExporting
                      ? 'Menyiapkan Foto...'
                      : 'Download / Simpan Foto (PNG)'}
                </button>

                {downloadStatus && (
                  <p className="booth-download-msg" role="status" aria-live="polite">
                    {downloadStatus}
                  </p>
                )}
              </div>
            </div>
          </aside>
        </div>
      </div>

      {/* Mobile-Friendly Save & Share Sheet (Works on iOS Safari, Android, & WhatsApp/IG Browsers) */}
      {exportedResult && (
        <div
          className="lightbox-backdrop"
          onClick={(e) => {
            if (e.target === e.currentTarget) setExportedResult(null);
          }}
        >
          <div
            className="lightbox-dialog booth-save-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="booth-save-title"
          >
            <div className="lightbox-top">
              <h2 id="booth-save-title" className="lightbox-title">
                Hasil Photobooth Siap Disimpan
              </h2>
              <button
                type="button"
                className="btn btn-ghost"
                onClick={() => setExportedResult(null)}
              >
                Tutup
              </button>
            </div>

            <div className="booth-save-media">
              <img
                src={exportedResult.url}
                alt="Hasil cetakan photobooth siap disimpan ke galeri"
                width={exportedResult.width}
                height={exportedResult.height}
              />
            </div>

            <p className="booth-save-tip">
              Di HP (iPhone / Safari / browser WhatsApp), kamu juga bisa{' '}
              <strong>tekan & tahan gambar di atas</strong> lalu pilih{' '}
              <strong>Simpan ke Foto / Download Gambar</strong>.
            </p>

            <div className="booth-save-actions">
              {canUseNativeShare && (
                <button type="button" className="btn btn-primary" onClick={handleNativeShare}>
                  Simpan ke Galeri / Bagikan
                </button>
              )}
              <a
                href={exportedResult.url}
                download={exportedResult.fileName}
                className={`btn ${canUseNativeShare ? 'btn-secondary' : 'btn-primary'}`}
              >
                Unduh File PNG
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
