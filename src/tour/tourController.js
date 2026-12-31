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

export class SlowTourController {
  constructor(rooms, onStepUI, onFinishAll) {
    this.rooms = rooms;
    this.roomMap = new Map(rooms.map((r) => [r.id, r]));
    this.onStepUI = onStepUI;
    this.onFinishAll = onFinishAll;

    this.active = false;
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
      this.onStepUI(this.stepIdx, TOUR_ORDER.length, targetRoom);
    }

    if (currentRoomId === targetRoomId) {
      this.startNarration(targetRoomId, currentPos);
    }
  }

  startNarration(roomId, currentPos) {
    if (this.narrationStarted || !this.active) return;
    this.narrationStarted = true;
    if (this.muted) {
      this.scheduleAutoAdvance(currentPos, roomId, 6500);
      return;
    }

    this.audio.src = `./audio/${roomId}.wav`;
    this.audio.currentTime = 0;
    this.audio.volume = 0.92;
    this.audio.onended = () => {
      if (!this.active) return;
      this.scheduleAutoAdvance(currentPos, roomId, 2000);
    };
    this.audio.onerror = () => {
      if (!this.active) return;
      if (this.audio.src.endsWith('.wav')) {
        this.audio.src = `./audio/${roomId}.mp3`;
        this.audio.play().catch(() => this.scheduleAutoAdvance(currentPos, roomId, 7000));
        return;
      }
      this.scheduleAutoAdvance(currentPos, roomId, 7000);
    };
    this.audio.play().catch(() => {
      if (!this.active) return;
      this.scheduleAutoAdvance(currentPos, roomId, 7000);
    });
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
