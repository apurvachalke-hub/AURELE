/*
 * WebGL studio stage: lighting, reflections, soft floor shadow, drag-to-rotate
 * with inertia, gentle auto-spin, pointer parallax, and an optional "focus"
 * mode that turns the product to face a selected engineering hotspot.
 *
 * Loaded lazily through <Product3D />, so three.js never blocks first paint.
 */
import { useEffect, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { ContactShadows, Environment, Float, Lightformer } from '@react-three/drei';
import { MathUtils } from 'three';
import { MODEL_REGISTRY } from './modelRegistry';
import { DEFAULT_ACCENT } from './materials';

const TAU = Math.PI * 2;

function shortestAngle(from, to) {
  return MathUtils.euclideanModulo(to - from + Math.PI, TAU) - Math.PI;
}

function Rig({ entry, color, accent, drag, focusAngle, animate }) {
  const spin = useRef();
  const tilt = useRef();
  const { Component } = entry;

  useEffect(() => {
    drag.current.userMoved = false;
  }, [focusAngle, drag]);

  useFrame((state, delta) => {
    const g = spin.current;
    const d = drag.current;
    if (!g) return;

    if (focusAngle !== null && !d.userMoved) {
      g.rotation.y += shortestAngle(g.rotation.y, focusAngle) * (1 - Math.exp(-delta * 4));
    } else {
      g.rotation.y += d.delta;
      d.delta = 0;
      if (!d.dragging) {
        g.rotation.y += d.velocity;
        d.velocity *= Math.exp(-delta * 4);
        if (animate && focusAngle === null) g.rotation.y += delta * 0.35;
      }
    }

    // Subtle pointer parallax
    if (tilt.current) {
      tilt.current.rotation.x = MathUtils.damp(tilt.current.rotation.x, -state.pointer.y * 0.12, 4, delta);
      tilt.current.rotation.z = MathUtils.damp(tilt.current.rotation.z, state.pointer.x * 0.04, 4, delta);
    }

    // Inspection view (Engineering section) frames the whole product with room to spare
    // On narrow portrait canvases (small phones) pull back so the product's width still fits.
    const aspect = state.size.width / Math.max(state.size.height, 1);
    const fit = Math.max(1, 0.95 / aspect);
    const targetZ = (focusAngle !== null ? 6.6 : 5.6) * fit;
    state.camera.position.z = MathUtils.damp(state.camera.position.z, targetZ, 3, delta);
  });

  return (
    <>
      <Float
        speed={animate ? 1.5 : 0}
        rotationIntensity={animate ? 0.2 : 0}
        floatIntensity={animate ? 0.5 : 0}
        floatingRange={[-0.06, 0.06]}
      >
        <group ref={tilt}>
          <group ref={spin}>
            <group scale={entry.scale} rotation={entry.rotation}>
              <Component color={color} accent={accent} animate={animate} />
            </group>
          </group>
        </group>
      </Float>
      <ContactShadows
        position={[0, entry.floorY, 0]}
        opacity={0.5}
        scale={6}
        blur={2.8}
        far={2.6}
        resolution={512}
        frames={animate ? Infinity : 1}
      />
    </>
  );
}

function Studio({ accent }) {
  return (
    <>
      <ambientLight intensity={0.35} />
      <directionalLight position={[3, 5, 4]} intensity={2.2} />
      <directionalLight position={[-4, 2, -3]} intensity={1.2} color={accent} />
      {/* Generated locally — no HDR files are downloaded */}
      <Environment resolution={256} frames={1}>
        <group rotation={[-Math.PI / 3, 0, 1]}>
          <Lightformer form="circle" intensity={4} rotation-x={Math.PI / 2} position={[0, 5, -9]} scale={2} />
          <Lightformer form="circle" intensity={2} rotation-y={Math.PI / 2} position={[-5, 1, -1]} scale={2} />
          <Lightformer form="ring" color={accent} intensity={2.5} rotation-y={Math.PI / 2} position={[-5, -1, -1]} scale={6} />
          <Lightformer form="rect" intensity={2} rotation-y={-Math.PI / 2} position={[10, 1, 0]} scale={[20, 5, 1]} />
        </group>
      </Environment>
    </>
  );
}

export default function ProductStage({
  demoId,
  finish,
  focusIndex = null,
  animate = true,
  className = '',
  label,
}) {
  const entry = MODEL_REGISTRY[demoId] ?? MODEL_REGISTRY.headphones;
  const accent = finish.accent ?? DEFAULT_ACCENT;
  const focusAngle =
    focusIndex === null ? null : entry.focusAngles[focusIndex % entry.focusAngles.length];

  const wrapper = useRef(null);
  const drag = useRef({ dragging: false, lastX: 0, delta: 0, velocity: 0, userMoved: false });
  const [inView, setInView] = useState(true);

  // Pause rendering when the stage scrolls off-screen.
  useEffect(() => {
    const el = wrapper.current;
    if (!el || typeof IntersectionObserver === 'undefined') return undefined;
    const observer = new IntersectionObserver(([e]) => setInView(e.isIntersecting), {
      rootMargin: '120px',
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const onPointerDown = (e) => {
    const d = drag.current;
    d.dragging = true;
    d.userMoved = true;
    d.lastX = e.clientX;
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };
  const onPointerMove = (e) => {
    const d = drag.current;
    if (!d.dragging) return;
    const dx = (e.clientX - d.lastX) * 0.008;
    d.lastX = e.clientX;
    d.delta += dx;
    d.velocity = dx;
  };
  const endDrag = () => {
    drag.current.dragging = false;
  };

  return (
    <div
      ref={wrapper}
      role="img"
      aria-label={label}
      className={`relative cursor-grab active:cursor-grabbing select-none ${className}`}
      style={{ touchAction: 'pan-y' }}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
      onPointerLeave={endDrag}
    >
      <Canvas
        frameloop={inView ? 'always' : 'never'}
        dpr={[1, 1.75]}
        camera={{ position: [0, 0.35, 5.6], fov: 32 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <Studio accent={accent} />
        <Rig
          entry={entry}
          color={finish.swatch}
          accent={accent}
          drag={drag}
          focusAngle={focusAngle}
          animate={animate}
        />
      </Canvas>
    </div>
  );
}
