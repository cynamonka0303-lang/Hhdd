// Składa produkcyjną wersję Reacta prosto z kodu źródłowego (github.com/facebook/react).
// Repozytorium nie zawiera gotowych plików, więc robimy to samo, co jego własna budowa: wybieramy warianty dla przeglądarki,
// wyłączamy kod deweloperski i usuwamy adnotacje typów Flow.
// Użycie: node vendor/react/zloz.mjs <katalog z klonem Reacta> <katalog prettiera (parser Flow)>
import { build } from 'esbuild'; import fs from 'fs'; import path from 'path'; import { fileURLToPath, pathToFileURL } from 'url';
const [zrodlo, prettier] = process.argv.slice(2), P = path.join(zrodlo, 'packages'), D = path.dirname(fileURLToPath(import.meta.url));
const flow = (await import(pathToFileURL(path.join(prettier, 'plugins/flow.mjs')))).default.parsers.flow;

/* usuwanie typów: wycinamy z tekstu zakresy, które parser oznaczył jako typy */
const CALE = new Set(['TypeAnnotation', 'TypeAlias', 'OpaqueType', 'InterfaceDeclaration', 'TypeParameterDeclaration', 'TypeParameterInstantiation', 'Variance', 'InferredPredicate', 'DeclaredPredicate', 'DeclareClass', 'DeclareComponent', 'DeclareEnum', 'DeclareExportAllDeclaration', 'DeclareExportDeclaration', 'DeclareFunction', 'DeclareHook', 'DeclareInterface', 'DeclareModule', 'DeclareModuleExports', 'DeclareNamespace', 'DeclareOpaqueType', 'DeclareTypeAlias', 'DeclareVariable']);
export async function bezTypow(tekst, plik) {
  const ast = await flow.parse(tekst, { filepath: plik }), ciecia = [], utnij = (a, b) => ciecia.push([a, b]);
  (function idz(n) {
    if (!n || typeof n !== 'object') return; if (Array.isArray(n)) return n.forEach(idz);
    if (n.type && n.range) {
      const [a, b] = n.range; if (CALE.has(n.type)) return utnij(a, b);
      if (n.type === 'ImportDeclaration' && (n.importKind === 'type' || n.importKind === 'typeof')) return utnij(a, b);
      if ((n.type === 'ExportNamedDeclaration' || n.type === 'ExportAllDeclaration') && n.exportKind === 'type') return utnij(a, b);
      if (n.type === 'ImportSpecifier' && (n.importKind === 'type' || n.importKind === 'typeof')) { let k = b; while (/\s/.test(tekst[k])) k++; return utnij(a, tekst[k] === ',' ? k + 1 : b); }
      if (/^(PropertyDefinition|ClassProperty)$/.test(n.type) && !n.value) return utnij(a, b);
      if (/^As(Const)?Expression$|^SatisfiesExpression$/.test(n.type)) { idz(n.expression); return utnij(n.expression.range[1], b); }
      if (n.params?.[0]?.name === 'this') { const t = n.params[0].range; let k = t[1]; while (/\s/.test(tekst[k])) k++; utnij(t[0], tekst[k] === ',' ? k + 1 : t[1]); }
      if (n.type === 'Identifier' && n.optional) { const k = tekst.indexOf('?', a + n.name.length); if (k >= 0 && k < (n.typeAnnotation?.range[0] ?? b)) utnij(k, k + 1); }
      if (/Pattern$/.test(n.type) && n.optional) { const k = tekst.lastIndexOf('?', n.typeAnnotation?.range[0] ?? b); if (k > a) utnij(k, k + 1); }
      if (/^Component|^Hook|^Enum|^Match/.test(n.type)) throw Error(`${plik}: nieznana składnia ${n.type}`);
    }
    for (const k in n) if (k !== 'loc' && k !== 'range' && k !== 'comments') idz(n[k]);
  })(ast);
  ciecia.sort((x, y) => x[0] - y[0] || y[1] - x[1]); let w = '', p = 0; for (const [a, b] of ciecia) { if (a < p) { p = Math.max(p, b); continue; } w += tekst.slice(p, a) + ' '; p = b; } return w + tekst.slice(p);
}

const ZAMIEN = { // te same podmiany co w scripts/rollup/forks.js dla przeglądarki
  'shared/ReactSharedInternals': 'react/src/ReactSharedInternalsClient', 'shared/ReactDOMSharedInternals': 'react-dom/src/ReactDOMSharedInternals', 'react-reconciler/src/ReactFiberConfig': 'react-reconciler/src/forks/ReactFiberConfig.dom',
  react: 'react/index.stable', 'react-dom': 'react-dom/index', scheduler: 'scheduler/index',
};
const PAKIETY = /^(react|react-dom|react-dom-bindings|react-reconciler|react-client|scheduler|shared)(\/|$)/;
const wtyczka = { name: 'react-z-kodu', setup(b) {
  b.onResolve({ filter: /^calosc:/ }, a => ({ path: a.path.slice(7), namespace: 'calosc' })); // eksporty nazwane i domyślny, jak w paczce z npm
  b.onLoad({ filter: /.*/, namespace: 'calosc' }, a => ({ contents: `export * from '${a.path}'; import * as X from '${a.path}'; export default X;`, resolveDir: P }));
  const znajdz = m => { const s = path.join(P, ZAMIEN[m] || m); for (const k of ['', '.js', '/index.js']) if (fs.existsSync(s + k) && fs.statSync(s + k).isFile()) return s + k; };
  b.onResolve({ filter: PAKIETY }, a => { const f = znajdz(a.path); return f ? { path: f } : { errors: [{ text: 'brak ' + a.path }] }; });
  b.onResolve({ filter: /^\.\.?\// }, a => { const m = path.relative(P, path.resolve(a.resolveDir, a.path)); if (m.startsWith('..')) return; const f = znajdz(m.replace(/\.js$/, '')); return f ? { path: f } : undefined; });
  b.onLoad({ filter: /\.js$/ }, async a => ({ contents: await bezTypow(fs.readFileSync(a.path, 'utf8'), a.path), loader: 'js' }));
} };
const wersja = fs.readFileSync(path.join(zrodlo, 'ReactVersions.js'), 'utf8').match(/ReactVersion = '([^']+)'/)[1], r = await build({
  entryPoints: { react: 'calosc:react', 'jsx-runtime': 'react/jsx-runtime', 'react-dom': 'calosc:react-dom', client: 'react-dom/client' }, bundle: true, splitting: true, format: 'esm', target: 'es2021', outdir: D, plugins: [wtyczka], metafile: true, legalComments: 'none', logOverride: { 'import-is-undefined': 'silent' }, // log i setDisableYieldValue są tylko w testach Reacta
  chunkNames: 'wspolne-[hash]',
  define: { __DEV__: 'false', __PROFILE__: 'false', __EXPERIMENTAL__: 'false', __VARIANT__: 'false', __TEST__: 'false', 'process.env.NODE_ENV': '"production"' }, minifySyntax: true,
  banner: { js: `/* React ${wersja}, github.com/facebook/react, licencja MIT (plik LICENSE obok). Złożone z kodu źródłowego skryptem zloz.mjs */` }, logLevel: 'warning',
});
fs.copyFileSync(path.join(zrodlo, 'LICENSE'), path.join(D, 'LICENSE')); for (const [f, o] of Object.entries(r.metafile.outputs)) console.log(f, (o.bytes / 1024).toFixed(0) + ' KB', Object.keys(o.inputs).length + ' plików', o.exports.slice(0, 6).join(','));
