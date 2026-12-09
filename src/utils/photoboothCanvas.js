/**
 * High-Resolution Photobooth Canvas Renderer
 * 5 Visually Distinct Templates x 5 Flexible Layouts x 5 Color Filters
 */

export const PHOTOBOOTH_TEMPLATES = [
  {
    id: 'coquette',
    name: 'Coquette Lace',
    vibe: 'Ivory renda, pita sudut & segel hati',
    swatchStyle: 'linear-gradient(135deg, #FFFDF9 0%, #FDE2EA 100%)',
    accent: '#A92B58',
    footerDefault: 'Princess Indah · Happy Birthday',
  },
  {
    id: 'strawberry',
    name: 'Picnic Gingham',
    vibe: 'Kotak-kotak piknik, stroberi & washi tape',
    swatchStyle:
      'repeating-conic-gradient(#F8BBD0 0% 25%, #FFF8F5 0% 50%) 50% / 12px 12px',
    accent: '#C62851',
    footerDefault: 'Sweet Strawberry Picnic · Indah',
  },
  {
    id: 'y2k',
    name: 'Y2K Cyber Chrome',
    vibe: 'Gelap 2000-an, bingkai chrome & stiker pink',
    swatchStyle: 'linear-gradient(135deg, #1B1026 0%, #4A1B66 55%, #FF66B3 100%)',
    accent: '#FF66B3',
    footerDefault: 'INDAH DIGICAM · 2000s',
  },
  {
    id: 'vintage',
    name: 'Vintage Film 35mm',
    vibe: 'Roll film analog klasik & light leak hangat',
    swatchStyle: 'linear-gradient(135deg, #1C1719 0%, #382B2E 70%, #F2AE5C 100%)',
    accent: '#F2AE5C',
    footerDefault: 'PORTRA 400 · INDAH ROLL',
  },
  {
    id: 'birthday',
    name: 'Birthday Gala',
    vibe: 'Cherry velvet, bendera pesta & mahkota emas',
    swatchStyle: 'linear-gradient(135deg, #9E1F4F 0%, #C93A6E 65%, #F8D482 100%)',
    accent: '#F8D482',
    footerDefault: 'Happy Birthday Princess Indah!',
  },
];

export const PHOTOBOOTH_LAYOUTS = [
  {
    id: '2-portrait',
    label: '2 Foto Portrait',
    count: 2,
    orientation: 'portrait',
    cols: 2,
    rows: 1,
    slotW: 460,
    slotH: 610,
    padX: 66,
    padTop: 138,
    padBottom: 158,
    gap: 30,
  },
  {
    id: '2-landscape',
    label: '2 Foto Landscape',
    count: 2,
    orientation: 'landscape',
    cols: 1,
    rows: 2,
    slotW: 860,
    slotH: 540,
    padX: 74,
    padTop: 138,
    padBottom: 158,
    gap: 30,
  },
  {
    id: '3-landscape',
    label: '3 Foto Landscape',
    count: 3,
    orientation: 'landscape',
    cols: 1,
    rows: 3,
    slotW: 760,
    slotH: 460,
    padX: 68,
    padTop: 134,
    padBottom: 158,
    gap: 26,
  },
  {
    id: '4-portrait',
    label: '4 Foto Portrait',
    count: 4,
    orientation: 'portrait',
    cols: 2,
    rows: 2,
    slotW: 440,
    slotH: 560,
    padX: 62,
    padTop: 138,
    padBottom: 158,
    gap: 28,
  },
  {
    id: '4-landscape',
    label: '4 Foto Landscape',
    count: 4,
    orientation: 'landscape',
    cols: 1,
    rows: 4,
    slotW: 720,
    slotH: 420,
    padX: 68,
    padTop: 134,
    padBottom: 158,
    gap: 24,
  },
];

