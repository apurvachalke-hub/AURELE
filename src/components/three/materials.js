import { useEffect, useMemo, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Color, MeshPhysicalMaterial } from 'three';

/**
 * Creates a physical material once and smoothly animates its color
 * whenever `color` changes (e.g. when the buyer switches finish).
 */
export function useSmoothMaterial(color, params = {}) {
  const [material] = useState(
    () => new MeshPhysicalMaterial({ ...params, color: new Color(color) })
  );
  // Polished light metals (silver, titanium) mirror the dark studio and read
  // as black, so those finishes get a brighter base, a brushed surface and
  // stronger reflections.
  const baseRoughness = params.roughness ?? 1;
  const isMetal = (params.metalness ?? 0) >= 0.9;
  const brightNeutral = isMetal && isBrightNeutral(color);
  const target = useMemo(() => {
    const c = new Color(color);
    return brightNeutral ? c.lerp(new Color('#ffffff'), 0.4) : c;
  }, [color, brightNeutral]);
  const targetRoughness = brightNeutral ? Math.max(baseRoughness, 0.42) : baseRoughness;
  const targetEnv = brightNeutral ? 3 : 1;

  useFrame((_, delta) => {
    const k = 1 - Math.exp(-delta * 6);
    material.color.lerp(target, k);
    material.roughness += (targetRoughness - material.roughness) * k;
    material.envMapIntensity += (targetEnv - material.envMapIntensity) * k;
  });

  useEffect(() => () => material.dispose(), [material]);

  return material;
}

/** Static (non-animated) material, disposed automatically. */
export function useStaticMaterial(params) {
  const [material] = useState(() => new MeshPhysicalMaterial(params));
  useEffect(() => () => material.dispose(), [material]);
  return material;
}

/** Returns true for light swatches so trims/straps can contrast. */
export function isLightColor(hex) {
  const value = hex.replace('#', '');
  const r = parseInt(value.slice(0, 2), 16);
  const g = parseInt(value.slice(2, 4), 16);
  const b = parseInt(value.slice(4, 6), 16);
  return (r * 0.299 + g * 0.587 + b * 0.114) / 255 > 0.6;
}

/** Light, low-saturation colours: silver, titanium, platinum. */
function isBrightNeutral(hex) {
  const c = new Color(hex);
  const max = Math.max(c.r, c.g, c.b);
  const min = Math.min(c.r, c.g, c.b);
  const saturation = max === 0 ? 0 : (max - min) / max;
  // Linear-space values: #a1a1aa ≈ 0.36, #27272a ≈ 0.02.
  return max > 0.15 && saturation < 0.15;
}

export const DEFAULT_ACCENT = '#d9b36a';
