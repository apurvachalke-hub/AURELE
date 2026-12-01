import {
  EbikeModel,
  HeadphonesModel,
  RingModel,
  SpeakerModel,
  WatchModel,
} from './ProductModels';

/**
 * Maps each demo id (from demosData.js) to its 3D model and staging.
 * - scale:       overall model size inside the stage
 * - rotation:    resting orientation [x, y, z] in radians
 * - floorY:      where the soft contact shadow sits
 * - focusAngles: Y-rotation the model turns to for each engineering hotspot
 */
export const MODEL_REGISTRY = {
  headphones: {
    Component: HeadphonesModel,
    scale: 1,
    rotation: [0.14, -0.55, 0],
    floorY: -1.42,
    focusAngles: [1.2, 0.2, -0.9],
  },
  'smart-ring': {
    Component: RingModel,
    scale: 1.05,
    rotation: [0.5, -0.35, 0.3],
    floorY: -1.35,
    focusAngles: [Math.PI, -0.4, 0.6],
  },
  smartwatch: {
    Component: WatchModel,
    scale: 0.78,
    rotation: [0.12, -0.45, 0],
    floorY: -1.02,
    focusAngles: [0, -0.9, Math.PI - 0.75],
  },
  speaker: {
    Component: SpeakerModel,
    scale: 0.95,
    rotation: [0.22, -0.5, 0],
    floorY: -1.18,
    focusAngles: [0, Math.PI, Math.PI / 2],
  },
  ebike: {
    Component: EbikeModel,
    scale: 1.05,
    rotation: [0.08, -0.45, 0],
    floorY: -0.98,
    focusAngles: [0, -0.9, 0.7],
  },
};