export const PHOTOBOOTH_FILTERS = [
  { id: 'normal', label: 'Natural', css: 'none' },
  { id: 'soft-pink', label: 'Soft Pink', css: 'brightness(1.05) saturate(1.12) contrast(0.96)' },
  { id: 'warm-film', label: 'Warm Film', css: 'sepia(0.24) contrast(1.04) brightness(1.03)' },
  { id: 'creamy', label: 'Creamy Glow', css: 'brightness(1.09) contrast(0.92) saturate(1.08)' },
  { id: 'bw', label: 'B&W Klasik', css: 'grayscale(1) contrast(1.12) brightness(1.03)' },
];

export function getLayoutGeometry(layoutId) {
  const layout = PHOTOBOOTH_LAYOUTS.find((l) => l.id === layoutId) || PHOTOBOOTH_LAYOUTS[3];
  const width = layout.padX * 2 + layout.cols * layout.slotW + (layout.cols - 1) * layout.gap;
  const height =
    layout.padTop + layout.padBottom + layout.rows * layout.slotH + (layout.rows - 1) * layout.gap;

  const slots = [];
  for (let r = 0; r < layout.rows; r++) {
    for (let c = 0; c < layout.cols; c++) {
      slots.push({
        x: layout.padX + c * (layout.slotW + layout.gap),
        y: layout.padTop + r * (layout.slotH + layout.gap),
        w: layout.slotW,
        h: layout.slotH,
      });
    }
  }

  return { layout, width, height, slots };
}

function drawRoundedRect(ctx, x, y, w, h, r) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + w, y, x + w, y + h, radius);
  ctx.arcTo(x + w, y + h, x, y + h, radius);
  ctx.arcTo(x, y + h, x, y, radius);
  ctx.arcTo(x, y, x + w, y, radius);
  ctx.closePath();
}

function drawBow(ctx, cx, cy, scale = 1, fill = '#F7C6D6', stroke = '#A92B58') {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(scale, scale);
  ctx.fillStyle = fill;
  ctx.strokeStyle = stroke;
  ctx.lineWidth = 2.8;
  ctx.lineJoin = 'round';

  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.bezierCurveTo(-18, -22, -46, -20, -48, -4);
  ctx.bezierCurveTo(-50, 12, -22, 16, 0, 0);
  ctx.fill();
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.bezierCurveTo(18, -22, 46, -20, 48, -4);
  ctx.bezierCurveTo(50, 12, 22, 16, 0, 0);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#E76B94';
  ctx.beginPath();
  ctx.moveTo(-4, 4);
  ctx.lineTo(-20, 28);
  ctx.lineTo(-9, 23);
  ctx.lineTo(-1, 8);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(4, 4);
  ctx.lineTo(20, 28);
  ctx.lineTo(9, 23);
  ctx.lineTo(1, 8);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(0, 1, 7.5, 0, Math.PI * 2);
  ctx.fillStyle = stroke;
  ctx.fill();
  ctx.restore();
}

function drawHeart(ctx, cx, cy, size, color) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(0, size * 0.35);
  ctx.bezierCurveTo(size * 0.55, -size * 0.25, size, size * 0.25, 0, size);
  ctx.bezierCurveTo(-size, size * 0.25, -size * 0.55, -size * 0.25, 0, size * 0.35);
  ctx.fill();
  ctx.restore();
}

function drawStrawberry(ctx, cx, cy, scale = 1) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(scale, scale);

  ctx.fillStyle = '#E53967';
  ctx.strokeStyle = '#9C183D';
  ctx.lineWidth = 2.6;
  ctx.beginPath();
  ctx.moveTo(0, -10);
  ctx.bezierCurveTo(-16, -10, -19, 7, -12, 19);
  ctx.bezierCurveTo(-7, 28, 7, 28, 12, 19);
  ctx.bezierCurveTo(19, 7, 16, -10, 0, -10);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#5C8D58';
  ctx.strokeStyle = '#3B6138';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.moveTo(-13, -8);
  ctx.quadraticCurveTo(0, -20, 13, -8);
  ctx.lineTo(0, -2);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#FFF9D6';
  [
    [-5, 4],
    [5, 4],
    [0, 12],
    [-5, 16],
    [5, 16],
  ].forEach(([dx, dy]) => {
    ctx.beginPath();
    ctx.arc(dx, dy, 1.6, 0, Math.PI * 2);
    ctx.fill();
  });

  ctx.restore();
}

