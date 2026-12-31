import * as THREE from 'three';

// Obstacle-free viewing spots inside every room (always clear of chairs, pedestals, crates, lamps, rolls)
const ROOM_SPOTS = {
  lobby:   { pos: [0, 25.4],     look: [0, 20.0] },
  hall:    { pos: [0, 15.8],     look: [0, -10.0] },
  chairs:  { pos: [-6.7, 13.0],  look: [-16.4, 13.0] },   // Clear entrance aisle before row 0 chairs (-8.8)
  crowd:   { pos: [-6.6, 0.4],   look: [-13.5, 2.2] },    // Clear south-center aisle between z=-1.2 and z=2.0 pedestals
  works:   { pos: [-19.9, 2.0],  look: [-25.5, 2.0] },    // Clear entrance aisle before first crate column (-21.2)
  songs:   { pos: [-8.6, -10.0], look: [-15.0, -10.0] },  // Open center floor between north & south screens
  stacks:  { pos: [7.2, 13.0],   look: [14.0, 13.0] },    // Wide 3.1m clear aisle between z=10.8 & z=15.2 stacks
  ocean:   { pos: [21.4, 13.0],  look: [28.6, 13.0] },    // Clear viewing floor before reflective river pool
  tunnel:  { pos: [8.8, 2.0],    look: [18.6, 2.0] },     // Clear center corridor of stone alley
  lamps:   { pos: [7.2, -10.0],  look: [14.5, -10.0] },   // Wide 4.8m clear aisle between z=-12.4 & z=-7.6 lamps
  journal: { pos: [22.0, -10.0], look: [28.6, -10.0] },   // Clear viewing floor in front of floor essay rolls
  next:    { pos: [0, -21.8],    look: [0, -27.6] },      // Clear space 2.4m before center pedestal (-24.2)
};

// Directed obstacle-free doorway paths between adjacent rooms
// Every waypoint stays strictly in clear aisles (never cuts through pedestals, chairs, crates, or doorway jambs)
const ROOM_GRAPH = {
  lobby: [{ to: 'hall', pts: [[0, 20.0], [0, 16.5]] }],
  hall: [
    { to: 'lobby',  pts: [[0, 18.0], [0, 20.0], [0, 23.0]] },
    { to: 'chairs', pts: [[0, 13.0], [-5.0, 13.0]] },
    { to: 'stacks', pts: [[0, 13.0], [5.0, 13.0]] },
    { to: 'crowd',  pts: [[0, 2.0], [-5.0, 2.0], [-6.6, 0.4]] },
    { to: 'tunnel', pts: [[0, 2.0], [5.0, 2.0]] },
    { to: 'songs',  pts: [[0, -10.0], [-5.0, -10.0]] },
    { to: 'lamps',  pts: [[0, -10.0], [5.0, -10.0]] },
    { to: 'next',   pts: [[0, -18.0], [0, -20.0]] },
  ],
  chairs: [{ to: 'hall', pts: [[-5.0, 13.0], [0, 13.0]] }],
  stacks: [
    { to: 'hall',  pts: [[5.0, 13.0], [0, 13.0]] },
    { to: 'ocean', pts: [[13.0, 13.0], [19.0, 13.0]] },
  ],
  ocean: [{ to: 'stacks', pts: [[19.0, 13.0], [13.0, 13.0]] }],
  crowd: [
    { to: 'hall',  pts: [[-6.6, 0.4], [-5.0, 2.0], [0, 2.0]] },
    // Walk cleanly along z=0.4 aisle (between z=-1.2 and z=2.0 pedestals) to West doorway (-19, 2)
    { to: 'works', pts: [[-6.6, 0.4], [-17.8, 0.4], [-19.0, 2.0]] },
  ],
  works: [
    { to: 'crowd', pts: [[-19.0, 2.0], [-17.8, 0.4], [-6.6, 0.4]] },
  ],
  tunnel: [{ to: 'hall', pts: [[5.0, 2.0], [0, 2.0]] }],
  songs:  [{ to: 'hall', pts: [[-5.0, -10.0], [0, -10.0]] }],
  lamps: [
    { to: 'hall',    pts: [[5.0, -10.0], [0, -10.0]] },
    { to: 'journal', pts: [[13.0, -10.0], [19.0, -10.0]] },
  ],
  journal: [{ to: 'lamps', pts: [[19.0, -10.0], [13.0, -10.0]] }],
  next:    [{ to: 'hall',  pts: [[0, -20.0], [0, -16.0]] }],
};

