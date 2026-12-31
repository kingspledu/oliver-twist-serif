import './styles/main.css';
import * as THREE from 'three';
import {
  ROOMS,
  NOVEL_STATS,
  POEMS,
  getAllArchiveRecords,
} from './data/exhibitionData.js';
import { buildExhibition } from './scene/buildExhibition.js';
import { GallerySoundEngine, textToSequence } from './audio/soundEngine.js';
import { SlowTourController, YT_TOUR_SUMMARIES } from './tour/tourController.js';

const ROMAN_STEPS = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII'];

// Bind guide selection cards immediately (before async font loading) so early clicks are never lost
let selectedGuide = 'minjun';
let onGuideChanged = null;

function syncGuideCardsUI() {
  document.querySelectorAll('.guide-card').forEach((card) => {
    const active = card.dataset.guide === selectedGuide;
    card.classList.toggle('active', active);
    card.setAttribute('aria-pressed', active ? 'true' : 'false');
  });
  const btn = document.getElementById('tourGuideToggle');
  if (btn) {
    btn.textContent = selectedGuide === 'minjun' ? '안내자: 민준 (유튜버)' : '안내자: 서연 (스토리텔러)';
  }
}

document.querySelectorAll('.guide-card').forEach((card) => {
  card.addEventListener('click', () => {
    selectedGuide = card.dataset.guide === 'seoyeon' ? 'seoyeon' : 'minjun';
    syncGuideCardsUI();
    if (onGuideChanged) onGuideChanged(selectedGuide);
  });
});
syncGuideCardsUI();

// Wait for Noto Serif KR & Cormorant Garamond before painting 3D wall textures
async function waitForSerifFonts() {
  if (!document.fonts || !document.fonts.ready) return;
  await Promise.race([
    Promise.all([
      document.fonts.load('700 48px "Noto Serif KR"').catch(() => {}),
      document.fonts.load('600 96px "Cormorant Garamond"').catch(() => {}),
      document.fonts.ready,
    ]),
    new Promise((res) => setTimeout(res, 1800)),
  ]);
}