function drawCrown(ctx, cx, cy, scale = 1) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(scale, scale);
  ctx.fillStyle = '#F8D482';
  ctx.strokeStyle = '#FFF8FA';
  ctx.lineWidth = 2.6;
  ctx.lineJoin = 'round';

  ctx.beginPath();
  ctx.moveTo(-28, 12);
  ctx.lineTo(-32, -10);
  ctx.lineTo(-12, 0);
  ctx.lineTo(0, -20);
  ctx.lineTo(12, 0);
  ctx.lineTo(32, -10);
  ctx.lineTo(28, 12);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#FFF8FA';
  ctx.beginPath();
  ctx.arc(0, -20, 3.8, 0, Math.PI * 2);
  ctx.arc(-32, -10, 3.2, 0, Math.PI * 2);
  ctx.arc(32, -10, 3.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawFourPointStar(ctx, cx, cy, r, color) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(0, -r);
  ctx.quadraticCurveTo(0, 0, r, 0);
  ctx.quadraticCurveTo(0, 0, 0, r);
  ctx.quadraticCurveTo(0, 0, -r, 0);
  ctx.quadraticCurveTo(0, 0, 0, -r);
  ctx.fill();
  ctx.restore();
}

function drawScallopedLaceFrame(ctx, x, y, w, h, step = 28) {
  ctx.save();
  ctx.strokeStyle = '#E8A5BC';
  ctx.lineWidth = 3;
  // Top & bottom scallops
  for (let px = x + step / 2; px < x + w - step / 3; px += step) {
    ctx.beginPath();
    ctx.arc(px, y, step / 2, 0, Math.PI, false);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(px, y + h, step / 2, Math.PI, Math.PI * 2, false);
    ctx.stroke();
  }
  // Left & right scallops
  for (let py = y + step / 2; py < y + h - step / 3; py += step) {
    ctx.beginPath();
    ctx.arc(x, py, step / 2, -Math.PI / 2, Math.PI / 2, false);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(x + w, py, step / 2, Math.PI / 2, (Math.PI * 3) / 2, false);
    ctx.stroke();
  }
  ctx.restore();
}

function drawWashiTape(ctx, cx, cy, angleRad, color = 'rgba(229, 57, 103, 0.35)') {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(angleRad);
  ctx.fillStyle = color;
  ctx.fillRect(-52, -13, 104, 26);
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.75)';
  ctx.setLineDash([4, 4]);
  ctx.lineWidth = 2;
  ctx.strokeRect(-52, -13, 104, 26);
  ctx.restore();
}