export const TOUR_ORDER = [
  'lobby',
  'hall',
  'chairs',
  'crowd',
  'works',
  'songs',
  'stacks',
  'ocean',
  'tunnel',
  'lamps',
  'journal',
  'next',
];

function findRoomPath(fromId, toId) {
  if (fromId === toId) return [];
  const queue = [[fromId, []]];
  const visited = new Set([fromId]);
  while (queue.length > 0) {
    const [cur, edges] = queue.shift();
    for (const edge of ROOM_GRAPH[cur] || []) {
      if (visited.has(edge.to)) continue;
      const nextEdges = [...edges, edge];
      if (edge.to === toId) return nextEdges;
      visited.add(edge.to);
      queue.push([edge.to, nextEdges]);
    }
  }
  return [];
}

function shortestAngleDelta(from, to) {
  let d = (to - from) % (Math.PI * 2);
  if (d > Math.PI) d -= Math.PI * 2;
  if (d < -Math.PI) d += Math.PI * 2;
  return d;
}

export const YT_TOUR_SUMMARIES = {
  lobby: '안녕하세요 여러분! 문학 유튜버 민준입니다~ 디킨스가 다른 소설이랑 동시 연재하며 쓴 16만 단어 대작, 같이 털러 가보시죠!',
  hall: '천장에 종이 160장! 제일 긴 39장은 5,374단어라 머리 위까지 내려오고, 노란 종이들은 올리버 인생 대형 사고 날들입니다.',
  chairs: '“조금만 더 주세요”는 사실 제비뽑기 진 막내 포지션이었죠! 근데 그 한마디에 이사회가 교수형 운운하며 난리가 났답니다.',
  crowd: '가까이 가면 고개 돌리는 12명! 등장 1등 올리버(879회), 2등 빌 사익스(446회), 그리고 “내 머리를 먹겠다”던 괴짜 그림위그 씨까지!',
  works: '출생의 비밀, 유산 노리는 이복형, 강물에 던진 금 로켓… 디킨스 선생님, 지금 한국 드라마 쓰셨으면 시청률 40% 각입니다!',
  songs: '구빈원 햇살부터 브라운로 서재까지! 저 같으면 서재에 눌러앉았을 텐데 올리버가 착해서 심부름 나갔다가 또 납치당하죠.',
  stacks: '공짜 굿즈 코너! 19세기 런던 낱장 시집 느낌의 시 6편, 아무리 챙겨 가도 줄지 않는 무한 리필 시집입니다!',
  ocean: '원문에서 111번밖에 안 나오지만 존재감 원톱인 낸시. 자정의 런던 브리지 앞에선 저도 괜히 수다를 줄이게 되네요.',
  tunnel: '아홉 살 올리버가 맨발로 걸어온 70마일 = 서울에서 천안 거리! 도착하자마자 만난 첫 친구가 소매치기 에이스 도저였죠.',
  lamps: '장의사 탈출도 새벽, 페이긴 보석 상자도 자정! 야간 손전등 모드로 걸을 때 등불이 스르르 밝아지는 하이라이트 방입니다.',
  journal: '벽에서 바닥까지 글자 수대로 뽑아 놓은 에세이 3편! 잠깐 멈춰서 한 편쯤 천천히 읽어 보시는 거 강추합니다.',
  next: '마지막 제54장! 노란 점에 요즘 가장 원하는 한 문장 남기고, 정면 벽을 눌러 나만의 단어가 음악이 되는 것도 꼭 들어 보세요!',
};

export class SlowTourController {
  constructor(rooms, onStepUI, onFinishAll) {
    this.rooms = rooms;
    this.roomMap = new Map(rooms.map((r) => [r.id, r]));
    this.onStepUI = onStepUI;
    this.onFinishAll = onFinishAll;

    this.active = false;
    this.guide = 'seoyeon'; // 'seoyeon' | 'minjun'
    this.stepIdx = 0;
    this.waypoints = [];
    this.currentWpIdx = 0;
    this.arrived = false;
    this.targetLookYaw = 0;
    this.walkPhase = 0;
    this.currentSpeed = 0;
    this.dwellTime = 0;

    this.audio = new Audio();
    this.audio.preload = 'auto';
    this.narrationStarted = false;
    this.autoAdvanceTimer = null;
    this.muted = false;
  }

  start(currentPos, currentRoomId) {
    this.active = true;
    this.stepIdx = 0;
    this.goToStep(0, currentPos, currentRoomId);
  }

  next(currentPos, currentRoomId) {
    if (!this.active) return;
    this.clearTimers();
    this.stopAudio();
    const nextIdx = this.stepIdx + 1;
    if (nextIdx >= TOUR_ORDER.length) {
      this.stop();
      if (this.onFinishAll) this.onFinishAll();
      return;
    }
    this.goToStep(nextIdx, currentPos, currentRoomId);
  }

