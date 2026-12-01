import { Component, Suspense, lazy, useEffect, useState } from 'react';

const ProductStage = lazy(() => import('./ProductStage'));

function hasWebGL() {
  if (typeof window === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    return Boolean(canvas.getContext('webgl2') || canvas.getContext('webgl'));
  } catch {
    return false;
  }
}

function usePrefersReducedMotion() {
  const query = '(prefers-reduced-motion: reduce)';
  const [reduced, setReduced] = useState(
    () => typeof window !== 'undefined' && window.matchMedia?.(query).matches
  );
  useEffect(() => {
    const mq = window.matchMedia?.(query);
    if (!mq) return undefined;
    const onChange = (e) => setReduced(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);
  return reduced;
}

class StageErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { failed: false };
  }

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

function Loader() {
  return (
    <div className="absolute inset-0 flex items-center justify-center">
      <div className="relative w-28 h-28">
        <span className="absolute inset-0 rounded-full border border-[var(--accent-gold)]/30 animate-ping" />
        <span className="absolute inset-4 rounded-full bg-[var(--accent-gold)]/10 blur-xl" />
      </div>
    </div>
  );
}

/**
 * Drop-in 3D product viewer.
 * Falls back to the finish photo when WebGL is unavailable or errors.
 */
export default function Product3D({ demo, finish, focusIndex = null, className = '' }) {
  const [webgl] = useState(hasWebGL);
  const reducedMotion = usePrefersReducedMotion();

  const fallback = (
    <img
      width={1000}
      height={1000}
      src={finish.image}
      alt={`${demo.productName} in ${finish.name}`}
      className={`w-full h-full object-cover rounded-[2rem] ${className}`}
    />
  );

  if (!webgl) return fallback;

  return (
    <StageErrorBoundary fallback={fallback}>
      <Suspense fallback={<div className={`relative ${className}`}><Loader /></div>}>
        <ProductStage
          demoId={demo.id}
          finish={finish}
          focusIndex={focusIndex}
          animate={!reducedMotion}
          className={className}
          label={`Interactive 3D model of ${demo.productName} in ${finish.name}. Drag to rotate.`}
        />
      </Suspense>
    </StageErrorBoundary>
  );
}
