import * as THREE from 'three';

const FONT_KR = '"Noto Serif KR", "Batang", Georgia, serif';
const FONT_DISP = '"Cormorant Garamond", "Noto Serif KR", Georgia, serif';

export function makeBakedWallTexture(baseHex = '#f5f1e8', aoStrength = 0.16) {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');

  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, 512, 512);

  const vGrad = ctx.createLinearGradient(0, 0, 0, 512);
  vGrad.addColorStop(0.0, `rgba(48,40,28,${aoStrength * 1.15})`);
  vGrad.addColorStop(0.14, 'rgba(48,40,28,0)');
  vGrad.addColorStop(0.86, 'rgba(48,40,28,0)');
  vGrad.addColorStop(1.0, `rgba(48,40,28,${aoStrength * 1.25})`);
  ctx.fillStyle = vGrad;
  ctx.fillRect(0, 0, 512, 512);

  ctx.fillStyle = 'rgba(42,34,22,0.015)';
  for (let i = 0; i < 2400; i++) {
    ctx.fillRect(Math.random() * 512, Math.random() * 512, 2, 2);
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.anisotropy = 8;
  return tex;
}

export function makeEpoxyFloorTexture() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#dad5ca';
  ctx.fillRect(0, 0, 512, 512);

  for (let i = 0; i < 90; i++) {
    const x = Math.random() * 512;
    const y = Math.random() * 512;
    const r = 30 + Math.random() * 90;
    const g = ctx.createRadialGradient(x, y, 2, x, y, r);
    const bright = Math.random() > 0.5 ? '255,250,240' : '152,144,132';
    g.addColorStop(0, `rgba(${bright},0.07)`);
    g.addColorStop(1, `rgba(${bright},0)`);
    ctx.fillStyle = g;
    ctx.fillRect(x - r, y - r, r * 2, r * 2);
  }

  ctx.strokeStyle = 'rgba(85,78,68,0.06)';
  ctx.lineWidth = 1;
  ctx.strokeRect(0.5, 0.5, 511, 511);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(16, 16);
  tex.anisotropy = 16;
  return tex;
}

export function makeStoneTunnelTexture() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#38383d';
  ctx.fillRect(0, 0, 512, 512);

  for (let row = 0; row < 16; row++) {
    const y = row * 32;
    const off = (row % 2) * 32;
    for (let col = -1; col < 9; col++) {
      const x = col * 64 + off;
      const shade = 46 + Math.floor(Math.random() * 28);
      ctx.fillStyle = `rgb(${shade + 2},${shade + 1},${shade})`;
      ctx.fillRect(x + 2, y + 2, 60, 28);
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 2);
  return tex;
}

// Classical editorial wall numeral (Cormorant Garamond) + hairline + Noto Serif KR caption
export function makeWallNumberTexture(numStr, title = '', sub = '', align = 'left') {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 768;
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, 1024, 768);

  const x = align === 'left' ? 32 : align === 'right' ? 992 : 512;
  ctx.textAlign = align;
  ctx.textBaseline = 'alphabetic';

  ctx.fillStyle = '#1b1917';
  ctx.font = `600 330px ${FONT_DISP}`;
  ctx.fillText(numStr, x, 335);

  if (title) {
    ctx.fillStyle = 'rgba(27,25,23,0.24)';
    if (align === 'left') ctx.fillRect(32, 392, 420, 2);
    else if (align === 'right') ctx.fillRect(572, 392, 420, 2);
    else ctx.fillRect(302, 392, 420, 2);

    ctx.fillStyle = '#1b1917';
    ctx.font = `700 46px ${FONT_KR}`;
    ctx.fillText(title, x, 468);
  }

  if (sub) {
    ctx.fillStyle = '#5c564e';
    ctx.font = `400 30px ${FONT_KR}`;
    ctx.fillText(sub, x, 526);
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 16;
  tex.needsUpdate = true;
  return tex;
}

export function makeLobbyWallTexture() {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 512;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#f5f1e8';
  ctx.fillRect(0, 0, 1024, 512);

  ctx.fillStyle = '#eab308';
  ctx.fillRect(68, 86, 72, 6);

  ctx.fillStyle = '#1b1917';
  ctx.font = `700 66px ${FONT_KR}`;
  ctx.fillText('올리버 트위스트 회고전', 68, 192);

  ctx.fillStyle = '#5c564e';
  ctx.font = `500 28px ${FONT_KR}`;
  ctx.fillText('활자의 부피 · 찰스 디킨스 (1838)', 68, 254);

  ctx.fillStyle = '#1b1917';
  ctx.font = `italic 600 36px ${FONT_DISP}`;
  ctx.fillText('“Please, sir, I want some more.”', 68, 342);

  ctx.fillStyle = '#6e675d';
  ctx.font = `400 21px ${FONT_KR}`;
  ctx.fillText('쉰세 장의 원문 · 십육만 개의 활자 · 열두 개의 방', 68, 408);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 16;
  return tex;
}