async function initApp() {
  await waitForSerifFonts();

  const canvas = document.getElementById('c');
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.06;

  const scene = new THREE.Scene();
  const initialFov = window.innerWidth / window.innerHeight < 0.78 ? 68 : 56;
  const camera = new THREE.PerspectiveCamera(initialFov, window.innerWidth / window.innerHeight, 0.1, 150);
  camera.position.set(0, 1.65, 25.8);

  const exhibition = buildExhibition(scene, camera);
  const sound = new GallerySoundEngine();

  const STORAGE_WISH = 'oliver_serif_wish';
  const STORAGE_WORD = 'oliver_serif_word';
  const STORAGE_COLLECTED = 'oliver_serif_collected';

  let savedWish = localStorage.getItem(STORAGE_WISH) || '';
  let savedWord = new URLSearchParams(window.location.search).get('word') || localStorage.getItem(STORAGE_WORD) || '더 주세요';
  let collectedIds = new Set(JSON.parse(localStorage.getItem(STORAGE_COLLECTED) || '[]'));

  exhibition.updateNextWall(savedWord, savedWish);
  sound.setNextRoomWord(savedWord);

  // =========================================================================
  // EXACT CONTROLS + WALKABLE DOORWAYS
  // =========================================================================
  let yaw = 0;
  let pitch = 0;
  let targetYaw = 0;
  let targetPitch = 0;
  let targetPos = new THREE.Vector3(0, 1.65, 25.8);
  let glideActive = false;
  let velocity = new THREE.Vector3();

  let isPointerDown = false;
  let hasDragged = false;
  let pointerStart = { x: 0, y: 0 };
  let pointerPrev = { x: 0, y: 0 };

  let inExhibition = false;
  let isSkyLocked = false;
  let isNightMode = false;
  let isTourActive = false;
  let tourIndex = 0;
  let currentRoom = ROOMS[0];
  let hoveredLabel = '';
  let roomCaptionTimer = null;

  const keys = new Set();
  window.addEventListener('keydown', (e) => {
    if (document.activeElement && ['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) return;
    keys.add(e.code);
    if (e.code === 'Escape') closeAllOverlays();
  });
  window.addEventListener('keyup', (e) => keys.delete(e.code));
  canvas.addEventListener('wheel', (e) => e.preventDefault(), { passive: false });

  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();
  const interactableMeshes = exhibition.interactables.map((i) => i.mesh);
  const interactMap = new Map(exhibition.interactables.map((i) => [i.mesh, i]));

  const capWrapEl = document.getElementById('capWrap');
  const capEl = document.getElementById('cap');
  const epigraphEl = document.getElementById('epigraph');

  function setCaption(text, epigraph = '', autoHideMs = 0) {
    if (roomCaptionTimer) {
      clearTimeout(roomCaptionTimer);
      roomCaptionTimer = null;
    }
    if (!text) {
      capWrapEl.classList.add('hidden');
      epigraphEl.classList.add('hidden');
      return;
    }
    capEl.textContent = text;
    capWrapEl.classList.remove('hidden');
    if (epigraph) {
      epigraphEl.textContent = epigraph;
      epigraphEl.classList.remove('hidden');
    } else {
      epigraphEl.classList.add('hidden');
    }
    if (autoHideMs > 0) {
      roomCaptionTimer = setTimeout(() => {
        if (!hoveredLabel) {
          capWrapEl.classList.add('hidden');
          epigraphEl.classList.add('hidden');
        }
      }, autoHideMs);
    }
  }

  canvas.addEventListener('pointerdown', (e) => {
    if (!inExhibition || e.button !== 0) return;
    isPointerDown = true;
    hasDragged = false;
    pointerStart = { x: e.clientX, y: e.clientY };
    pointerPrev = { x: e.clientX, y: e.clientY };
  });

  window.addEventListener('pointermove', (e) => {
    if (!inExhibition) return;

    if (isPointerDown) {
      const totalMove = Math.hypot(e.clientX - pointerStart.x, e.clientY - pointerStart.y);
      if (totalMove > 4) {
        hasDragged = true;
        canvas.classList.add('drag');
      }
      if (hasDragged) {
        const dx = e.clientX - pointerPrev.x;
        const dy = e.clientY - pointerPrev.y;
        targetYaw += dx * 0.0042;
        targetPitch = THREE.MathUtils.clamp(targetPitch + dy * 0.0036, -0.68, 1.44);
        if (isSkyLocked && targetPitch < 0.85) {
          isSkyLocked = false;
          bSkyBtn.classList.remove('active');
          skyBannerEl.classList.add('hidden');
        }
        pointerPrev = { x: e.clientX, y: e.clientY };
      }
      return;
    }

    pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
    pointer.y = -(e.clientY / window.innerHeight) * 2 + 1;
    raycaster.setFromCamera(pointer, camera);
    const hits = raycaster.intersectObjects(interactableMeshes, false);
    if (hits.length > 0 && hits[0].distance < 16) {
      const item = interactMap.get(hits[0].object);
      if (item) {
        hoveredLabel = item.label;
        canvas.classList.add('poi');
        setCaption(item.label, '', 0);
        return;
      }
    }
    if (hoveredLabel) {
      hoveredLabel = '';
      canvas.classList.remove('poi');
      setCaption('', '', 0);
    }
  });

  window.addEventListener('pointerup', (e) => {
    if (!isPointerDown) return;
    isPointerDown = false;
    canvas.classList.remove('drag');
    if (!inExhibition || hasDragged) return;

    pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
    pointer.y = -(e.clientY / window.innerHeight) * 2 + 1;
    raycaster.setFromCamera(pointer, camera);

    const hits = raycaster.intersectObjects(interactableMeshes, false);
    if (hits.length > 0 && hits[0].distance < 17) {
      const item = interactMap.get(hits[0].object);
      if (item) {
        sound.playClick();
        const payload = item.onClick();
        if (payload?.action === 'openWish') openWishModal();
        else if (payload?.action === 'openWord') openWordModal();
        else if (payload) openDetailModal(payload);
        return;
      }
    }

    if (pitch < 0.9) {
      const floorHits = raycaster.intersectObject(exhibition.floorMesh, false);
      if (floorHits.length > 0 && floorHits[0].distance < 34) {
        const pt = floorHits[0].point;
        const clamped = clampToGallery(pt.x, pt.z);
        targetPos.set(clamped.x, 1.65, clamped.z);
        glideActive = true;
        velocity.set(0, 0, 0);
        if (isTourActive) stopTour();
      }
    }
  });

  const DOORWAYS = [
    { minX: -1.85, maxX: 1.85, minZ: 18.8, maxZ: 21.2 },
    { minX: -1.85, maxX: 1.85, minZ: -21.2, maxZ: -18.8 },
    { minX: -6.2, maxX: -3.8, minZ: 11.0, maxZ: 15.0 },
    { minX: -6.2, maxX: -3.8, minZ: 0.0, maxZ: 4.0 },
    { minX: -6.2, maxX: -3.8, minZ: -12.0, maxZ: -8.0 },
    { minX: 3.8, maxX: 6.2, minZ: 11.0, maxZ: 15.0 },
    { minX: 3.8, maxX: 6.2, minZ: 0.0, maxZ: 4.0 },
    { minX: 3.8, maxX: 6.2, minZ: -12.0, maxZ: -8.0 },
    { minX: -20.2, maxX: -17.8, minZ: 0.4, maxZ: 3.6 },
    { minX: 17.8, maxX: 20.2, minZ: 11.4, maxZ: 14.6 },
    { minX: 17.8, maxX: 20.2, minZ: -11.6, maxZ: -8.4 },
  ];

  function isWalkable(x, z) {
    for (const r of ROOMS) {
      const hw = r.w / 2 - 0.65;
      const hd = r.d / 2 - 0.65;
      if (x >= r.x - hw && x <= r.x + hw && z >= r.z - hd && z <= r.z + hd) return true;
    }
    for (const d of DOORWAYS) {
      if (x >= d.minX && x <= d.maxX && z >= d.minZ && z <= d.maxZ) return true;
    }
    return false;
  }

  function clampToGallery(x, z, prevX = null, prevZ = null) {
    if (isWalkable(x, z)) return { x, z };
    if (prevX !== null && prevZ !== null) {
      if (isWalkable(x, prevZ)) return { x, z: prevZ };
      if (isWalkable(prevX, z)) return { x: prevX, z };
      return { x: prevX, z: prevZ };
    }
    let best = { x: THREE.MathUtils.clamp(x, -28, 28), z: THREE.MathUtils.clamp(z, -27, 27) };
    let minD = Infinity;
    for (const r of ROOMS) {
      const cx = THREE.MathUtils.clamp(x, r.x - r.w / 2 + 0.72, r.x + r.w / 2 - 0.72);
      const cz = THREE.MathUtils.clamp(z, r.z - r.d / 2 + 0.72, r.z + r.d / 2 - 0.72);
      const d = Math.hypot(x - cx, z - cz);
      if (d < minD) {
        minD = d;
        best = { x: cx, z: cz };
      }
    }
    for (const dw of DOORWAYS) {
      const cx = THREE.MathUtils.clamp(x, dw.minX, dw.maxX);
      const cz = THREE.MathUtils.clamp(z, dw.minZ, dw.maxZ);
      const d = Math.hypot(x - cx, z - cz);
      if (d < minD) {
        minD = d;
        best = { x: cx, z: cz };
      }
    }
    return best;
  }

  function detectRoom(x, z) {
    for (const r of ROOMS) {
      if (x >= r.x - r.w / 2 && x <= r.x + r.w / 2 && z >= r.z - r.d / 2 && z <= r.z + r.d / 2) {
        return r;
      }
    }
    return currentRoom;
  }

  function teleportToRoom(roomId) {
    const r = ROOMS.find((item) => item.id === roomId);
    if (!r) return;
    if (isSkyLocked) toggleSkyMode(false);
    targetPos.set(r.spawn[0], 1.65, r.spawn[2]);
    glideActive = true;
    velocity.set(0, 0, 0);
    const dx = r.lookAt[0] - r.spawn[0];
    const dz = r.lookAt[2] - r.spawn[2];
    targetYaw = Math.atan2(-dx, -dz);
    targetPitch = 0;
    sound.playClick();
  }

  // Minimap
  const minimapSvg = document.getElementById('minimap');
  const roomRectEls = new Map();
  let playerDotEl = null;

  function buildMinimap() {
    const ns = 'http://www.w3.org/2000/svg';
    minimapSvg.innerHTML = '';

    ROOMS.forEach((r) => {
      const [x, y, w, h] = r.mapRect;
      const rect = document.createElementNS(ns, 'rect');
      rect.setAttribute('x', x);
      rect.setAttribute('y', y);
      rect.setAttribute('width', w);
      rect.setAttribute('height', h);
      rect.setAttribute('class', `mm-room ${r.id === 'next' ? 'next-room' : ''}`);
      rect.setAttribute('tabindex', '0');
      rect.setAttribute('role', 'button');
      rect.setAttribute('aria-label', `${r.name}으로 이동`);
      rect.addEventListener('click', () => {
        if (isTourActive) stopTour();
        teleportToRoom(r.id);
      });
      rect.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          teleportToRoom(r.id);
        }
      });
      minimapSvg.appendChild(rect);
      roomRectEls.set(r.id, rect);

      const text = document.createElementNS(ns, 'text');
      text.setAttribute('x', x + w / 2);
      text.setAttribute('y', y + h / 2);
      text.setAttribute('class', 'mm-label');
      text.textContent = r.short;
      minimapSvg.appendChild(text);
    });

    playerDotEl = document.createElementNS(ns, 'circle');
    playerDotEl.setAttribute('id', 'md');
    playerDotEl.setAttribute('r', '4.2');
    minimapSvg.appendChild(playerDotEl);
  }

  function updateMinimapDot(px, pz) {
    if (!playerDotEl) return;
    const sx = 110 + (px / 29) * 98;
    const sy = 110 + (pz / 28) * 94;
    playerDotEl.setAttribute('cx', sx.toFixed(1));
    playerDotEl.setAttribute('cy', sy.toFixed(1));
  }
  buildMinimap();

  // UI Controls
  const introEl = document.getElementById('intro');
  const enter3dBtn = document.getElementById('enter3d');
  const enterBookBtn = document.getElementById('enterBook');
  const topEl = document.getElementById('top');
  const mapWrapEl = document.getElementById('mapWrap');
  const aboutBtn = document.getElementById('about');
  const bNightBtn = document.getElementById('bNight');
  const bSkyBtn = document.getElementById('bSky');
  const bSkyCloseBtn = document.getElementById('bSkyClose');
  const skyBannerEl = document.getElementById('skyBanner');
  const bTourBtn = document.getElementById('bTour');
  const tourbarEl = document.getElementById('tourbar');
  const bBookBtn = document.getElementById('bBook');
  const bSoundBtn = document.getElementById('bSound');
  const homeBtn = document.getElementById('home');

  function setNightState(night) {
    isNightMode = night;
    document.body.classList.toggle('night', isNightMode);
    bNightBtn.textContent = isNightMode ? '등불 켜기' : '등불 끄기';
    exhibition.setNightMode(isNightMode);
  }

  // Default: atmospheric night/flashlight mode ON
  setNightState(true);

  const mapToggleBtn = document.getElementById('mapToggleBtn');
  const tourCollapseBtn = document.getElementById('tourCollapseBtn');
  const isMobileViewport = () => window.matchMedia('(max-width: 768px), (max-height: 540px)').matches;

  function setMapCollapsed(collapsed) {
    mapWrapEl.classList.toggle('collapsed', collapsed);
    if (mapToggleBtn) {
      mapToggleBtn.textContent = collapsed ? '지도 펼치기' : '지도 접기';
      mapToggleBtn.setAttribute('aria-expanded', collapsed ? 'false' : 'true');
    }
  }

  function setTourCollapsed(collapsed) {
    tourbarEl.classList.toggle('collapsed', collapsed);
    if (tourCollapseBtn) {
      tourCollapseBtn.textContent = collapsed ? '안내문 펼치기' : '접기';
      tourCollapseBtn.setAttribute('aria-expanded', collapsed ? 'false' : 'true');
    }
  }

  if (mapToggleBtn) {
    mapToggleBtn.addEventListener('click', () => {
      const nextCollapsed = !mapWrapEl.classList.contains('collapsed');
      setMapCollapsed(nextCollapsed);
      if (!nextCollapsed && isMobileViewport()) setTourCollapsed(true);
    });
  }
  if (tourCollapseBtn) {
    tourCollapseBtn.addEventListener('click', () => {
      const nextCollapsed = !tourbarEl.classList.contains('collapsed');
      setTourCollapsed(nextCollapsed);
      if (!nextCollapsed && isMobileViewport()) setMapCollapsed(true);
    });
  }

  function enterExhibition() {
    inExhibition = true;
    introEl.classList.add('hidden');
    topEl.classList.remove('hidden');
    mapWrapEl.classList.remove('hidden');
    bNightBtn.classList.remove('hidden');

    // On mobile: request fullscreen + collapse minimap and tour guide bar for unobstructed 3D view
    if (isMobileViewport()) {
      setMapCollapsed(true);
      setTourCollapsed(true);
      const docEl = document.documentElement;
      const reqFs = docEl.requestFullscreen || docEl.webkitRequestFullscreen;
      if (reqFs) {
        try { Promise.resolve(reqFs.call(docEl)).catch(() => {}); } catch {}
      }
    }

    updateRoomUI(currentRoom);

    // Default ON: ambient melody + slow guided walking tour with Gemini TTS narration
    if (!sound.enabled) {
      const on = sound.toggle();
      if (sound.master) sound.master.gain.value = 0.085;
      bSoundBtn.textContent = on ? '선율 켜짐' : '선율 꺼짐';
      bSoundBtn.classList.toggle('active', on);
    }
    if (!isTourActive) {
      startTour();
    }
  }

  enter3dBtn.disabled = false;
  enter3dBtn.textContent = '전시장으로 걸어 들어가기';
  enter3dBtn.addEventListener('click', enterExhibition);
  enterBookBtn.addEventListener('click', () => openBookModal('room'));

  homeBtn.addEventListener('click', () => {
    if (isTourActive) stopTour();
    if (isSkyLocked) toggleSkyMode(false);
    closeAllOverlays();
    inExhibition = false;
    introEl.classList.remove('hidden');
    topEl.classList.add('hidden');
    capWrapEl.classList.add('hidden');
    mapWrapEl.classList.add('hidden');
    bNightBtn.classList.add('hidden');
  });

  function updateRoomUI(room) {
    if (!hoveredLabel) {
      setCaption(room.name, room.epigraph || '', 4400);
    }
    aboutBtn.textContent = `${room.name} 기록 읽기`;
    roomRectEls.forEach((el, id) => el.classList.toggle('active', id === room.id));
    sound.setRoom(room.id);
  }

  bNightBtn.addEventListener('click', () => {
    setNightState(!isNightMode);
    sound.playClick();
  });

  function toggleSkyMode(force) {
    isSkyLocked = typeof force === 'boolean' ? force : !isSkyLocked;
    bSkyBtn.classList.toggle('active', isSkyLocked);
    skyBannerEl.classList.toggle('hidden', !isSkyLocked);
    if (isSkyLocked) {
      targetPitch = 1.4;
      if (isTourActive) stopTour();
    } else {
      targetPitch = 0;
    }
  }
  bSkyBtn.addEventListener('click', () => toggleSkyMode());
  bSkyCloseBtn.addEventListener('click', () => toggleSkyMode(false));

  bSoundBtn.addEventListener('click', () => {
    const on = sound.toggle();
    bSoundBtn.textContent = on ? '선율 켜짐' : '선율 꺼짐';
    bSoundBtn.classList.toggle('active', on);
  });

  // Guided Tour (Slow Museum Walk + 2 Selectable Guides: Minjun / Seoyeon)
  const tourGuideToggleBtn = document.getElementById('tourGuideToggle');

  const tour = new SlowTourController(
    ROOMS,
    (stepIdx, total, room, guide) => {
      document.getElementById('tourStep').textContent = `${ROMAN_STEPS[stepIdx]} / XII`;
      document.getElementById('tourTitle').textContent = room.name;
      document.getElementById('tourText').textContent =
        guide === 'minjun' ? (YT_TOUR_SUMMARIES[room.id] || room.tourText) : room.tourText;
    },
    () => stopTour()
  );

  onGuideChanged = (g) => {
    tour.setGuide(g, camera.position, currentRoom.id);
  };

  if (tourGuideToggleBtn) {
    tourGuideToggleBtn.addEventListener('click', () => {
      selectedGuide = selectedGuide === 'seoyeon' ? 'minjun' : 'seoyeon';
      syncGuideCardsUI();
      tour.setGuide(selectedGuide, camera.position, currentRoom.id);
    });
  }
  syncGuideCardsUI();

  function startTour() {
    isTourActive = true;
    if (isSkyLocked) toggleSkyMode(false);
    glideActive = false;
    velocity.set(0, 0, 0);
    // Double-check against active card in DOM so audio always matches visible selection
    const activeCard = document.querySelector('.guide-card.active');
    if (activeCard?.dataset.guide) selectedGuide = activeCard.dataset.guide;
    tour.guide = selectedGuide;
    syncGuideCardsUI();
    bTourBtn.classList.add('active');
    tourbarEl.classList.remove('hidden');
    tour.start(camera.position, currentRoom.id);
  }

  function stopTour() {
    isTourActive = false;
    tour.stop();
    bTourBtn.classList.remove('active');
    tourbarEl.classList.add('hidden');
  }

  bTourBtn.addEventListener('click', () => (isTourActive ? stopTour() : startTour()));
  document.getElementById('tourStop').addEventListener('click', stopTour);
  document.getElementById('tourNext').addEventListener('click', () => tour.next(camera.position, currentRoom.id));

  // Drawer
  const drawerEl = document.getElementById('drawer');
  const allRecords = getAllArchiveRecords();

  aboutBtn.addEventListener('click', () => openDrawer(currentRoom));
  document.getElementById('drawerClose').addEventListener('click', () => drawerEl.classList.add('hidden'));

  function openDrawer(room) {
    document.getElementById('drawerSub').textContent = room.subtitle;
    document.getElementById('drawerTitle').textContent = room.name;

    const roomRecs = allRecords.filter((rec) => rec.roomId === room.id);
    const body = document.getElementById('drawerBody');
    body.innerHTML = `
      ${room.epigraph ? `<div class="drawer-epigraph">${room.epigraph}</div>` : ''}
      <div class="stat-strip">
        ${room.stats.map((s) => `<div class="stat-box"><strong>${s.value}</strong><span>${s.label}</span></div>`).join('')}
      </div>
      <p>${room.narrative}</p>
      <div class="material-note">${room.material}</div>
      ${roomRecs.length > 0 ? `<h3 style="margin-top:20px;font-size:13.5px;font-weight:700;">이 방에 남겨진 기록 (${roomRecs.length})</h3><div class="drawer-list" id="drawerRecList"></div>` : ''}
    `;

    const recList = document.getElementById('drawerRecList');
    if (recList) {
      roomRecs.forEach((rec, i) => {
        const btn = document.createElement('button');
        btn.className = 'record-item';
        btn.innerHTML = `
          <div class="rec-meta">${rec.eyebrow || ''}</div>
          <div class="rec-title">${rec.title}</div>
          <div class="rec-desc">${(rec.desc || rec.subtitle || '').slice(0, 82)}</div>
        `;
        btn.addEventListener('click', () => openDetailFromRecord(rec, roomRecs, i));
        recList.appendChild(btn);
      });
    }
    drawerEl.classList.remove('hidden');
  }

  // Book Modal
  const bookModal = document.getElementById('bookModal');
  const bookSearch = document.getElementById('bookSearch');
  const bookList = document.getElementById('bookList');
  const collectedCountEl = document.getElementById('collectedCount');
  let activeBookTab = 'room';

  bBookBtn.addEventListener('click', () => openBookModal('room'));
  document.getElementById('bookClose').addEventListener('click', () => bookModal.classList.add('hidden'));

  document.querySelectorAll('.tab-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeBookTab = btn.dataset.tab;
      document.querySelectorAll('.tab-btn').forEach((b) => b.classList.toggle('active', b === btn));
      renderBookList();
    });
  });
  bookSearch.addEventListener('input', renderBookList);

  function openBookModal(tab = 'room') {
    activeBookTab = tab;
    document.querySelectorAll('.tab-btn').forEach((b) => b.classList.toggle('active', b.dataset.tab === tab));
    collectedCountEl.textContent = collectedIds.size;
    renderBookList();
    bookModal.classList.remove('hidden');
  }

  function renderBookList() {
    const q = bookSearch.value.trim().toLowerCase();
    bookList.innerHTML = '';
    collectedCountEl.textContent = collectedIds.size;

    if (activeBookTab === 'chapter') {
      const chs = (NOVEL_STATS.chapters || []).filter(
        (c) => !q || `제${c.num}장 ${c.title} ${c.snippet}`.toLowerCase().includes(q)
      );
      chs.forEach((c) => {
        const btn = document.createElement('button');
        btn.className = 'record-item';
        btn.innerHTML = `
          <div class="rec-meta">${c.roman} · ${c.words.toLocaleString()}단어</div>
          <div class="rec-title">제${c.num}장 — ${c.title}</div>
          <div class="rec-desc">${c.snippet}…</div>
        `;
        btn.addEventListener('click', () =>
          openDetailModal({
            eyebrow: `${c.roman} · ${c.words.toLocaleString()}단어`,
            title: `제${c.num}장`,
            desc: c.title,
            quote: `“${c.snippet}…”`,
            source: '찰스 디킨스 《올리버 트위스트》 원문 (1838)',
          })
        );
        bookList.appendChild(btn);
      });
      return;
    }

    if (activeBookTab === 'collected') {
      const picked = POEMS.filter((p) => collectedIds.has(p.id));
      if (picked.length === 0) {
        bookList.innerHTML = `<p class="muted" style="padding:26px 0;text-align:center;">아직 품에 넣은 시편이 없다. 〈가져가세요〉 방에서 마음에 닿는 시 한 장을 집어 보라.</p>`;
        return;
      }
      picked.forEach((p, idx) => {
        const btn = document.createElement('button');
        btn.className = 'record-item';
        btn.innerHTML = `
          <div class="rec-meta">${p.category} · 품에 넣은 시편</div>
          <div class="rec-title">${p.title}</div>
          <div class="rec-desc">${p.subtitle}</div>
        `;
        btn.addEventListener('click', () => openDetailFromRecord({ ...p, type: 'poem', eyebrow: p.category }, picked, idx));
        bookList.appendChild(btn);
      });
      return;
    }

    ROOMS.forEach((r) => {
      const recs = allRecords.filter(
        (rec) =>
          rec.roomId === r.id &&
          (!q || `${rec.title} ${rec.desc || ''} ${rec.eyebrow || ''} ${r.name}`.toLowerCase().includes(q))
      );
      if (recs.length === 0) return;
      const h = document.createElement('div');
      h.className = 'book-group-title';
      h.textContent = `${r.name} (${recs.length})`;
      bookList.appendChild(h);

      recs.forEach((rec, idx) => {
        const btn = document.createElement('button');
        btn.className = 'record-item';
        btn.innerHTML = `
          <div class="rec-meta">${rec.eyebrow || ''}</div>
          <div class="rec-title">${rec.title}</div>
          <div class="rec-desc">${(rec.desc || rec.subtitle || '').slice(0, 95)}</div>
        `;
        btn.addEventListener('click', () => openDetailFromRecord(rec, recs, idx));
        bookList.appendChild(btn);
      });
    });
  }

  // Detail Modal
  const detailModal = document.getElementById('detailModal');
  const detailCollectBtn = document.getElementById('detailCollect');
  const detailNextBtn = document.getElementById('detailNext');
  let detailContextList = null;
  let detailContextIdx = 0;

  document.getElementById('detailClose').addEventListener('click', () => detailModal.classList.add('hidden'));

  function openDetailFromRecord(rec, list, idx) {
    detailContextList = list;
    detailContextIdx = idx;
    openDetailModal({
      id: rec.id,
      eyebrow: rec.eyebrow || rec.category || '',
      title: rec.title,
      desc: rec.desc || rec.subtitle || '',
      quote: rec.quote,
      art: rec.art,
      poemBody: rec.body,
      paragraphs: rec.paragraphs,
      source: rec.source || '',
      collectible: rec.type === 'poem',
      hasNext: list && list.length > 1,
    });
  }

  function openDetailModal(data) {
    document.getElementById('detailEyebrow').textContent = data.eyebrow || '';
    document.getElementById('detailTitle').textContent = data.title || '';
    document.getElementById('detailSource').textContent = data.source || '';

    const bodyEl = document.getElementById('detailBody');
    let html = '';
    if (data.art) html += `<img class="art-hero" src="${data.art}" alt="${data.title}" />`;
    if (data.desc) html += `<p style="margin-bottom:14px;">${data.desc}</p>`;
    if (data.quote) html += `<blockquote>${data.quote}</blockquote>`;
    if (data.poemBody) html += `<div class="poem-block">${data.poemBody}</div>`;
    if (data.paragraphs) html += `<div class="essay-body">${data.paragraphs.map((p) => `<p>${p}</p>`).join('')}</div>`;
    bodyEl.innerHTML = html;

    if (data.collectible && data.id) {
      detailCollectBtn.classList.remove('hidden');
      const already = collectedIds.has(data.id);
      detailCollectBtn.textContent = already ? '이미 품에 넣은 시편 ✓' : '시편 품에 넣기';
      detailCollectBtn.onclick = () => {
        collectedIds.add(data.id);
        localStorage.setItem(STORAGE_COLLECTED, JSON.stringify([...collectedIds]));
        collectedCountEl.textContent = collectedIds.size;
        detailCollectBtn.textContent = '품에 넣었다 ✓';
        sound.playClick();
      };
    } else {
      detailCollectBtn.classList.add('hidden');
    }

    if (data.hasNext && detailContextList) {
      detailNextBtn.classList.remove('hidden');
      detailNextBtn.onclick = () => {
        const nextIdx = (detailContextIdx + 1) % detailContextList.length;
        openDetailFromRecord(detailContextList[nextIdx], detailContextList, nextIdx);
      };
    } else {
      detailNextBtn.classList.add('hidden');
    }

    detailModal.classList.remove('hidden');
  }

  // Future Room Modals
  const wishModal = document.getElementById('wishModal');
  const wishInput = document.getElementById('wishInput');
  const wishSaved = document.getElementById('wishSaved');

  function openWishModal() {
    wishInput.value = savedWish;
    wishSaved.textContent = savedWish ? `이 방에 남겨 둔 문장: “${savedWish}”` : '';
    wishSaved.classList.toggle('hidden', !savedWish);
    wishModal.classList.remove('hidden');
  }
  document.getElementById('wishClose').addEventListener('click', () => wishModal.classList.add('hidden'));
  document.getElementById('wishSave').addEventListener('click', () => {
    savedWish = wishInput.value.trim();
    localStorage.setItem(STORAGE_WISH, savedWish);
    exhibition.updateNextWall(savedWord, savedWish);
    wishSaved.textContent = savedWish ? `이 방에 남겼다: “${savedWish}”` : '';
    wishSaved.classList.toggle('hidden', !savedWish);
    sound.playClick();
  });
  document.getElementById('wishClear').addEventListener('click', () => {
    savedWish = '';
    wishInput.value = '';
    localStorage.removeItem(STORAGE_WISH);
    exhibition.updateNextWall(savedWord, '');
    wishSaved.classList.add('hidden');
  });

  const wordModal = document.getElementById('wordModal');
  const wordInput = document.getElementById('wordInput');
  const wordNotes = document.getElementById('wordNotes');
  const wordToast = document.getElementById('wordToast');

  function renderWordNotes(word) {
    const seq = textToSequence(word);
    wordNotes.innerHTML = seq
      .map((ev) => `<div class="note-pill">${ev.char}<span>${ev.label}</span></div>`)
      .join('');
  }

  function openWordModal() {
    wordInput.value = savedWord;
    renderWordNotes(savedWord);
    wordToast.classList.add('hidden');
    wordModal.classList.remove('hidden');
  }
  wordInput.addEventListener('input', () => renderWordNotes(wordInput.value));
  document.getElementById('wordClose').addEventListener('click', () => wordModal.classList.add('hidden'));
  document.getElementById('wordPlay').addEventListener('click', () => {
    const w = wordInput.value.trim() || '더 주세요';
    renderWordNotes(w);
    sound.playWord(w);
  });
  document.getElementById('wordHang').addEventListener('click', () => {
    savedWord = wordInput.value.trim() || '더 주세요';
    localStorage.setItem(STORAGE_WORD, savedWord);
    exhibition.updateNextWall(savedWord, savedWish);
    sound.setNextRoomWord(savedWord);
    sound.playWord(savedWord);
    wordToast.textContent = `“${savedWord}”를 이 방의 벽에 걸었다.`;
    wordToast.classList.remove('hidden');
  });
  document.getElementById('wordCopy').addEventListener('click', async () => {
    const w = wordInput.value.trim() || '더 주세요';
    const url = `${window.location.origin}${window.location.pathname}?word=${encodeURIComponent(w)}`;
    try {
      await navigator.clipboard.writeText(url);
      wordToast.textContent = '주소를 클립보드에 옮겨 적었다.';
    } catch {
      wordToast.textContent = url;
    }
    wordToast.classList.remove('hidden');
  });

  function closeAllOverlays() {
    drawerEl.classList.add('hidden');
    bookModal.classList.add('hidden');
    detailModal.classList.add('hidden');
    wishModal.classList.add('hidden');
    wordModal.classList.add('hidden');
  }

  // Animation Loop
  const clock = new THREE.Clock();
  const euler = new THREE.Euler(0, 0, 0, 'YXZ');

  function animate() {
    requestAnimationFrame(animate);
    const dt = Math.min(clock.getDelta(), 0.05);
    const elapsed = clock.getElapsedTime();

    if (inExhibition) {
      const turnSpeed = 1.85 * dt;
      if (keys.has('ArrowLeft')) targetYaw += turnSpeed;
      if (keys.has('ArrowRight')) targetYaw -= turnSpeed;

      const sprint = keys.has('ShiftLeft') || keys.has('ShiftRight') ? 2.0 : 1.0;
      const accel = 22.0 * sprint * dt;
      const forward = new THREE.Vector3(-Math.sin(yaw), 0, -Math.cos(yaw));
      const right = new THREE.Vector3(Math.cos(yaw), 0, -Math.sin(yaw));

      let inputDir = new THREE.Vector3();
      if (keys.has('KeyW') || keys.has('ArrowUp')) inputDir.add(forward);
      if (keys.has('KeyS') || keys.has('ArrowDown')) inputDir.sub(forward);
      if (keys.has('KeyA')) inputDir.sub(right);
      if (keys.has('KeyD')) inputDir.add(right);

      if (inputDir.lengthSq() > 0) {
        inputDir.normalize();
        velocity.addScaledVector(inputDir, accel);
        glideActive = false;
        if (isTourActive) stopTour();
      }

      const maxV = 4.6 * sprint;
      if (velocity.length() > maxV) velocity.setLength(maxV);

      if (tour.active) {
        const look = tour.update(dt, camera.position, yaw, pitch, currentRoom.id);
        if (look) {
          yaw = targetYaw = look.yaw;
          pitch = targetPitch = look.pitch;
        }
        targetPos.copy(camera.position);
      } else if (glideActive) {
        camera.position.lerp(targetPos, 1 - Math.exp(-3.4 * dt));
        if (camera.position.distanceTo(targetPos) < 0.03) glideActive = false;
      } else if (velocity.lengthSq() > 0.0001) {
        const nx = camera.position.x + velocity.x * dt;
        const nz = camera.position.z + velocity.z * dt;
        const c = clampToGallery(nx, nz, camera.position.x, camera.position.z);
        camera.position.set(c.x, 1.65, c.z);
        targetPos.copy(camera.position);
        velocity.multiplyScalar(Math.exp(-8.5 * dt));
      }
    }

    const rotLerp = 1 - Math.exp(-10 * dt);
    yaw += (targetYaw - yaw) * rotLerp;
    pitch += (targetPitch - pitch) * rotLerp;
    euler.set(pitch, yaw, 0, 'YXZ');
    camera.quaternion.setFromEuler(euler);

    const skyShouldOpen = isSkyLocked || pitch > 0.92;
    exhibition.setSkyOpen(skyShouldOpen);
    if (!isSkyLocked) {
      skyBannerEl.classList.toggle('hidden', !skyShouldOpen);
    }

    const detected = detectRoom(camera.position.x, camera.position.z);
    if (detected.id !== currentRoom.id) {
      currentRoom = detected;
      updateRoomUI(currentRoom);
    }
    updateMinimapDot(camera.position.x, camera.position.z);

    exhibition.update(elapsed, camera.position);
    renderer.render(scene, camera);
  }

  window.addEventListener('resize', () => {
    const aspect = window.innerWidth / window.innerHeight;
    camera.fov = aspect < 0.78 ? 68 : 56;
    camera.aspect = aspect;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
    if (isMobileViewport()) {
      setMapCollapsed(true);
      setTourCollapsed(true);
    }
  });

  animate();
}

initApp();
