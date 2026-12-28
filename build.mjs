// Składa całą stronę w jeden plik index.html: skrypt, style, kroje, zdjęcia i model 3D w środku.
import { build, context, transformSync } from 'esbuild'; import fs from 'fs'; import path from 'path'; import { fileURLToPath } from 'url';
const D = path.dirname(fileURLToPath(import.meta.url)), S = path.join(D, 'src'), V = p => path.join(D, 'vendor', p), czytaj = p => fs.readFileSync(path.join(S, p));
const kroje = () => [['Righteous', 400, 'normal', 'righteous-400-normal'], ['Figtree', 500, 'normal', 'figtree-500-normal'], ['Figtree', 700, 'normal', 'figtree-700-normal'], ['Newsreader', 500, 'normal', 'newsreader-500-normal'], ['Newsreader', 500, 'italic', 'newsreader-500-italic']].flatMap(([r, w, s, f]) => [['latin', 'U+0020-00FF,U+2010-2044,U+2212'], ['latin-ext', 'U+0100-017F']].map(([z, u]) => `@font-face{font-family:${r};font-weight:${w};font-style:${s};font-display:swap;unicode-range:${u};src:url(data:font/woff2;base64,${czytaj(`assets/font/${f}-${z}.woff2`).toString('base64')}) format("woff2")}`)).join('\n');
// noty licencyjne jadą razem ze stroną, bo wymagają tego licencje React i React Bits
const LICENCJE = `/*! Biblioteki na tej stronie
GSAP 3.15.1, ScrollTrigger, SplitText. Copyright 2008-2026, GreenSock. All rights reserved. Subject to the terms at https://gsap.com/standard-license
Lenis (c) darkroom.engineering, MIT. three.js (c) three.js authors, MIT. meshoptimizer (c) Arseny Kapoulkine, MIT.

React 19.3.1
${fs.readFileSync(V('react/LICENSE'), 'utf8').trim()}

React Bits
${czytaj('bits/LICENSE.md').toString().trim()}
*/\n`.replace(/\*\*/g, '');
const zloz = { name: 'zloz', setup(b) { b.onEnd(r => {
  if (r.errors.length) return; const wez = k => r.outputFiles.find(f => f.path.endsWith(k))?.text ?? '';
  const js = (LICENCJE + wez('.js')).replace(/<\/(script)/gi, '<\\/$1').replace(/<!--/g, '<\\!--'), css = transformSync(wez('.css') + czytaj('styl.css').toString().replace('/*KROJE*/', kroje()), { loader: 'css', minify: true, target: 'safari16' }).code; // style komponentów najpierw, żeby styl strony miał ostatnie słowo
  const h = czytaj('index.html').toString().replace('/*STYL*/', () => css.trim()).replace('/*SKRYPT*/', () => '{' + js.trim() + '}'); fs.writeFileSync(path.join(D, 'index.html'), h); console.log(`index.html ${(Buffer.byteLength(h) / 1048576).toFixed(2)} MB (skrypt ${(js.length / 1048576).toFixed(2)}, style ${(css.length / 1024).toFixed(0)} KB)`);
}); } };
const cfg = {
  entryPoints: [path.join(S, 'main.js')], bundle: true, minify: true, format: 'iife', target: ['es2021', 'safari16'], write: false, outdir: D, jsx: 'automatic', loader: { '.webp': 'dataurl', '.fot': 'base64' }, legalComments: 'none', plugins: [zloz], logLevel: 'warning', define: { 'process.env.NODE_ENV': '"production"' },
  // GSAP i React leżą w vendor/, pobrane z ich oficjalnych repozytoriów
  alias: { gsap: V('gsap/index.js'), 'gsap/ScrollTrigger': V('gsap/ScrollTrigger.js'), 'gsap/SplitText': V('gsap/SplitText.js'), '@gsap/react': path.join(S, 'bits/mostek-gsap.js'), 'motion/react': path.join(S, 'bits/mostek-motion.jsx'), react: V('react/react.js'), 'react-dom': V('react/react-dom.js'), 'react-dom/client': V('react/client.js'), 'react/jsx-runtime': V('react/jsx-runtime.js') },
};
if (process.argv.includes('--watch')) { const c = await context(cfg); await c.watch(); } else await build(cfg);