export function makeTypoPortraitTexture(char) {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#faf7f0';
  ctx.fillRect(0, 0, 512, 512);

  ctx.fillStyle = char.accent || '#eab308';
  ctx.beginPath();
  ctx.arc(256, 188, 72, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#1b1917';
  ctx.beginPath();
  ctx.arc(256, 188, 50, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#1b1917';
  ctx.beginPath();
  ctx.ellipse(256, 355, 114, 90, 0, Math.PI, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#1b1917';
  ctx.font = `700 32px ${FONT_KR}`;
  ctx.textAlign = 'center';
  ctx.fillText(char.name, 256, 418);

  ctx.fillStyle = '#5c564e';
  ctx.font = `italic 500 24px ${FONT_DISP}`;
  ctx.fillText(`${char.en} · ${char.mentions}`, 256, 458);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 16;
  return tex;
}

export function makePoemTopTexture(poem, idx) {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 640;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#faf8f3';
  ctx.fillRect(0, 0, 512, 640);

  ctx.strokeStyle = 'rgba(27,25,23,0.16)';
  ctx.lineWidth = 2;
  ctx.strokeRect(18, 18, 476, 604);

  ctx.fillStyle = '#eab308';
  ctx.fillRect(42, 46, 56, 5);

  ctx.fillStyle = '#6b6358';
  ctx.font = `500 20px ${FONT_KR}`;
  ctx.fillText(poem.category, 42, 92);

  ctx.fillStyle = '#1b1917';
  ctx.font = `700 36px ${FONT_KR}`;
  ctx.fillText(poem.title, 42, 150);

  ctx.fillStyle = '#3b3732';
  ctx.font = `400 21px ${FONT_KR}`;
  const lines = poem.body.split('\n').slice(0, 10);
  lines.forEach((line, i) => {
    ctx.fillText(line.slice(0, 21), 42, 218 + i * 35);
  });

  ctx.fillStyle = '#5c564e';
  ctx.font = `500 18px ${FONT_KR}`;
  ctx.fillText('눌러서 한 장 품에 넣기 →', 42, 588);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 16;
  return tex;
}

export function makeEssayRollTexture(essay) {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 1024;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#faf7f0';
  ctx.fillRect(0, 0, 512, 1024);

  ctx.fillStyle = '#eab308';
  ctx.fillRect(42, 48, 428, 5);

  ctx.fillStyle = '#6b6358';
  ctx.font = `500 19px ${FONT_KR}`;
  ctx.fillText(essay.category, 42, 96);

  ctx.fillStyle = '#1b1917';
  ctx.font = `700 32px ${FONT_KR}`;
  const t1 = essay.title.slice(0, 13);
  const t2 = essay.title.slice(13);
  ctx.fillText(t1, 42, 154);
  if (t2) ctx.fillText(t2, 42, 198);

  ctx.fillStyle = '#332f2a';
  ctx.font = `400 19.5px ${FONT_KR}`;
  const fullText = essay.paragraphs.join(' ');
  let y = 266;
  const lineLen = 20;
  for (let i = 0; i < fullText.length && y < 960; i += lineLen) {
    ctx.fillText(fullText.slice(i, i + lineLen), 42, y);
    y += 33;
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 16;
  return tex;
}

export function makeWorkhouseScreenTexture() {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 512;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#161412';
  ctx.fillRect(0, 0, 1024, 512);

  ctx.fillStyle = '#eab308';
  ctx.font = `600 28px ${FONT_DISP}`;
  ctx.fillText('LONDON, 1834 · NEW POOR LAW', 72, 96);

  ctx.fillStyle = '#faf7f0';
  ctx.font = `700 66px ${FONT_KR}`;
  ctx.fillText('같은 그릇, 다른 목소리', 72, 200);

  ctx.fillStyle = '#c8c1b4';
  ctx.font = `400 29px ${FONT_KR}`;
  ctx.fillText('하루 세 번 묽은 죽 한 국자 · 아홉 살의 청원', 72, 276);

  ctx.fillStyle = '#eab308';
  ctx.font = `italic 600 44px ${FONT_DISP}`;
  ctx.fillText('“Please, sir, I want some more.”', 72, 386);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 16;
  return tex;
}

export function makeNextWallTexture(word = '더 주세요', wish = '') {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 512;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#eab308';
  ctx.fillRect(0, 0, 1024, 512);

  ctx.fillStyle = '#1b1917';
  ctx.textAlign = 'center';
  ctx.font = `700 104px ${FONT_KR}`;
  ctx.fillText(word, 512, 205);

  ctx.font = `500 28px ${FONT_KR}`;
  ctx.fillText('당신의 단어를 적으면 선율이 됩니다', 512, 294);

  if (wish) {
    ctx.fillStyle = 'rgba(27,25,23,0.84)';
    ctx.font = `500 25px ${FONT_KR}`;
    ctx.fillText(`“${wish}”`, 512, 382);
  } else {
    ctx.fillStyle = 'rgba(27,25,23,0.6)';
    ctx.font = `400 23px ${FONT_KR}`;
    ctx.fillText('앞의 노란 점을 눌러 당신의 한 문장을 남기라', 512, 382);
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 16;
  return tex;
}

export function makeConstellationLabelTexture(name) {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 64;
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, 256, 64);
  ctx.fillStyle = '#f3c950';
  ctx.font = `500 26px ${FONT_KR}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(name, 128, 32);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function makeCrateLabelTexture(art, idx) {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 256;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#1b1917';
  ctx.fillRect(0, 0, 512, 256);
  ctx.fillStyle = '#eab308';
  ctx.font = `600 26px ${FONT_DISP}`;
  ctx.fillText(`NO. ${String(idx + 1).padStart(2, '0')} · ${art.chapter}`, 32, 68);
  ctx.fillStyle = '#faf7f0';
  ctx.font = `700 34px ${FONT_KR}`;
  ctx.fillText(art.name, 32, 138);
  ctx.fillStyle = '#bdb5a8';
  ctx.font = `400 20px ${FONT_KR}`;
  ctx.fillText(art.desc.slice(0, 26) + (art.desc.length > 26 ? '…' : ''), 32, 198);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 16;
  return tex;
}