  goToStep(idx, currentPos, currentRoomId) {
    this.clearTimers();
    this.stopAudio();
    this.stepIdx = idx % TOUR_ORDER.length;
    const targetRoomId = TOUR_ORDER[this.stepIdx];
    const targetRoom = this.roomMap.get(targetRoomId);
    const spot = ROOM_SPOTS[targetRoomId];
    if (!targetRoom || !spot) return;

    const edges = findRoomPath(currentRoomId || 'lobby', targetRoomId);
    const pts = [];
    for (const e of edges) {
      for (const [wx, wz] of e.pts) {
        pts.push(new THREE.Vector3(wx, 1.65, wz));
      }
    }
    pts.push(new THREE.Vector3(spot.pos[0], 1.65, spot.pos[1]));

    // Deduplicate nearby consecutive waypoints
    this.waypoints = [];
    let prev = currentPos.clone();
    for (const p of pts) {
      if (prev.distanceTo(p) > 0.55) {
        this.waypoints.push(p);
        prev = p;
      }
    }
    if (this.waypoints.length === 0) {
      this.waypoints.push(new THREE.Vector3(spot.pos[0], 1.65, spot.pos[1]));
    }

    this.currentWpIdx = 0;
    this.arrived = false;
    this.narrationStarted = false;
    this.dwellTime = 0;

    const dx = spot.look[0] - spot.pos[0];
    const dz = spot.look[1] - spot.pos[1];
    this.targetLookYaw = Math.atan2(-dx, -dz);

    if (this.onStepUI) {
      this.onStepUI(this.stepIdx, TOUR_ORDER.length, targetRoom, this.guide);
    }

    if (currentRoomId === targetRoomId) {
      this.startNarration(targetRoomId, currentPos);
    }
  }

  setGuide(guideId, currentPos, currentRoomId) {
    this.guide = guideId === 'minjun' ? 'minjun' : 'seoyeon';
    if (this.active) {
      const targetRoomId = TOUR_ORDER[this.stepIdx];
      const targetRoom = this.roomMap.get(targetRoomId);
      if (this.onStepUI && targetRoom) {
        this.onStepUI(this.stepIdx, TOUR_ORDER.length, targetRoom, this.guide);
      }
      this.clearTimers();
      this.stopAudio();
      this.narrationStarted = false;
      if (this.arrived || currentRoomId === targetRoomId) {
        this.startNarration(targetRoomId, currentPos);
      }
    }
  }

  startNarration(roomId, currentPos) {
    if (this.narrationStarted || !this.active) return;
    this.narrationStarted = true;
    if (this.muted) {
      this.scheduleAutoAdvance(currentPos, roomId, 6500);
      return;
    }

    const primarySrc = this.guide === 'minjun' ? `./audio/yt_${roomId}.mp3` : `./audio/${roomId}.wav`;
    this.audio.src = primarySrc;
    this.audio.currentTime = 0;
    this.audio.volume = 0.94;
    this.audio.onended = () => {
      if (!this.active) return;
      this.playTransitionThenNext(roomId, currentPos);
    };
    this.audio.onerror = () => {
      if (!this.active) return;
      if (this.audio.src.endsWith('.wav')) {
        this.audio.src = `./audio/${roomId}.mp3`;
        this.audio.play().catch(() => this.playTransitionThenNext(roomId, currentPos));
        return;
      }
      this.playTransitionThenNext(roomId, currentPos);
    };
    this.audio.play().catch(() => {
      if (!this.active) return;
      this.scheduleAutoAdvance(currentPos, roomId, 7000);
    });
  }

