/*
 * Procedural 3D product models for the five AURELE demos.
 * Built entirely from three.js primitives, so there are no external model
 * files or licences to ship. Each model accepts:
 *   color   – main body color (the selected finish swatch)
 *   accent  – metal trim color
 *   animate – false when the visitor prefers reduced motion
 */
import { useEffect, useMemo, useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { RoundedBox } from '@react-three/drei';
import {
  BufferGeometry,
  CanvasTexture,
  CatmullRomCurve3,
  Float32BufferAttribute,
  Matrix4,
  Quaternion,
  RepeatWrapping,
  SRGBColorSpace,
  Vector2,
  Vector3,
} from 'three';
import { isLightColor, useSmoothMaterial, useStaticMaterial } from './materials';
import { isGoldTone } from '../../data/colorUtils';

const UP = new Vector3(0, 1, 0);
const TAU = Math.PI * 2;

/** Cylinder stretched between two points — used for tubes, rods and spokes. */
function Rod({ from, to, radius = 0.04, material, segments = 16 }) {
  const [ax, ay, az] = from;
  const [bx, by, bz] = to;
  const { position, quaternion, length } = useMemo(() => {
    const a = new Vector3(ax, ay, az);
    const b = new Vector3(bx, by, bz);
    const dir = b.clone().sub(a);
    return {
      length: dir.length(),
      quaternion: new Quaternion().setFromUnitVectors(UP, dir.normalize()),
      position: a.add(b).multiplyScalar(0.5),
    };
  }, [ax, ay, az, bx, by, bz]);

  return (
    <mesh
      position={position}
      quaternion={quaternion}
      material={material}
      castShadow
    >
      <cylinderGeometry args={[radius, radius, length, segments]} />
    </mesh>
  );
}

/* ------------------------------------------------------------------ */
/* 1. ANC Headphones                                                   */
/* ------------------------------------------------------------------ */
// Earcup shell profile (radius, height) revolved into a softly bevelled cup.
const CUP_PROFILE = [
  [0, -0.17], [0.4, -0.17], [0.432, -0.155], [0.445, -0.11], [0.442, 0.04],
  [0.425, 0.115], [0.395, 0.152], [0.35, 0.168], [0, 0.17],
].map(([r, y]) => new Vector2(r, y));
const CUP_OVAL = [1, 1.18, 1];
const PLATE_GROOVES = [0.12, 0.19, 0.26];

function Earcup({ side, shell, plate, trim, leather, fabric, led }) {
  return (
    <group position={[side * 1, -0.78, 0]}>
      {/* Telescoping slider arms + housing */}
      {[-0.06, 0.06].map((z) => (
        <Rod key={z} from={[0, 0.78, z]} to={[0, 0.56, z]} radius={0.014} material={trim} />
      ))}
      <RoundedBox args={[0.12, 0.1, 0.24]} radius={0.035} position={[0, 0.75, 0]} material={shell} />

      <group scale={CUP_OVAL}>
        {/* Oval yoke with pivot pins */}
        <mesh material={trim} rotation={[0, Math.PI / 2, 0]} scale={[1, 1, 1.8]}>
          <torusGeometry args={[0.5, 0.024, 12, 64, Math.PI]} />
        </mesh>
        {[-1, 1].map((z) => (
          <mesh key={z} material={trim} position={[0, 0, z * 0.475]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.045, 0.045, 0.07, 24]} />
          </mesh>
        ))}

        {/* Bevelled shell */}
        <mesh material={shell} rotation={[0, 0, -side * (Math.PI / 2)]} castShadow>
          <latheGeometry args={[CUP_PROFILE, 96]} />
        </mesh>
        {/* Chamfer ring + machined outer plate */}
        <mesh material={trim} position={[side * 0.152, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
          <torusGeometry args={[0.38, 0.011, 10, 96]} />
        </mesh>
        <mesh material={plate} position={[side * 0.172, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.32, 0.32, 0.02, 96]} />
        </mesh>
        {PLATE_GROOVES.map((r) => (
          <mesh key={r} material={trim} position={[side * 0.183, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
            <torusGeometry args={[r, 0.0035, 6, 96]} />
          </mesh>
        ))}
        <mesh material={trim} position={[side * 0.184, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.045, 0.045, 0.012, 32]} />
        </mesh>

        {/* Status LED */}
        <mesh material={led} position={[0, -0.3, 0.31]}>
          <sphereGeometry args={[0.013, 12, 12]} />
        </mesh>

        {/* Plush cushion + acoustic fabric */}
        <mesh material={leather} position={[-side * 0.2, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
          <torusGeometry args={[0.3, 0.12, 28, 80]} />
        </mesh>
        <mesh material={fabric} position={[-side * 0.18, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.3, 0.3, 0.02, 64]} />
        </mesh>
      </group>
    </group>
  );
}

export function HeadphonesModel({ color, accent }) {
  const shell = useSmoothMaterial(color, {
    metalness: 0.75,
    roughness: 0.28,
    clearcoat: 0.8,
    clearcoatRoughness: 0.15,
  });
  const band = useSmoothMaterial(color, {
    metalness: 0.2,
    roughness: 0.55,
    clearcoat: 0.3,
    sheen: 0.5,
    sheenColor: '#8a7a6a',
  });
  const plate = useStaticMaterial({
    color: '#0b0b0d',
    metalness: 0.9,
    roughness: 0.3,
    clearcoat: 1,
    clearcoatRoughness: 0.05,
  });
  const trim = useSmoothMaterial(accent, { metalness: 1, roughness: 0.2 });
  const leather = useStaticMaterial({
    color: '#1a1716',
    roughness: 0.75,
    sheen: 0.7,
    sheenColor: '#5a4c44',
  });
  const fabric = useStaticMaterial({ color: '#0e0e10', roughness: 0.95 });
  const led = useStaticMaterial({ color: '#ffffff', emissive: '#7dd3fc', emissiveIntensity: 3 });

  return (
    <group position={[0, 0.12, 0]}>
      {/* Flat leather-wrapped headband with gold spine inlay */}
      <mesh material={band} scale={[1, 1, 2]} castShadow>
        <torusGeometry args={[1, 0.065, 24, 128, Math.PI]} />
      </mesh>
      <mesh material={trim}>
        <torusGeometry args={[1.066, 0.007, 8, 128, Math.PI]} />
      </mesh>
      <mesh material={leather} rotation={[0, 0, (Math.PI - 2.5) / 2]} scale={[1, 1, 1.8]}>
        <torusGeometry args={[0.925, 0.045, 20, 96, 2.5]} />
      </mesh>

      {[-1, 1].map((side) => (
        <Earcup
          key={side}
          side={side}
          shell={shell}
          plate={plate}
          trim={trim}
          leather={leather}
          fabric={fabric}
          led={led}
        />
      ))}
    </group>
  );
}

/* ------------------------------------------------------------------ */
/* 2. Smart Ring                                                       */
/* ------------------------------------------------------------------ */
// Cross-section (radius, height) of the band, revolved around the ring axis:
// chamfered edges, a recessed sensor channel in the middle, flat inner wall.
const RING_PROFILE = [
  [0.8, -0.3], [0.83, -0.33], [0.94, -0.33], [0.985, -0.3], [1, -0.25], [1, -0.13],
  [0.97, -0.115], [0.962, -0.1], [0.962, 0.1], [0.97, 0.115], [1, 0.13], [1, 0.25],
  [0.985, 0.3], [0.94, 0.33], [0.83, 0.33], [0.8, 0.3], [0.8, -0.3],
].map(([r, y]) => new Vector2(r, y));
const CHANNEL_DOTS = Array.from({ length: 48 }, (_, i) => (i / 48) * TAU);
const PULSE_TRAIL = [0, 0.06, 0.12, 0.18];

export function RingModel({ color, accent, animate }) {
  const shell = useSmoothMaterial(color, {
    metalness: 1,
    roughness: 0.16,
    clearcoat: 1,
    clearcoatRoughness: 0.06,
  });
  const trim = useSmoothMaterial(accent, { metalness: 1, roughness: 0.15 });
  const glass = useStaticMaterial({
    color: '#050507',
    metalness: 0.3,
    roughness: 0.05,
    clearcoat: 1,
    clearcoatRoughness: 0,
  });
  const ceramic = useStaticMaterial({ color: '#141416', roughness: 0.3, clearcoat: 1, side: 2 });
  const dot = useSmoothMaterial(accent, { emissive: accent, emissiveIntensity: 0.35, roughness: 0.4 });
  const pulse = useStaticMaterial({ color: '#ffffff', emissive: '#6ee7b7', emissiveIntensity: 4 });
  const led = useStaticMaterial({ color: '#34d399', emissive: '#34d399', emissiveIntensity: 2 });
  const pulseRef = useRef();

  useFrame(({ clock }, delta) => {
    if (!animate) return;
    led.emissiveIntensity = 1.2 + Math.sin(clock.elapsedTime * 3) * 0.9;
    if (pulseRef.current) pulseRef.current.rotation.y -= delta * 1.1;
  });

  return (
    <group rotation={[Math.PI / 2, 0, 0]}>
      {/* Titanium band */}
      <mesh material={shell} castShadow>
        <latheGeometry args={[RING_PROFILE, 160]} />
      </mesh>
      {/* Ceramic inner sleeve */}
      <mesh material={ceramic}>
        <cylinderGeometry args={[0.798, 0.798, 0.58, 128, 1, true]} />
      </mesh>

      {/* Accent rims at each channel edge */}
      {[-1, 1].map((s) => (
        <mesh key={s} material={trim} position={[0, s * 0.112, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.968, 0.008, 8, 160]} />
        </mesh>
      ))}

      {/* Sapphire sensor channel with micro-dot light path */}
      <mesh material={glass}>
        <cylinderGeometry args={[0.964, 0.964, 0.2, 160, 1, true]} />
      </mesh>
      {CHANNEL_DOTS.map((a) => (
        <mesh key={a} material={dot} position={[Math.cos(a) * 0.966, 0, Math.sin(a) * 0.966]}>
          <sphereGeometry args={[0.009, 8, 8]} />
        </mesh>
      ))}
      {/* Light pulse travelling round the channel */}
      <group ref={pulseRef}>
        {PULSE_TRAIL.map((offset, i) => (
          <mesh
            key={offset}
            material={pulse}
            position={[Math.cos(offset) * 0.968, 0, Math.sin(offset) * 0.968]}
            scale={1 - i * 0.22}
          >
            <sphereGeometry args={[0.022, 12, 12]} />
          </mesh>
        ))}
      </group>

      {/* Inner sensor domes + charge contacts */}
      {[-0.2, 0, 0.2].map((angle, i) => (
        <mesh
          key={angle}
          material={i === 1 ? glass : led}
          position={[Math.sin(angle) * 0.795, 0, Math.cos(angle) * 0.795]}
        >
          <sphereGeometry args={[i === 1 ? 0.07 : 0.035, 20, 20]} />
        </mesh>
      ))}
      {[-0.09, 0.09].map((y) => (
        <mesh key={y} material={trim} position={[0, y, -0.797]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.025, 0.025, 0.01, 16]} />
        </mesh>
      ))}
    </group>
  );
}

/* ------------------------------------------------------------------ */
/* 3. Smartwatch                                                       */
/* ------------------------------------------------------------------ */
// Canvas-drawn textures for the round digital watch. Circle/ring geometries
// use planar UVs, so a square canvas maps 1:1 onto the dial and bezel.
const TEX = 512;
const WEEKDAYS = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];
const DISPLAY_FONT = '"Space Grotesk", "Inter", sans-serif';

function drawRoundFace(ctx, accent, now) {
  const c = TEX / 2;
  ctx.clearRect(0, 0, TEX, TEX);
  ctx.fillStyle = '#000';
  ctx.beginPath();
  ctx.arc(c, c, c, 0, TAU);
  ctx.fill();

  // Seconds progress ring around the edge
  const ss = now.getSeconds();
  ctx.lineCap = 'round';
  ctx.lineWidth = 10;
  ctx.strokeStyle = '#1f1f24';
  ctx.beginPath();
  ctx.arc(c, c, c - 26, 0, TAU);
  ctx.stroke();
  ctx.strokeStyle = accent;
  ctx.beginPath();
  ctx.arc(c, c, c - 26, -Math.PI / 2, -Math.PI / 2 + ((ss + 1) / 60) * TAU);
  ctx.stroke();

  // Date
  ctx.textAlign = 'center';
  ctx.fillStyle = accent;
  ctx.font = `600 30px ${DISPLAY_FONT}`;
  ctx.fillText(`${WEEKDAYS[now.getDay()]} ${now.getDate()}`, c, 150);

  // Time
  const hh = String(now.getHours()).padStart(2, '0');
  const mm = String(now.getMinutes()).padStart(2, '0');
  ctx.fillStyle = '#fafafa';
  ctx.font = `600 150px ${DISPLAY_FONT}`;
  ctx.fillText(`${hh}:${mm}`, c, 300);

  // Complications: heart rate · battery
  ctx.font = `500 26px ${DISPLAY_FONT}`;
  ctx.fillStyle = '#9a9aa3';
  ctx.fillText('♥ 58', c - 70, 370);
  ctx.fillText('12d', c + 70, 370);
  ctx.fillStyle = accent;
  ctx.fillRect(c - 1, 346, 2, 30);
}

function drawBezel(ctx, accent) {
  const c = TEX / 2;
  ctx.clearRect(0, 0, TEX, TEX);
  ctx.fillStyle = '#0c0c0e';
  ctx.beginPath();
  ctx.arc(c, c, c, 0, TAU);
  ctx.fill();

  for (let i = 0; i < 60; i += 1) {
    const a = (i / 60) * TAU - Math.PI / 2;
    const major = i % 5 === 0;
    const r1 = c - 8;
    const r2 = c - (major ? 30 : 18);
    ctx.strokeStyle = major ? accent : '#6b6b73';
    ctx.lineWidth = major ? 4 : 2;
    ctx.beginPath();
    ctx.moveTo(c + Math.cos(a) * r1, c + Math.sin(a) * r1);
    ctx.lineTo(c + Math.cos(a) * r2, c + Math.sin(a) * r2);
    ctx.stroke();
  }
  ctx.fillStyle = '#e4e4e7';
  ctx.font = `600 22px ${DISPLAY_FONT}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  for (let n = 10; n <= 60; n += 10) {
    const a = (n / 60) * TAU - Math.PI / 2;
    ctx.fillText(n === 60 ? '▲' : String(n), c + Math.cos(a) * (c - 50), c + Math.sin(a) * (c - 50));
  }
}

function useCanvasTexture(draw, deps, liveEverySecond = false) {
  const [state] = useState(() => {
    const canvas = document.createElement('canvas');
    canvas.width = TEX;
    canvas.height = TEX;
    const texture = new CanvasTexture(canvas);
    texture.colorSpace = SRGBColorSpace;
    texture.anisotropy = 4;
    return { ctx: canvas.getContext('2d'), texture, last: -1, key: null };
  });

  useFrame(() => {
    const key = deps.join('|');
    const sec = liveEverySecond ? new Date().getSeconds() : 0;
    if (key === state.key && sec === state.last) return;
    state.key = key;
    state.last = sec;
    draw(state.ctx, new Date());
    state.texture.needsUpdate = true;
  });

  useEffect(() => () => state.texture.dispose(), [state]);
  return state.texture;
}

// Continuous silicone strap, swept along a wrist-shaped ellipse in the YZ
// plane. Angle `a` runs from the top lugs (front) round the back to the
// bottom lugs. A pin buckle, a keeper loop and a punched tail sit at the back.
const S_RY = 1.0;
const S_RZ = 0.85;
const S_A0 = Math.asin(0.86 / S_RY);
const S_CZ = -0.08 - S_RZ * Math.cos(S_A0);
const S_HALF_T = 0.045;
const S_X = new Vector3(1, 0, 0);
const BUCKLE_A = Math.PI + 0.2;
const KEEPER_A = Math.PI - 0.25;
const TAIL_START = Math.PI - 0.55;
const TAIL_LIFT = 0.095;

function strapFrame(a, lift = 0) {
  const s = Math.sin(a);
  const c = Math.cos(a);
  const N = new Vector3(0, s / S_RY, c / S_RZ).normalize();
  const T = new Vector3(0, S_RY * c, -S_RZ * s).normalize();
  const P = new Vector3(0, S_RY * s, S_CZ + S_RZ * c).addScaledVector(N, lift);
  return { P, N, T };
}

/** Sweeps a rounded-rectangle cross-section along the strap path. */
function sweepStrap(a0, a1, { width, thick = () => S_HALF_T, lift = () => 0 }, segs = 120, ring = 28) {
  const pos = [];
  const idx = [];
  for (let i = 0; i <= segs; i += 1) {
    const f = i / segs;
    const { P, N } = strapFrame(a0 + (a1 - a0) * f, lift(f));
    const w = width(f);
    const t = thick(f);
    for (let j = 0; j < ring; j += 1) {
      const th = (j / ring) * TAU;
      const c = Math.cos(th);
      const s = Math.sin(th);
      const u = w * Math.sign(c) * Math.abs(c) ** 0.3;
      const v = t * Math.sign(s) * Math.abs(s) ** 0.5;
      pos.push(P.x + S_X.x * u + N.x * v, P.y + N.y * v, P.z + N.z * v);
    }
  }
  for (let i = 0; i < segs; i += 1) {
    for (let j = 0; j < ring; j += 1) {
      const a = i * ring + j;
      const b = (i + 1) * ring + j;
      const c = (i + 1) * ring + ((j + 1) % ring);
      const d = i * ring + ((j + 1) % ring);
      idx.push(a, b, d, b, c, d);
    }
  }
  const geo = new BufferGeometry();
  geo.setAttribute('position', new Float32BufferAttribute(pos, 3));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  return geo;
}

const roundTip = (f, len) => (f < len ? Math.max(0.15, Math.sqrt(1 - ((len - f) / len) ** 2)) : 1);

function basisQuat(x, y, z) {
  return new Quaternion().setFromRotationMatrix(new Matrix4().makeBasis(x, y, z));
}

// Punched adjustment holes: on the strap below the buckle and on the tail.
const STRAP_HOLES = [
  ...[0.42, 0.56, 0.7, 0.84, 0.98].map((d) => ({ a: Math.PI + d, lift: 0 })),
  ...[0.42, 0.3].map((d) => ({ a: Math.PI - d, lift: TAIL_LIFT })),
].map(({ a, lift }) => {
  const { P, N } = strapFrame(a, lift + S_HALF_T + 0.001);
  return { position: P, quaternion: new Quaternion().setFromUnitVectors(new Vector3(0, 0, 1), N) };
});

const BUCKLE = (() => {
  const { P, N, T } = strapFrame(BUCKLE_A, S_HALF_T + 0.02);
  return { position: P, quaternion: basisQuat(S_X, T, N) };
})();

const KEEPER = (() => {
  const { P, N, T } = strapFrame(KEEPER_A, TAIL_LIFT / 2);
  return { position: P, quaternion: basisQuat(S_X, N, T.clone().negate()) };
})();

function Strap({ material, buckle }) {
  const hole = useStaticMaterial({ color: '#050506', roughness: 0.9 });
  const geometries = useMemo(
    () => ({
      // Main band: slightly wider at the lugs, tapering towards the back.
      band: sweepStrap(S_A0, TAU - S_A0, { width: (f) => 0.31 + 0.05 * (Math.abs(f - 0.5) * 2) ** 2 }),
      // Tail: rises out from under the buckle, runs up over the band, rounded tip.
      tail: sweepStrap(TAIL_START, BUCKLE_A, {
        width: (f) => 0.3 * roundTip(f, 0.14),
        thick: (f) => S_HALF_T * 0.92 * roundTip(f, 0.14),
        lift: (f) => TAIL_LIFT * Math.min(1, (1 - f) / 0.25),
      }),
    }),
    []
  );

  useEffect(
    () => () => {
      geometries.band.dispose();
      geometries.tail.dispose();
    },
    [geometries]
  );

  return (
    <group>
      <mesh geometry={geometries.band} material={material} castShadow />
      <mesh geometry={geometries.tail} material={material} castShadow />

      {STRAP_HOLES.map((h, i) => (
        <mesh key={i} material={hole} position={h.position} quaternion={h.quaternion}>
          <circleGeometry args={[0.028, 20]} />
        </mesh>
      ))}

      {/* Pin buckle: frame, hinge bar and tongue */}
      <group position={BUCKLE.position} quaternion={BUCKLE.quaternion}>
        {[-1, 1].map((s) => (
          <RoundedBox key={`side${s}`} args={[0.04, 0.27, 0.04]} radius={0.015} position={[s * 0.37, 0, 0]} material={buckle} />
        ))}
        {[-1, 1].map((s) => (
          <RoundedBox key={`end${s}`} args={[0.78, 0.04, 0.04]} radius={0.015} position={[0, s * 0.135, 0]} material={buckle} />
        ))}
        <RoundedBox args={[0.03, 0.17, 0.025]} radius={0.01} position={[0, -0.04, 0.01]} material={buckle} />
      </group>

      {/* Keeper loop holding the tail against the band */}
      <group position={KEEPER.position} quaternion={KEEPER.quaternion}>
        {[-1, 1].map((s) => (
          <RoundedBox key={`h${s}`} args={[0.7, 0.03, 0.07]} radius={0.012} position={[0, s * 0.112, 0]} material={material} />
        ))}
        {[-1, 1].map((s) => (
          <RoundedBox key={`v${s}`} args={[0.03, 0.25, 0.07]} radius={0.012} position={[s * 0.335, 0, 0]} material={material} />
        ))}
      </group>
    </group>
  );
}

// Optical sensor layout on the caseback (angle, radius).
const PHOTODIODES = [0.785, 2.356, 3.927, 5.498];

// Round case cross-section (radius, height), revolved and turned to face +Z.
const ROUND_CASE_PROFILE = [
  [0, -0.2], [0.7, -0.2], [0.8, -0.16], [0.86, -0.08], [0.87, 0.04], [0.85, 0.12], [0.8, 0.15], [0, 0.15],
].map(([r, y]) => new Vector2(r, y));

export function WatchModel({ color, accent }) {
  const caseMat = useSmoothMaterial(color, {
    metalness: 1,
    roughness: 0.22,
    clearcoat: 0.8,
    clearcoatRoughness: 0.1,
  });
  const polished = useSmoothMaterial(color, { metalness: 1, roughness: 0.08, clearcoat: 1 });
  const trim = useSmoothMaterial(accent, { metalness: 1, roughness: 0.18 });
  // Strap follows the case: gold case → gold strap, light → ivory, dark → black.
  const strapColor = isGoldTone(color) ? '#b8923e' : isLightColor(color) ? '#e9e4da' : '#1a1a1d';
  const strap = useSmoothMaterial(strapColor, {
    roughness: 0.5,
    clearcoat: 0.35,
    clearcoatRoughness: 0.45,
    sheen: 0.15,
    sheenColor: '#ffffff',
  });
  const glass = useStaticMaterial({
    color: '#020203',
    metalness: 0.3,
    roughness: 0.03,
    clearcoat: 1,
    clearcoatRoughness: 0,
  });

  const ceramic = useStaticMaterial({ color: '#0e0e10', roughness: 0.3, clearcoat: 1, side: 2 });
  const diode = useStaticMaterial({ color: '#1e3a5f', metalness: 0.4, roughness: 0.1, clearcoat: 1 });
  const ledGreen = useStaticMaterial({ color: '#34d399', emissive: '#34d399', emissiveIntensity: 2.2 });
  const ledRed = useStaticMaterial({ color: '#f43f5e', emissive: '#f43f5e', emissiveIntensity: 1.8 });

  const faceTexture = useCanvasTexture((ctx, now) => drawRoundFace(ctx, accent, now), [accent], true);
  const bezelTexture = useCanvasTexture((ctx) => drawBezel(ctx, accent), [accent]);
  const face = useStaticMaterial({ color: '#ffffff', toneMapped: false, roughness: 0.4, transparent: true });
  const bezel = useStaticMaterial({ color: '#ffffff', roughness: 0.35, metalness: 0.2, clearcoat: 1, transparent: true });

  useEffect(() => {
    face.map = faceTexture;
    face.emissiveMap = faceTexture;
    face.emissive.set('#ffffff');
    face.emissiveIntensity = 0.9;
    face.needsUpdate = true;
    bezel.map = bezelTexture;
    bezel.needsUpdate = true;
  }, [face, faceTexture, bezel, bezelTexture]);

  return (
    <group position={[0, 0, 0.6]}>
      <Strap material={strap} buckle={polished} />

      {/* Integrated lugs */}
      {[-1, 1].flatMap((sy) =>
        [-1, 1].map((sx) => (
          <RoundedBox
            key={`${sx}${sy}`}
            args={[0.12, 0.3, 0.2]}
            radius={0.05}
            position={[sx * 0.3, sy * 0.8, -0.04]}
            material={caseMat}
          />
        ))
      )}

      {/* Case + sensor caseback */}
      <mesh material={caseMat} rotation={[Math.PI / 2, 0, 0]} castShadow>
        <latheGeometry args={[ROUND_CASE_PROFILE, 128]} />
      </mesh>
      {/* Caseback: ceramic disc, ECG electrode ring, sapphire sensor dome */}
      <group position={[0, 0, -0.2]} rotation={[0, Math.PI, 0]}>
        <mesh material={ceramic} position={[0, 0, 0.004]}>
          <circleGeometry args={[0.66, 96]} />
        </mesh>
        <mesh material={trim} position={[0, 0, 0.008]}>
          <ringGeometry args={[0.5, 0.56, 96]} />
        </mesh>
        <mesh material={glass} rotation={[Math.PI / 2, 0, 0]} scale={[1, 0.25, 1]}>
          <sphereGeometry args={[0.32, 40, 20, 0, TAU, 0, Math.PI / 2]} />
        </mesh>
        {/* Heart-rate LEDs (green + red/IR) */}
        {[0, TAU / 3, (2 * TAU) / 3].map((a, i) => (
          <mesh key={a} material={i === 2 ? ledRed : ledGreen} position={[Math.cos(a) * 0.045, Math.sin(a) * 0.045, 0.081]}>
            <sphereGeometry args={[0.03, 16, 16]} />
          </mesh>
        ))}
        {/* Photodiodes */}
        {PHOTODIODES.map((a) => (
          <group key={a} position={[Math.cos(a) * 0.17, Math.sin(a) * 0.17, 0.064]} rotation={[0, 0, a]}>
            <mesh material={trim}>
              <boxGeometry args={[0.085, 0.085, 0.006]} />
            </mesh>
            <mesh material={diode} position={[0, 0, 0.004]}>
              <boxGeometry args={[0.065, 0.065, 0.006]} />
            </mesh>
          </group>
        ))}
        {/* Charging contacts */}
        {[-0.1, 0.1].map((x) => (
          <mesh key={x} material={trim} position={[x, -0.42, 0.012]}>
            <circleGeometry args={[0.03, 24]} />
          </mesh>
        ))}
      </group>

      {/* Tachymeter bezel: metal rims + printed ceramic insert */}
      <mesh material={polished} position={[0, 0, 0.15]}>
        <torusGeometry args={[0.84, 0.03, 16, 128]} />
      </mesh>
      <mesh material={bezel} position={[0, 0, 0.165]}>
        <ringGeometry args={[0.64, 0.83, 128]} />
      </mesh>
      <mesh material={trim} position={[0, 0, 0.17]}>
        <torusGeometry args={[0.64, 0.012, 12, 128]} />
      </mesh>

      {/* Crystal + live digital display */}
      <mesh material={glass} position={[0, 0, 0.158]}>
        <circleGeometry args={[0.64, 96]} />
      </mesh>
      <mesh material={face} position={[0, 0, 0.168]}>
        <circleGeometry args={[0.6, 96]} />
      </mesh>

      {/* Crown with accent ring + chronograph pushers */}
      <mesh material={polished} position={[0.93, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.09, 0.09, 0.14, 20]} />
      </mesh>
      <mesh material={trim} position={[1.005, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.065, 0.065, 0.015, 24]} />
      </mesh>
      {[-1, 1].map((s) => (
        <mesh
          key={s}
          material={polished}
          position={[Math.cos(s * 0.6) * 0.9, Math.sin(s * 0.6) * 0.9, 0]}
          rotation={[0, 0, s * 0.6 + Math.PI / 2]}
        >
          <cylinderGeometry args={[0.05, 0.05, 0.12, 16]} />
        </mesh>
      ))}
    </group>
  );
}

/* ------------------------------------------------------------------ */
/* 4. Smart Home Speaker — sphere on a tripod stand                   */
/** Tileable knit-fabric bump texture, drawn once on a canvas. */
function useKnitTexture() {
  const [texture] = useState(() => {
    const size = 64;
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#808080';
    ctx.fillRect(0, 0, size, size);
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
    for (let y = 0; y < size; y += 8) {
      for (let x = 0; x < size; x += 8) {
        ctx.strokeStyle = '#d0d0d0';
        ctx.beginPath();
        ctx.moveTo(x + 1, y + 1);
        ctx.lineTo(x + 4, y + 7);
        ctx.stroke();
        ctx.strokeStyle = '#3a3a3a';
        ctx.beginPath();
        ctx.moveTo(x + 7, y + 1);
        ctx.lineTo(x + 4, y + 7);
        ctx.stroke();
      }
    }
    const tex = new CanvasTexture(canvas);
    tex.wrapS = RepeatWrapping;
    tex.wrapT = RepeatWrapping;
    tex.repeat.set(36, 16);
    tex.anisotropy = 8;
    return tex;
  });
  useEffect(() => () => texture.dispose(), [texture]);
  return texture;
}

/** Soft swirling light shown through the glass touch surface. */
function useSwirlTexture(accent) {
  const [state] = useState(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 256;
    const texture = new CanvasTexture(canvas);
    texture.colorSpace = SRGBColorSpace;
    return { ctx: canvas.getContext('2d'), texture, accent: null };
  });

  useEffect(() => {
    const { ctx } = state;
    const c = 128;
    ctx.clearRect(0, 0, 256, 256);
    const glow = ctx.createRadialGradient(c, c, 20, c, c, 128);
    glow.addColorStop(0, 'rgba(0,0,0,1)');
    glow.addColorStop(0.55, accent);
    glow.addColorStop(1, 'rgba(0,0,0,1)');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, 256, 256);
    ctx.globalCompositeOperation = 'lighter';
    ['#ffffff', accent, '#f59e0b'].forEach((col, i) => {
      ctx.strokeStyle = col;
      ctx.globalAlpha = 0.55 - i * 0.12;
      ctx.lineWidth = 14 - i * 3;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.arc(c, c, 70 + i * 12, i * 2.1, i * 2.1 + 2.2);
      ctx.stroke();
    });
    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = 'source-over';
    state.texture.needsUpdate = true;
  }, [state, accent]);

  useEffect(() => () => state.texture.dispose(), [state]);
  return state.texture;
}

/** Knit-fabric material in the finish colour. */
function useSpeakerFabric(color, repeat = [36, 16]) {
  const fabric = useSmoothMaterial(color, {
    roughness: 0.92,
    metalness: 0,
    sheen: 0.45,
    sheenRoughness: 0.7,
    sheenColor: '#d6cfc4',
  });
  const knit = useKnitTexture();
  const [rx, ry] = repeat;
  useEffect(() => {
    const tex = knit.clone();
    tex.repeat.set(rx, ry);
    tex.needsUpdate = true;
    fabric.bumpMap = tex;
    fabric.bumpScale = 0.7;
    fabric.needsUpdate = true;
    return () => tex.dispose();
  }, [fabric, knit, rx, ry]);
  return fabric;
}

const SPHERE_R = 0.72;
const STAND_RING_Y = -0.58;
const STAND_LEGS = [0, (2 * Math.PI) / 3, (4 * Math.PI) / 3].map((a) => ({
  top: [Math.cos(a) * 0.34, STAND_RING_Y, Math.sin(a) * 0.34],
  foot: [Math.cos(a) * 0.62, -1.45, Math.sin(a) * 0.62],
}));

export function SpeakerModel({ color, accent, animate }) {
  const fabric = useSpeakerFabric(color, [40, 20]);
  const trim = useSmoothMaterial(accent, { metalness: 1, roughness: 0.2 });
  const metal = useSmoothMaterial(isLightColor(color) ? '#c9c6c0' : '#202023', {
    metalness: 1,
    roughness: 0.28,
    clearcoat: 0.6,
  });
  const glass = useStaticMaterial({ color: '#050506', roughness: 0.04, clearcoat: 1, metalness: 0.2 });
  const band = useSmoothMaterial(accent, { emissive: accent, emissiveIntensity: 2, toneMapped: false });
  const light = useStaticMaterial({ color: '#000000', transparent: true, toneMapped: false });
  const swirl = useSwirlTexture(accent);

  useEffect(() => {
    light.emissiveMap = swirl;
    light.emissive.set('#ffffff');
    light.needsUpdate = true;
  }, [light, swirl]);

  const swirlRef = useRef();
  useFrame(({ clock }, delta) => {
    const t = clock.elapsedTime;
    band.emissiveIntensity = animate ? 1.3 + Math.sin(t * 2.4) * 0.6 : 1.6;
    light.emissiveIntensity = animate ? 1.1 + Math.sin(t * 3.1) * 0.3 : 1.2;
    if (animate && swirlRef.current) swirlRef.current.rotation.z += delta * 0.6;
  });

  return (
    <group position={[0, 0.25, 0]}>
      {/* Fabric sphere */}
      <mesh material={fabric} castShadow>
        <sphereGeometry args={[SPHERE_R, 96, 64]} />
      </mesh>

      {/* Glass equator band with glowing light line */}
      <mesh material={glass}>
        <cylinderGeometry args={[SPHERE_R + 0.004, SPHERE_R + 0.004, 0.09, 128, 1, true]} />
      </mesh>
      <mesh material={band} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[SPHERE_R + 0.01, 0.008, 8, 160]} />
      </mesh>

      {/* Touch crown on top */}
      <mesh material={trim} position={[0, SPHERE_R - 0.018, 0]}>
        <cylinderGeometry args={[0.2, 0.22, 0.05, 64]} />
      </mesh>
      <mesh material={glass} position={[0, SPHERE_R + 0.009, 0]}>
        <cylinderGeometry args={[0.18, 0.18, 0.01, 64]} />
      </mesh>
      <mesh ref={swirlRef} material={light} position={[0, SPHERE_R + 0.015, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.15, 48]} />
      </mesh>

      {/* Tripod stand: cradle ring, three splayed legs, feet */}
      <mesh material={trim} position={[0, STAND_RING_Y, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.34, 0.022, 12, 64]} />
      </mesh>
      {STAND_LEGS.map((leg, i) => (
        <group key={i}>
          <Rod from={leg.top} to={leg.foot} radius={0.022} material={metal} />
          <mesh material={trim} position={leg.foot}>
            <sphereGeometry args={[0.035, 16, 16]} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

/* ------------------------------------------------------------------ */
/* 5. E-Bike — sleek urban commuter                                    */
/* ------------------------------------------------------------------ */
/** Rounded rectangular tube between two points (aero/carbon frame tubes). */
function Beam({ from, to, size = [0.06, 0.06], radius = 0.02, material }) {
  const [ax, ay, az] = from;
  const [bx, by, bz] = to;
  const { position, quaternion, length } = useMemo(() => {
    const a = new Vector3(ax, ay, az);
    const b = new Vector3(bx, by, bz);
    const dir = b.clone().sub(a);
    return {
      length: dir.length(),
      quaternion: new Quaternion().setFromUnitVectors(UP, dir.normalize()),
      position: a.add(b).multiplyScalar(0.5),
    };
  }, [ax, ay, az, bx, by, bz]);
  const r = Math.min(radius, size[0] / 2 - 0.001, size[1] / 2 - 0.001);
  return (
    <RoundedBox
      args={[size[0], length, size[1]]}
      radius={r}
      smoothness={4}
      position={position}
      quaternion={quaternion}
      material={material}
      castShadow
    />
  );
}


// Real commuter geometry (1 unit ≈ 0.54 m): 700c wheels, 430 mm chainstays,
// 73.5° seat angle, 71° head angle, 70 mm BB drop, 45 mm fork offset.
const WHEEL_R = 0.62;
const TYRE_T = 0.05;
const BIKE_SPOKES = Array.from({ length: 28 }, (_, i) => (i / 28) * TAU);
const add = (p, d, k) => [p[0] + d[0] * k, p[1] + d[1] * k, 0];
const lerp3 = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];

const REAR_AXLE = [-0.96, 0, 0];
const FRONT_AXLE = [0.96, 0, 0];
const BB = [-0.17, -0.13, 0];
const SEAT_DIR = [-Math.cos((73.5 * Math.PI) / 180), Math.sin((73.5 * Math.PI) / 180)];
const STEER_DIR = [-Math.cos((71 * Math.PI) / 180), Math.sin((71 * Math.PI) / 180)];
const STEER_FWD = [STEER_DIR[1], -STEER_DIR[0]];
const SEAT_TOP = add(BB, SEAT_DIR, 0.93);
const SEAT_CLUSTER = add(BB, SEAT_DIR, 0.84);
const SADDLE = add(SEAT_TOP, SEAT_DIR, 0.36);
const FORK_CROWN = add(add(FRONT_AXLE, STEER_DIR, 0.74), STEER_FWD, 0.08);
const HEAD_BOTTOM = add(FORK_CROWN, STEER_DIR, 0.03);
const HEAD_TOP = add(FORK_CROWN, STEER_DIR, 0.3);
const STEERER_TOP = add(HEAD_TOP, STEER_DIR, 0.05);
const BAR = add(STEERER_TOP, STEER_FWD, 0.15);
const CRANK_ANGLE = (-55 * Math.PI) / 180;
const CRANK_LEN = 0.32;
const CRANK_TIP = [BB[0] + Math.cos(CRANK_ANGLE) * CRANK_LEN, BB[1] + Math.sin(CRANK_ANGLE) * CRANK_LEN];
const FLOOR_Y = -(WHEEL_R + TYRE_T);
const BRAKE_CABLE = new CatmullRomCurve3([
  new Vector3(BAR[0] - 0.02, BAR[1] - 0.02, 0.26),
  new Vector3(BAR[0] + 0.12, BAR[1] - 0.1, 0.12),
  new Vector3(HEAD_TOP[0] + 0.08, HEAD_TOP[1] - 0.12, 0.05),
  new Vector3(HEAD_BOTTOM[0] - 0.05, HEAD_BOTTOM[1] - 0.12, 0.04),
]);

/** Cylinder in the wheel plane (XY), i.e. with its axis along Z. */
function Disc({ radius, thickness, position, material, segments = 48 }) {
  return (
    <mesh material={material} position={position} rotation={[Math.PI / 2, 0, 0]}>
      <cylinderGeometry args={[radius, radius, thickness, segments]} />
    </mesh>
  );
}

/**
 * Open arc band (mudguard) around an axle. Angles are standard XY angles in
 * radians, measured from +X (front) anticlockwise.
 */
function Fender({ center, from, to, material }) {
  return (
    <mesh material={material} position={center} rotation={[Math.PI / 2, 0, 0]}>
      <cylinderGeometry args={[WHEEL_R + TYRE_T + 0.03, WHEEL_R + TYRE_T + 0.03, 0.1, 72, 1, true, from + Math.PI / 2, to - from]} />
    </mesh>
  );
}

function BikeWheel({ position, rubber, rim, spoke, hub, rotor, animate, motor }) {
  const ref = useRef();
  useFrame((_, delta) => {
    if (animate && ref.current) ref.current.rotation.z -= delta * 1.6;
  });
  return (
    <group position={position}>
      <group ref={ref}>
        {/* Tyre */}
        <mesh material={rubber} castShadow>
          <torusGeometry args={[WHEEL_R, TYRE_T, 20, 128]} />
        </mesh>
        {/* Deep-section rim: outer band + two inner lips */}
        <group rotation={[Math.PI / 2, 0, 0]}>
          <mesh material={rim}>
            <cylinderGeometry args={[WHEEL_R - 0.035, WHEEL_R - 0.035, 0.045, 128, 1, true]} />
          </mesh>
        </group>
        {[-1, 1].map((s) => (
          <mesh key={s} material={rim} position={[0, 0, s * 0.022]}>
            <ringGeometry args={[WHEEL_R - 0.1, WHEEL_R - 0.035, 128]} />
          </mesh>
        ))}
        {/* Laced spokes from both hub flanges to the rim */}
        {BIKE_SPOKES.map((a, i) => {
          const z = i % 2 ? 0.045 : -0.045;
          const lead = i % 4 < 2 ? 0.22 : -0.22;
          const r0 = motor ? 0.1 : 0.035;
          return (
            <Rod
              key={a}
              from={[Math.cos(a + lead) * r0, Math.sin(a + lead) * r0, z]}
              to={[Math.cos(a) * (WHEEL_R - 0.1), Math.sin(a) * (WHEEL_R - 0.1), 0]}
              radius={0.004}
              segments={5}
              material={spoke}
            />
          );
        })}
        {/* Hub (rear = motor) */}
        <Disc radius={motor ? 0.11 : 0.035} thickness={motor ? 0.11 : 0.1} position={[0, 0, 0]} material={hub} segments={40} />
        {motor && (
          <>
            {[-1, 1].map((s) => (
              <mesh key={s} material={rotor} position={[0, 0, s * 0.056]}>
                <torusGeometry args={[0.095, 0.006, 8, 48]} />
              </mesh>
            ))}
          </>
        )}
        {/* Disc rotor on the left */}
        <mesh material={rotor} position={[0, 0, -0.07]}>
          <ringGeometry args={[0.05, 0.11, 48]} />
        </mesh>
      </group>
    </group>
  );
}

export function EbikeModel({ color, accent, animate }) {
  const frame = useSmoothMaterial(color, {
    metalness: 0.25,
    roughness: 0.32,
    clearcoat: 1,
    clearcoatRoughness: 0.06,
  });
  const trim = useSmoothMaterial(accent, { metalness: 1, roughness: 0.25 });
  const dark = useStaticMaterial({ color: '#151517', metalness: 0.7, roughness: 0.35, clearcoat: 0.4 });
  const rubber = useStaticMaterial({ color: '#111113', roughness: 0.92 });
  const spoke = useStaticMaterial({ color: '#b4b4bb', metalness: 1, roughness: 0.25 });
  const steel = useStaticMaterial({ color: '#8d8d95', metalness: 1, roughness: 0.3, side: 2 });
  const leather = useStaticMaterial({ color: '#2f241e', roughness: 0.65, sheen: 0.5, sheenColor: '#7a5e50' });
  const grip = useStaticMaterial({ color: '#1d1714', roughness: 0.8 });
  const lamp = useStaticMaterial({ color: '#ffffff', emissive: '#fff4d6', emissiveIntensity: 3, toneMapped: false });
  const tail = useStaticMaterial({ color: '#ff3b3b', emissive: '#ff2a2a', emissiveIntensity: 2.5, toneMapped: false });
  const screen = useSmoothMaterial(accent, { emissive: accent, emissiveIntensity: 1, roughness: 0.3 });
  const charge = useSmoothMaterial(accent, { emissive: accent, emissiveIntensity: 1.8, toneMapped: false });
  const fender = useSmoothMaterial(color, { metalness: 0.2, roughness: 0.4, clearcoat: 0.6, side: 2 });

  useFrame(({ clock }) => {
    charge.emissiveIntensity = animate ? 1.2 + Math.sin(clock.elapsedTime * 2.5) * 0.8 : 1.6;
  });

  const batteryLeds = [0.5, 0.56, 0.62, 0.68, 0.74].map((t) => lerp3(BB, HEAD_BOTTOM, t));

  return (
    <group position={[0, -0.26, 0]}>
      <BikeWheel position={REAR_AXLE} rubber={rubber} rim={dark} spoke={spoke} hub={dark} rotor={steel} animate={animate} motor />
      <BikeWheel position={FRONT_AXLE} rubber={rubber} rim={dark} spoke={spoke} hub={dark} rotor={steel} animate={animate} />

      {/* ---- Frame ---- */}
      {/* Battery downtube (oversized), seat tube, sloping top tube, head tube */}
      <Beam from={BB} to={HEAD_BOTTOM} size={[0.17, 0.12]} radius={0.055} material={frame} />
      <Beam from={BB} to={SEAT_TOP} size={[0.085, 0.075]} radius={0.035} material={frame} />
      <Beam from={add(HEAD_TOP, STEER_DIR, -0.06)} to={add(SEAT_CLUSTER, SEAT_DIR, 0.05)} size={[0.075, 0.065]} radius={0.03} material={frame} />
      <Beam from={FORK_CROWN} to={HEAD_TOP} size={[0.12, 0.1]} radius={0.045} material={frame} />
      {/* BB shell + motor-free bottom bracket */}
      <Disc radius={0.07} thickness={0.13} position={BB} material={frame} />
      {/* Chainstays + seatstays */}
      {[-1, 1].map((s) => (
        <group key={s}>
          <Beam from={[REAR_AXLE[0], 0, s * 0.07]} to={[BB[0] - 0.04, BB[1] + 0.02, s * 0.05]} size={[0.05, 0.035]} radius={0.016} material={frame} />
          <Beam from={[REAR_AXLE[0], 0, s * 0.07]} to={[SEAT_CLUSTER[0], SEAT_CLUSTER[1], s * 0.03]} size={[0.04, 0.03]} radius={0.013} material={frame} />
          {/* Rear dropout */}
          <RoundedBox args={[0.09, 0.07, 0.02]} radius={0.008} position={[REAR_AXLE[0], 0, s * 0.072]} material={dark} />
        </group>
      ))}

      {/* Battery: gold seam + 5-LED charge gauge on the downtube side */}
      <Beam from={[...lerp3(BB, HEAD_BOTTOM, 0.12).slice(0, 2), 0.062]} to={[...lerp3(BB, HEAD_BOTTOM, 0.88).slice(0, 2), 0.062]} size={[0.01, 0.004]} radius={0.001} material={trim} />
      {batteryLeds.map((p, i) => (
        <mesh key={i} material={i < 4 ? charge : dark} position={[p[0] - 0.03, p[1] + 0.045, 0.062]}>
          <sphereGeometry args={[0.011, 10, 10]} />
        </mesh>
      ))}

      {/* ---- Fork ---- */}
      <RoundedBox args={[0.1, 0.05, 0.19]} radius={0.02} position={FORK_CROWN} material={frame} />
      {[-1, 1].map((s) => (
        <group key={s}>
          <Beam from={[FORK_CROWN[0], FORK_CROWN[1], s * 0.075]} to={[FRONT_AXLE[0], 0, s * 0.07]} size={[0.045, 0.035]} radius={0.016} material={frame} />
          <RoundedBox args={[0.06, 0.06, 0.02]} radius={0.008} position={[FRONT_AXLE[0], 0, s * 0.072]} material={dark} />
        </group>
      ))}
      {/* Brake calipers (left side) */}
      <RoundedBox args={[0.09, 0.05, 0.035]} radius={0.012} position={[FRONT_AXLE[0] - 0.02, 0.1, -0.085]} material={dark} />
      <RoundedBox args={[0.09, 0.05, 0.035]} radius={0.012} position={[REAR_AXLE[0] + 0.1, 0.06, -0.085]} material={dark} />

      {/* ---- Cockpit ---- */}
      <Beam from={HEAD_TOP} to={STEERER_TOP} size={[0.06, 0.06]} radius={0.025} material={dark} />
      <Beam from={STEERER_TOP} to={BAR} size={[0.055, 0.05]} radius={0.022} material={dark} />
      {/* Flat bar with slight back-sweep */}
      {[-1, 1].map((s) => (
        <group key={s}>
          <Rod from={[BAR[0], BAR[1], 0]} to={[BAR[0] - 0.02, BAR[1], s * 0.24]} radius={0.017} material={dark} />
          <Rod from={[BAR[0] - 0.02, BAR[1], s * 0.24]} to={[BAR[0] - 0.07, BAR[1], s * 0.37]} radius={0.016} material={dark} />
          <Rod from={[BAR[0] - 0.035, BAR[1], s * 0.27]} to={[BAR[0] - 0.075, BAR[1], s * 0.38]} radius={0.024} material={grip} />
          {/* Brake lever */}
          <Beam
            from={[BAR[0] - 0.02, BAR[1], s * 0.24]}
            to={[BAR[0] + 0.07, BAR[1] - 0.04, s * 0.32]}
            size={[0.015, 0.02]}
            radius={0.006}
            material={dark}
          />
        </group>
      ))}
      <mesh material={dark}>
        <tubeGeometry args={[BRAKE_CABLE, 32, 0.008, 8]} />
      </mesh>
      {/* Integrated display on the stem */}
      <group position={[BAR[0] - 0.05, BAR[1] + 0.045, 0]} rotation={[0, 0, -0.35]}>
        <RoundedBox args={[0.11, 0.02, 0.08]} radius={0.008} material={dark} />
        <mesh material={screen} position={[0, 0.011, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[0.08, 0.055]} />
        </mesh>
      </group>
      {/* Headlight in the head tube */}
      <group position={add(add(FORK_CROWN, STEER_DIR, 0.17), STEER_FWD, 0.06)}>
        <RoundedBox args={[0.03, 0.09, 0.07]} radius={0.012} rotation={[0, 0, -(Math.PI / 2 - Math.atan2(STEER_DIR[1], STEER_DIR[0]))]} material={lamp} />
      </group>

      {/* ---- Seat ---- */}
      <Beam from={SEAT_TOP} to={SADDLE} size={[0.045, 0.045]} radius={0.02} material={dark} />
      <Disc radius={0.05} thickness={0.03} position={[SEAT_TOP[0], SEAT_TOP[1] + 0.01, 0]} material={trim} />
      <group position={[SADDLE[0] + 0.02, SADDLE[1] + 0.05, 0]} rotation={[0, 0, -0.04]}>
        <RoundedBox args={[0.48, 0.055, 0.11]} radius={0.025} position={[0.06, 0, 0]} material={leather} castShadow />
        <RoundedBox args={[0.22, 0.06, 0.24]} radius={0.028} position={[-0.11, 0, 0]} material={leather} castShadow />
        <RoundedBox args={[0.025, 0.035, 0.1]} radius={0.01} position={[-0.23, -0.045, 0]} material={tail} />
      </group>

      {/* ---- Drivetrain: belt, chainring, cog, cranks, pedals ---- */}
      {/* Chainring: gold ring on a dark 5-arm spider */}
      <mesh material={trim} position={[BB[0], BB[1], 0.095]}>
        <torusGeometry args={[0.15, 0.014, 8, 64]} />
      </mesh>
      {[0, 1, 2, 3, 4].map((i) => {
        const a = (i / 5) * TAU + 0.3;
        return (
          <Beam
            key={i}
            from={[BB[0], BB[1], 0.1]}
            to={[BB[0] + Math.cos(a) * 0.145, BB[1] + Math.sin(a) * 0.145, 0.1]}
            size={[0.03, 0.012]}
            radius={0.005}
            material={dark}
          />
        );
      })}
      <Disc radius={0.045} thickness={0.03} position={[BB[0], BB[1], 0.104]} material={dark} />
      <Disc radius={0.08} thickness={0.015} position={[REAR_AXLE[0], 0, 0.095]} material={trim} />
      <Beam from={[BB[0], BB[1] + 0.17, 0.095]} to={[REAR_AXLE[0], 0.08, 0.095]} size={[0.012, 0.03]} radius={0.004} material={rubber} />
      <Beam from={[BB[0], BB[1] - 0.17, 0.095]} to={[REAR_AXLE[0], -0.08, 0.095]} size={[0.012, 0.03]} radius={0.004} material={rubber} />
      {[1, -1].map((s) => {
        const tip = s > 0 ? CRANK_TIP : [2 * BB[0] - CRANK_TIP[0], 2 * BB[1] - CRANK_TIP[1]];
        return (
          <group key={s}>
            <Beam from={[BB[0], BB[1], s * 0.125]} to={[tip[0], tip[1], s * 0.13]} size={[0.035, 0.022]} radius={0.01} material={dark} />
            <RoundedBox args={[0.1, 0.025, 0.09]} radius={0.01} position={[tip[0], tip[1], s * 0.19]} material={rubber} />
          </group>
        );
      })}

      {/* ---- Mudguards + stays ---- */}
      <Fender center={REAR_AXLE} from={0.35 * Math.PI} to={1.15 * Math.PI} material={fender} />
      <Fender center={FRONT_AXLE} from={-0.08 * Math.PI} to={0.68 * Math.PI} material={fender} />
      {[-1, 1].map((s) => (
        <group key={s}>
          <Rod
            from={[REAR_AXLE[0], 0, s * 0.075]}
            to={[REAR_AXLE[0] + Math.cos(1.1 * Math.PI) * 0.7, Math.sin(1.1 * Math.PI) * 0.7, s * 0.05]}
            radius={0.006}
            segments={6}
            material={steel}
          />
          <Rod
            from={[FRONT_AXLE[0], 0, s * 0.075]}
            to={[FRONT_AXLE[0] + Math.cos(-0.05 * Math.PI) * 0.7, Math.sin(-0.05 * Math.PI) * 0.7, s * 0.05]}
            radius={0.006}
            segments={6}
            material={steel}
          />
        </group>
      ))}

      {/* Kickstand (left side) resting on the floor */}
      <Rod from={[BB[0] - 0.3, BB[1] + 0.05, -0.06]} to={[BB[0] - 0.42, FLOOR_Y, -0.24]} radius={0.014} material={dark} />
      <RoundedBox args={[0.06, 0.015, 0.05]} radius={0.006} position={[BB[0] - 0.42, FLOOR_Y + 0.008, -0.24]} material={rubber} />
    </group>
  );
}