function drawPartyBunting(ctx, width) {
  const flagCount = 9;
  const span = width - 80;
  const step = span / flagCount;
  const colors = ['#F8D482', '#FFF8FA', '#F7A8C4'];

  ctx.save();
  ctx.strokeStyle = '#F8D482';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(40, 22);
  ctx.quadraticCurveTo(width / 2, 54, width - 40, 22);
  ctx.stroke();

  for (let i = 0; i < flagCount; i++) {
    const t1 = i / flagCount;
    const t2 = (i + 1) / flagCount;
    const x1 = 40 + t1 * span;
    const x2 = 40 + t2 * span;
    const xm = (x1 + x2) / 2;
    const sag1 = 22 + 4 * 32 * t1 * (1 - t1);
    const sag2 = 22 + 4 * 32 * t2 * (1 - t2);
    const tipY = Math.max(sag1, sag2) + 34;

    ctx.fillStyle = colors[i % colors.length];
    ctx.beginPath();
    ctx.moveTo(x1 + 3, sag1);
    ctx.lineTo(x2 - 3, sag2);
    ctx.lineTo(xm, tipY);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();
}

function drawCoverImage(ctx, img, slot, radius, filterCss) {
  ctx.save();
  drawRoundedRect(ctx, slot.x, slot.y, slot.w, slot.h, radius);
  ctx.clip();

  if (filterCss && filterCss !== 'none') {
    ctx.filter = filterCss;
  }

  const imgW = img.naturalWidth || img.width || slot.w;
  const imgH = img.naturalHeight || img.height || slot.h;
  const scale = Math.max(slot.w / imgW, slot.h / imgH);
  const drawW = imgW * scale;
  const drawH = imgH * scale;
  const dx = slot.x + (slot.w - drawW) / 2;
  const dy = slot.y + (slot.h - drawH) * 0.35;

  ctx.drawImage(img, dx, dy, drawW, drawH);
  ctx.restore();
}

export function renderPhotoboothCanvas(canvas, options) {
  if (!canvas) return;
  const {
    templateId = 'coquette',
    layoutId = '4-portrait',
    filterId = 'normal',
    images = [],
    caption = '',
  } = options;

  const { width, height, slots } = getLayoutGeometry(layoutId);
  canvas.width = width;
  canvas.height = height;

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const template =
    PHOTOBOOTH_TEMPLATES.find((t) => t.id === templateId) || PHOTOBOOTH_TEMPLATES[0];
  const filterObj = PHOTOBOOTH_FILTERS.find((f) => f.id === filterId) || PHOTOBOOTH_FILTERS[0];
  const finalCaption = (caption || '').trim() || template.footerDefault;

  // =========================================================================
  // 1. TEMPLATE BACKGROUNDS (5 COMPLETELY DISTINCT WORLDS!)
  // =========================================================================
  if (templateId === 'coquette') {
    // 1) COQUETTE LACE LETTER: Ivory stationery paper + real scalloped lace border
    ctx.fillStyle = '#FFFDF9';
    ctx.fillRect(0, 0, width, height);

    // Subtle soft blush inner mat
    ctx.fillStyle = '#FFF5F8';
    drawRoundedRect(ctx, 24, 24, width - 48, height - 48, 22);
    ctx.fill();

    drawScallopedLaceFrame(ctx, 24, 24, width - 48, height - 48, 30);

    drawBow(ctx, width / 2, 56, 1.08, '#F7C6D6', '#A92B58');
    ctx.fillStyle = '#A92B58';
    ctx.font = 'italic 700 28px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText('Coquette Keepsake', width / 2, 112);
  } else if (templateId === 'strawberry') {
    // 2) PICNIC GINGHAM BERRY: Authentic woven pink-strawberry gingham cloth!
    ctx.fillStyle = '#FFF9F5';
    ctx.fillRect(0, 0, width, height);

    const tile = 36;
    ctx.fillStyle = 'rgba(244, 143, 177, 0.28)';
    for (let x = 0; x < width; x += tile * 2) {
      ctx.fillRect(x, 0, tile, height);
    }
    for (let y = 0; y < height; y += tile * 2) {
      ctx.fillRect(0, y, width, tile);
    }

    // Cream scalloped bakery header label
    ctx.fillStyle = '#FFFFFF';
    ctx.strokeStyle = '#C62851';
    ctx.lineWidth = 3.5;
    drawRoundedRect(ctx, width / 2 - 235, 34, 470, 66, 33);
    ctx.fill();
    ctx.stroke();

    drawStrawberry(ctx, width / 2 - 190, 66, 0.95);
    drawStrawberry(ctx, width / 2 + 190, 66, 0.95);
    ctx.fillStyle = '#C62851';
    ctx.font = '800 26px Nunito, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('STRAWBERRY PICNIC', width / 2, 76);
  } else if (templateId === 'y2k') {
    // 3) Y2K CYBER CHROME: Bold dark berry-plum 2000s digicam + chrome silver!
    const grad = ctx.createLinearGradient(0, 0, width, height);
    grad.addColorStop(0, '#180E24');
    grad.addColorStop(0.5, '#34134A');
    grad.addColorStop(1, '#1C0F29');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);

    // Subtle Y2K cyber grid lines on dark background
    ctx.strokeStyle = 'rgba(255, 102, 179, 0.14)';
    ctx.lineWidth = 1.5;
    for (let x = 0; x < width; x += 48) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, height);
      ctx.stroke();
    }
    for (let y = 0; y < height; y += 48) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
      ctx.stroke();
    }

    // Metallic chrome outer bevel frame
    const chromeGrad = ctx.createLinearGradient(0, 0, width, 0);
    chromeGrad.addColorStop(0, '#C5CEDD');
    chromeGrad.addColorStop(0.5, '#FFFFFF');
    chromeGrad.addColorStop(1, '#AEB9CC');
    ctx.strokeStyle = chromeGrad;
    ctx.lineWidth = 6;
    drawRoundedRect(ctx, 20, 20, width - 40, height - 40, 20);
    ctx.stroke();

    // Camcorder REC badge top-left + stars
    ctx.fillStyle = '#FF3D7F';
    ctx.beginPath();
    ctx.arc(62, 62, 9, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '800 22px monospace';
    ctx.textAlign = 'left';
    ctx.fillText('REC', 80, 70);

    // Battery / HD HUD top-right
    ctx.strokeStyle = '#FF8AC6';
    ctx.lineWidth = 2.5;
    ctx.strokeRect(width - 108, 50, 44, 22);
    ctx.fillStyle = '#FF66B3';
    ctx.fillRect(width - 103, 55, 32, 12);

    // Center metallic title
    drawFourPointStar(ctx, width / 2 - 195, 64, 15, '#FFFFFF');
    drawFourPointStar(ctx, width / 2 + 195, 64, 15, '#FFFFFF');
    ctx.fillStyle = '#FF8AC6';
    ctx.font = '800 30px Nunito, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('INDAH CYBER CAM', width / 2, 74);
  } else if (templateId === 'vintage') {
    // 4) VINTAGE FILM 35MM: Matte analog black + sprocket holes + warm amber light leak!
    ctx.fillStyle = '#1C1719';
    ctx.fillRect(0, 0, width, height);

    // Subtle analog amber light leak wash on right edge
    const leak = ctx.createRadialGradient(width - 40, height * 0.28, 10, width - 40, height * 0.28, 340);
    leak.addColorStop(0, 'rgba(242, 138, 60, 0.24)');
    leak.addColorStop(1, 'rgba(242, 138, 60, 0)');
    ctx.fillStyle = leak;
    ctx.fillRect(0, 0, width, height);

    // Crisp 35mm sprocket perforations
    ctx.fillStyle = '#FAF3EB';
    for (let y = 38; y < height - 38; y += 54) {
      drawRoundedRect(ctx, 16, y, 24, 30, 5);
      ctx.fill();
      drawRoundedRect(ctx, width - 40, y, 24, 30, 5);
      ctx.fill();
    }

    ctx.fillStyle = '#F2AE5C';
    ctx.font = '700 22px monospace';
    ctx.textAlign = 'center';
    ctx.fillText('KODAK PORTRA 400  ·  DX 135-36', width / 2, 76);
  } else {
    // 5) BIRTHDAY PRINCESS GALA: Rich Velvet Cherry-Rose + Gold Bunting Flags + Crown!
    const grad = ctx.createLinearGradient(0, 0, 0, height);
    grad.addColorStop(0, '#9E1F4F');
    grad.addColorStop(0.55, '#BD2D63');
    grad.addColorStop(1, '#8C1944');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);

    // Champagne gold double royal frame
    ctx.strokeStyle = '#F8D482';
    ctx.lineWidth = 4;
    drawRoundedRect(ctx, 20, 20, width - 40, height - 40, 24);
    ctx.stroke();

    ctx.strokeStyle = 'rgba(248, 212, 130, 0.5)';
    ctx.lineWidth = 1.5;
    drawRoundedRect(ctx, 30, 30, width - 60, height - 60, 18);
    ctx.stroke();

    // Party bunting banner across top
    drawPartyBunting(ctx, width);

    // Royal crown & celebration heading
    drawCrown(ctx, width / 2, 72, 0.92);
    ctx.fillStyle = '#FFF8FA';
    ctx.font = 'italic 700 28px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText('Royal Birthday Gala', width / 2, 118);

    // Golden sparkle confetti dots
    const dots = [
      [82, height - 115, 11],
      [width - 82, height - 115, 11],
      [115, height - 56, 8],
      [width - 115, height - 56, 8],
    ];
    dots.forEach(([sx, sy, sr]) => drawFourPointStar(ctx, sx, sy, sr, '#F8D482'));
  }

  // =========================================================================
  // 2. RENDER PHOTO SLOTS (EACH TEMPLATE HAS ITS OWN FRAME TREATMENT!)
  // =========================================================================
  const slotRadius =
    templateId === 'vintage'
      ? 2
      : templateId === 'y2k'
        ? 18
        : templateId === 'strawberry'
          ? 6
          : 12;

  slots.forEach((slot, idx) => {
    const img = images[idx];

    // Picnic Gingham gets thick white Polaroid backing card behind each photo
    if (templateId === 'strawberry') {
      ctx.save();
      ctx.fillStyle = '#FFFFFF';
      ctx.shadowColor = 'rgba(130, 40, 68, 0.16)';
      ctx.shadowBlur = 14;
      ctx.shadowOffsetY = 6;
      drawRoundedRect(ctx, slot.x - 10, slot.y - 10, slot.w + 20, slot.h + 20, 8);
      ctx.fill();
      ctx.restore();
    }

    // Slot backing
    ctx.save();
    drawRoundedRect(ctx, slot.x, slot.y, slot.w, slot.h, slotRadius);
    ctx.fillStyle =
      templateId === 'vintage'
        ? '#2D2428'
        : templateId === 'y2k'
          ? '#2A173B'
          : templateId === 'birthday'
            ? '#7C153B'
            : '#FFFFFF';
    ctx.fill();
    ctx.restore();

    if (img) {
      drawCoverImage(ctx, img, slot, slotRadius, filterObj.css);
    } else {
      const darkSlot = templateId === 'vintage' || templateId === 'y2k' || templateId === 'birthday';
      ctx.save();
      drawRoundedRect(
        ctx,
        slot.x + 8,
        slot.y + 8,
        slot.w - 16,
        slot.h - 16,
        Math.max(4, slotRadius - 4)
      );
      ctx.setLineDash([8, 8]);
      ctx.strokeStyle =
        templateId === 'birthday'
          ? '#F8D482'
          : templateId === 'y2k'
            ? '#FF8AC6'
            : templateId === 'vintage'
              ? '#8B707A'
              : '#E76B94';
      ctx.lineWidth = 2.5;
      ctx.stroke();
      ctx.restore();

      ctx.fillStyle = darkSlot ? '#FFF8FA' : '#B8295C';
      ctx.font = '700 24px Nunito, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(`Slot Foto ${idx + 1}`, slot.x + slot.w / 2, slot.y + slot.h / 2 - 6);
      ctx.fillStyle = darkSlot ? '#EBD3DC' : '#6D4C57';
      ctx.font = '600 17px Nunito, sans-serif';
      ctx.fillText('Ambil kamera atau upload', slot.x + slot.w / 2, slot.y + slot.h / 2 + 24);
    }

    // Distinct slot border per template
    ctx.save();
    drawRoundedRect(ctx, slot.x, slot.y, slot.w, slot.h, slotRadius);
    if (templateId === 'y2k') {
      ctx.strokeStyle = '#E8ECF4';
      ctx.lineWidth = 5;
    } else if (templateId === 'birthday') {
      ctx.strokeStyle = '#F8D482';
      ctx.lineWidth = 4.5;
    } else if (templateId === 'vintage') {
      ctx.strokeStyle = '#4A3B41';
      ctx.lineWidth = 2;
    } else if (templateId === 'coquette') {
      ctx.strokeStyle = '#F2B8CC';
      ctx.lineWidth = 4;
    } else {
      ctx.strokeStyle = '#F7C6D6';
      ctx.lineWidth = 2;
    }
    ctx.stroke();
    ctx.restore();

    // Per-slot signature accent decorations!
    if (templateId === 'strawberry') {
      drawWashiTape(
        ctx,
        slot.x + slot.w / 2,
        slot.y - 8,
        idx % 2 === 0 ? -0.04 : 0.04,
        idx % 2 === 0 ? 'rgba(229, 57, 103, 0.34)' : 'rgba(92, 141, 88, 0.34)'
      );
    } else if (templateId === 'coquette' && idx === 0) {
      drawBow(ctx, slot.x + 22, slot.y + 12, 0.56, '#F7C6D6', '#A92B58');
    } else if (templateId === 'vintage') {
      ctx.fillStyle = '#F2AE5C';
      ctx.font = '700 15px monospace';
      ctx.textAlign = 'left';
      ctx.fillText(`◄ 0${idx + 1}A ►`, slot.x + 4, slot.y - 7);
    } else if (templateId === 'y2k') {
      drawFourPointStar(ctx, slot.x + slot.w - 18, slot.y + 18, 12, '#FFFFFF');
    }
  });

  // =========================================================================
  // 3. DISTINCT FOOTER CAPTION PER TEMPLATE
  // =========================================================================
  const footerCenterY = height - 80;

  if (templateId === 'vintage') {
    ctx.fillStyle = '#F2AE5C';
    ctx.font = '700 26px monospace';
    ctx.textAlign = 'center';
    ctx.fillText(finalCaption.toUpperCase(), width / 2, footerCenterY);
    ctx.fillStyle = '#D5BCC5';
    ctx.font = '600 16px monospace';
    ctx.fillText('WITH LOVE FROM HONEY BEE', width / 2, footerCenterY + 34);
  } else if (templateId === 'y2k') {
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '800 30px Nunito, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(finalCaption.toUpperCase(), width / 2, footerCenterY);
    ctx.fillStyle = '#FF8AC6';
    ctx.font = '700 17px monospace';
    ctx.fillText('★ WITH LOVE, HONEY BEE ★', width / 2, footerCenterY + 34);
  } else if (templateId === 'birthday') {
    ctx.fillStyle = '#F8D482';
    ctx.font = 'italic 700 36px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText(finalCaption, width / 2, footerCenterY);
    ctx.fillStyle = '#FFF8FA';
    ctx.font = '700 18px Nunito, sans-serif';
    ctx.fillText('with love, Honey Bee', width / 2, footerCenterY + 36);
  } else if (templateId === 'strawberry') {
    // Crisp white sticker pill behind picnic footer
    ctx.fillStyle = '#FFFFFF';
    ctx.strokeStyle = '#C62851';
    ctx.lineWidth = 3;
    drawRoundedRect(ctx, width / 2 - 260, footerCenterY - 36, 520, 82, 22);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#C62851';
    ctx.font = '800 28px Nunito, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(finalCaption, width / 2, footerCenterY - 2);
    ctx.fillStyle = '#5C8D58';
    ctx.font = '700 17px Nunito, sans-serif';
    ctx.fillText('with love, Honey Bee', width / 2, footerCenterY + 28);
  } else {
    // Coquette Lace Letter footer + wax seal heart
    ctx.fillStyle = '#A92B58';
    ctx.font = 'italic 700 34px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText(finalCaption, width / 2, footerCenterY);
    ctx.fillStyle = '#6D4C57';
    ctx.font = '700 17px Nunito, sans-serif';
    ctx.fillText('with love, Honey Bee', width / 2, footerCenterY + 34);
    drawHeart(ctx, width / 2 - 215, footerCenterY - 16, 15, '#E76B94');
    drawHeart(ctx, width / 2 + 215, footerCenterY - 16, 15, '#E76B94');
  }
}