  playTransitionThenNext(roomId, currentPos) {
    if (!this.active) return;
    const nextIdx = this.stepIdx + 1;
    if (nextIdx >= TOUR_ORDER.length) {
      // Finished final room: smoothly hand over to free exploration
      this.scheduleAutoAdvance(currentPos, roomId, 2500);
      return;
    }
    if (this.muted) {
      this.scheduleAutoAdvance(currentPos, roomId, 1600);
      return;
    }

    const nextRoom = this.roomMap.get(TOUR_ORDER[nextIdx]);
    const tourTextEl = document.getElementById('tourText');
    if (tourTextEl && nextRoom) {
      tourTextEl.textContent =
        this.guide === 'minjun'
          ? `잠시 후 〈${nextRoom.name}〉 방으로 이동합니다! 작품은 눈으로만 보시고 저 따라오세요~`
          : `잠시 후 〈${nextRoom.name}〉 방으로 이동합니다. 관람 예절을 지키며 천천히 따라와 주세요.`;
    }

    this.clearTimers();
    this.autoAdvanceTimer = setTimeout(() => {
      if (!this.active) return;
      const transSrc = this.guide === 'minjun' ? `./audio/yt_trans_${roomId}.mp3` : `./audio/trans_${roomId}.mp3`;
      this.audio.src = transSrc;
      this.audio.currentTime = 0;
      this.audio.volume = 0.94;
      this.audio.onended = () => {
        if (!this.active) return;
        this.scheduleAutoAdvance(currentPos, roomId, 450);
      };
      this.audio.onerror = () => {
        if (!this.active) return;
        this.scheduleAutoAdvance(currentPos, roomId, 600);
      };
      this.audio.play().catch(() => {
        if (!this.active) return;
        this.scheduleAutoAdvance(currentPos, roomId, 800);
      });
    }, 650);
  }

  scheduleAutoAdvance(posRef, roomId, delayMs) {
    this.clearTimers();
    this.autoAdvanceTimer = setTimeout(() => {
      if (!this.active) return;
      this.next(posRef, roomId);
    }, delayMs);
  }

  setMuted(muted) {
    this.muted = muted;
    this.audio.muted = muted;
  }

  stopAudio() {
    this.audio.onended = null;
    this.audio.onerror = null;
    try {
      this.audio.pause();
      this.audio.currentTime = 0;
    } catch {}
  }

  clearTimers() {
    if (this.autoAdvanceTimer) {
      clearTimeout(this.autoAdvanceTimer);
      this.autoAdvanceTimer = null;
    }
  }

  stop() {
    this.active = false;
    this.clearTimers();
    this.stopAudio();
    this.waypoints = [];
    this.currentSpeed = 0;
  }

  update(dt, cameraPos, currentYaw, currentPitch, detectedRoomId) {
    if (!this.active) return null;
    const targetRoomId = TOUR_ORDER[this.stepIdx];

    if (!this.narrationStarted && detectedRoomId === targetRoomId) {
      this.startNarration(targetRoomId, cameraPos);
    }

    if (!this.arrived && this.currentWpIdx < this.waypoints.length) {
      const wp = this.waypoints[this.currentWpIdx];
      const dx = wp.x - cameraPos.x;
      const dz = wp.z - cameraPos.z;
      const dist = Math.hypot(dx, dz);

      const isFinalWp = this.currentWpIdx === this.waypoints.length - 1;
      const stopRadius = isFinalWp ? 0.22 : 0.48;

      if (dist <= stopRadius) {
        this.currentWpIdx++;
        if (this.currentWpIdx >= this.waypoints.length) {
          this.arrived = true;
          this.startNarration(targetRoomId, cameraPos);
        }
      } else {
        const desiredSpeed = isFinalWp
          ? THREE.MathUtils.clamp(dist * 0.85, 0.38, 1.85)
          : 1.9;
        this.currentSpeed += (desiredSpeed - this.currentSpeed) * Math.min(1, dt * 2.4);

        const step = Math.min(dist, this.currentSpeed * dt);
        cameraPos.x += (dx / dist) * step;
        cameraPos.z += (dz / dist) * step;

        this.walkPhase += dt * this.currentSpeed * 3.1;
        cameraPos.y = 1.65 + Math.sin(this.walkPhase) * 0.02;

        const moveYaw = Math.atan2(-dx, -dz);
        const dyaw = shortestAngleDelta(currentYaw, moveYaw);
        const nextYaw = currentYaw + dyaw * (1 - Math.exp(-2.2 * dt));
        const nextPitch = currentPitch + (0.02 - currentPitch) * (1 - Math.exp(-2.0 * dt));
        return { yaw: nextYaw, pitch: nextPitch };
      }
    }

    this.dwellTime += dt;
    this.currentSpeed *= Math.exp(-4 * dt);
    cameraPos.y += (1.65 - cameraPos.y) * (1 - Math.exp(-3 * dt));

    const gentleSway = Math.sin(this.dwellTime * 0.35) * 0.08;
    const desiredYaw = this.targetLookYaw + gentleSway;
    const dyaw = shortestAngleDelta(currentYaw, desiredYaw);
    const nextYaw = currentYaw + dyaw * (1 - Math.exp(-1.5 * dt));
    const nextPitch = currentPitch + (0.03 - currentPitch) * (1 - Math.exp(-1.6 * dt));
    return { yaw: nextYaw, pitch: nextPitch };
  }
}
