/* Three.js для игры. На «Быстрой» графике дорогие материалы (металл, неровности, отражения) заменяются простыми: на слабой видеокарте они отнимали до трети кадра. Включается до создания первого материала. */
import { MeshStandardMaterial as Std, MeshPhysicalMaterial as Phys, MeshLambertMaterial } from 'three';
export * from 'three';
export const LITE = { on: false };
const KEEP = ['color', 'map', 'alphaMap', 'emissive', 'emissiveIntensity', 'emissiveMap', 'transparent', 'opacity', 'side', 'depthWrite', 'depthTest', 'vertexColors', 'blending', 'toneMapped', 'alphaTest', 'visible', 'flatShading', 'polygonOffset', 'polygonOffsetFactor', 'polygonOffsetUnits'];
/* Этих свойств у простого материала нет: если модель задаст их после создания, шейдер не соберётся и предмет пропадёт. */
const NO = ['clearcoat', 'sheen', 'transmission', 'iridescence', 'dispersion', 'anisotropy'];
const low = (o = {}) => { const q = {}; for (const k of KEEP) if (o[k] !== undefined) q[k] = o[k]; const m = new MeshLambertMaterial(q); m.userData.lite = true; for (const k of NO) Object.defineProperty(m, k, { get: () => 0, set() {} }); return m; };
export function MeshStandardMaterial(o) { return LITE.on ? low(o) : new Std(o); }
export function MeshPhysicalMaterial(o) { return LITE.on ? low(o) : new Phys(o); }
