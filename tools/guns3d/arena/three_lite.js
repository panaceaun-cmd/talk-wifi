/* Three.js для игры. На «Быстрой» графике дорогие материалы (металл, неровности, отражения) заменяются простыми: на слабой видеокарте они отнимали до трети кадра. Включается до создания первого материала. */
import { MeshStandardMaterial as Std, MeshPhysicalMaterial as Phys, MeshLambertMaterial } from 'three';
export * from 'three';
export const LITE = { on: false };
const KEEP = ['color', 'map', 'alphaMap', 'emissive', 'emissiveIntensity', 'emissiveMap', 'transparent', 'opacity', 'side', 'depthWrite', 'depthTest', 'vertexColors', 'blending', 'toneMapped', 'alphaTest', 'visible', 'flatShading', 'polygonOffset', 'polygonOffsetFactor', 'polygonOffsetUnits'];
const low = (o = {}) => { const q = {}; for (const k of KEEP) if (o[k] !== undefined) q[k] = o[k]; const m = new MeshLambertMaterial(q); m.userData.lite = true; return m; };
export function MeshStandardMaterial(o) { return LITE.on ? low(o) : new Std(o); }
export function MeshPhysicalMaterial(o) { return LITE.on ? low(o) : new Phys(o); }
