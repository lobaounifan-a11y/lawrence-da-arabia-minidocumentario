import { continueRender, delayRender, staticFile } from 'remotion';
const list: [string, string, string, string][] = [
  ['Cinzel', 'cinzel-latin-400-normal', '400', 'normal'], ['Cinzel', 'cinzel-latin-700-normal', '700', 'normal'], ['Cinzel', 'cinzel-latin-900-normal', '900', 'normal'],
  ['Oswald', 'oswald-latin-400-normal', '400', 'normal'], ['Oswald', 'oswald-latin-500-normal', '500', 'normal'], ['Oswald', 'oswald-latin-700-normal', '700', 'normal'],
  ['Inter', 'inter-latin-400-normal', '400', 'normal'], ['Inter', 'inter-latin-600-normal', '600', 'normal'], ['Inter', 'inter-latin-800-normal', '800', 'normal'],
  ['Special Elite', 'special-elite-latin-400-normal', '400', 'normal'],
  ['Playfair Display', 'playfair-display-latin-400-normal', '400', 'normal'], ['Playfair Display', 'playfair-display-latin-700-normal', '700', 'normal'],
  ['Playfair Display', 'playfair-display-latin-400-italic', '400', 'italic'], ['Playfair Display', 'playfair-display-latin-700-italic', '700', 'italic'],
];
let loaded = false;
export const loadFonts = () => {
  if (loaded || typeof document === 'undefined') return; loaded = true;
  const h = delayRender('fonts');
  Promise.all(list.map(([fam, file, weight, style]) => {
    const f = new FontFace(fam, `url(${staticFile(`fonts/${file}.woff2`)}) format('woff2')`, { weight, style });
    return f.load().then((ff) => { (document as any).fonts.add(ff); });
  })).then(() => continueRender(h)).catch((e) => { console.error(e); continueRender(h); });
};
