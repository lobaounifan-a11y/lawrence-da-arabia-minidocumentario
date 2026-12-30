import { geoOrthographic, geoPath, geoGraticule10 } from 'd3-geo';
import landWorld from '../../public/geo/land_world.json';
import countriesWorld from '../../public/geo/countries_world.json';
import countriesRegion from '../../public/geo/countries_region.json';
import rivers from '../../public/geo/rivers.json';
import lakes from '../../public/geo/lakes.json';
import ottoman from '../../public/geo/ottoman1914.json';
import arabProv from '../../public/geo/arab_provinces1914.json';
import ctx1914 from '../../public/geo/context1914.json';
import mandates from '../../public/geo/mandates1920s.json';
import sykesPicot from '../../public/geo/sykes_picot1916.json';
import spEnclave from '../../public/geo/sp_enclave.json';
import kurds from '../../public/geo/kurdish_area.json';
export const GEO: Record<string, any> = { landWorld, countriesWorld, countriesRegion, rivers, lakes, ottoman, arabProv, ctx1914, mandates, sykesPicot, spEnclave, kurds };
export const graticule = geoGraticule10();
export type Cam = { lon: number; lat: number; scale: number; x?: number; y?: number; tilt?: number };
export const makeProj = (cam: Cam) => geoOrthographic().rotate([-cam.lon, -cam.lat, cam.tilt ?? 0]).scale(cam.scale).translate([cam.x ?? 960, cam.y ?? 540]).clipAngle(90).precision(0.3);
export const makePath = (cam: Cam) => { const p = makeProj(cam); return { proj: p, path: geoPath(p) }; };
// Cameras (orthographic)
export const CAM = {
  globo: { lon: 25, lat: 25, scale: 430 },
  regiao: { lon: 41, lat: 31, scale: 2750 },
  levante: { lon: 40.5, lat: 33.5, scale: 3600 },
  arabia: { lon: 38.5, lat: 27.5, scale: 2700 },
  sp: { lon: 40.5, lat: 34.2, scale: 3900 },
  atual: { lon: 43, lat: 30, scale: 2300 },
};
export const PLACES: Record<string, [number, number]> = {
  suez: [32.35, 30.6], istambul: [28.98, 41.01], meca: [39.83, 21.42], medina: [39.61, 24.47], yanbu: [38.06, 24.09], wejh: [36.45, 26.23],
  aqaba: [35.0, 29.53], damasco: [36.29, 33.51], deraa: [36.1, 32.62], amman: [35.93, 31.95], maan: [35.73, 30.19], tabuk: [36.57, 28.38],
  ula: [37.92, 26.6], bagda: [44.36, 33.31], basra: [47.78, 30.51], mosul: [43.13, 36.34], jerusalem: [35.22, 31.78], beirute: [35.5, 33.89],
  alepo: [37.16, 36.2], haifa: [34.99, 32.79], cairo: [31.24, 30.04], kirkuk: [44.39, 35.47], hormuz: [56.4, 26.6], babelmandeb: [43.4, 12.6],
  bosforo: [29.05, 41.1], teera: [51.39, 35.69], ancara: [32.85, 39.93], riad: [46.72, 24.69], adana: [35.32, 37.0],
};
