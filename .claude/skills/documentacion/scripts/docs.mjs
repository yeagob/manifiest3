import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {createHash} from 'node:crypto';

const project = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../../..');
const game = path.join(project, 'manifest3');
const docs = path.join(game, 'docs');
const skills = path.join(project, '.claude', 'skills');
const agents = path.join(project, '.agents', 'skills');
const guide = path.join(project, 'CLAUDE.md');
const guideCopy = path.join(project, 'AGENTS.md');
const readme = path.join(project, 'README.md');
const shots = path.join(docs, 'capturas');
const printed = path.join(docs, 'img');
const steps = path.join(docs, 'proceso', 'pasos');
const archive = path.join(docs, 'proceso', 'imagenes');
const register = path.join(archive, 'registro.json');
const timeline = path.join(docs, 'proceso', 'iteraciones.md');
const INDEX = 'INDICE.md';
const STATES = ['propuesta', 'en-curso', 'hecho', 'retirado'];
const MAX_LINES = 250;
const MAX_SUMMARY = 160;
const PLACEHOLDER = 'PENDIENTE DE ESCRIBIR';
const NAV = ['<!-- navegacion:inicio -->', '<!-- navegacion:fin -->'];
const TREE = ['<!-- arbol:inicio -->', '<!-- arbol:fin -->'];
const IMAGES = ['<!-- imagenes:inicio -->', '<!-- imagenes:fin -->'];
const PICTURE = /\.(jpe?g|png|webp|gif)$/i;

const lock = path.join(os.tmpdir(), 'manifiest-docs-' + createHash('sha1').update(project.toLowerCase()).digest('hex').slice(0, 12));
const STALE = 30000;
const PATIENCE = 60000;
const BUSY = ['EPERM', 'EACCES', 'EBUSY', 'ENOENT'];
const sleep = ms => Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, ms);

const slash = p => p.split(path.sep).join('/');
const rel = p => slash(path.relative(docs, p)) || '.';
const read = p => fs.readFileSync(p, 'utf8').replace(/^\uFEFF/, '').replace(/\r\n/g, '\n');
const today = () => { const d = new Date(); return [d.getFullYear(), d.getMonth() + 1, d.getDate()].map(n => String(n).padStart(2, '0')).join('-'); };
const dayOf = p => { const d = fs.statSync(p).mtime; return [d.getFullYear(), d.getMonth() + 1, d.getDate()].map(n => String(n).padStart(2, '0')).join('-'); };
const list = v => (v || '').replace(/^\[|\]$/g, '').split(',').map(x => x.trim()).filter(Boolean);
const cell = t => String(t || '').replace(/\|/g, '\\|');
const hash = p => createHash('sha1').update(fs.readFileSync(p)).digest('hex');
const pictures = dir => fs.existsSync(dir) ? fs.readdirSync(dir, {recursive: true}).map(slash).filter(f => PICTURE.test(f)).sort() : [];
const registry = () => fs.existsSync(register) ? JSON.parse(read(register)) : {};
const clock = iso => { const d = new Date(iso); return String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0'); };
const slug = t => t.toLowerCase().replace(/ñ/g, 'n').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const entries = dir => fs.readdirSync(dir, {withFileTypes: true}).sort((a, b) => a.name.localeCompare(b.name, 'es'));
const hasMd = dir => entries(dir).some(e => e.isDirectory() ? hasMd(path.join(dir, e.name)) : e.name.endsWith('.md'));
const prose = text => { let fence = false; return text.split('\n').map(l => { if (/^\s*(```|~~~)/.test(l)) { fence = !fence; return ''; } return fence ? '' : l; }).join('\n'); };

function parse(file) {
  const text = read(file), m = text.match(/^---\n([\s\S]*?)\n---\n/), meta = {};
  if (m) for (const line of m[1].split('\n')) { const k = line.match(/^([a-z_]+):\s*(.*)$/); if (k) meta[k[1]] = k[2].trim(); }
  return {file, text, meta, front: !!m, body: m ? text.slice(m[0].length) : text};
}

function headings(body) {
  const seen = new Map();
  return prose(body).split('\n').flatMap(l => {
    const m = l.match(/^(#{1,6})\s+(.+?)\s*#*$/);
    if (!m) return [];
    const title = m[2].replace(/\[([^\]]*)\]\([^)]*\)/g, '$1').replace(/[*`]/g, '');
    const base = title.toLowerCase().replace(/[^\p{L}\p{N}\s_-]/gu, '').replace(/\s/g, '-');
    const n = seen.get(base) || 0; seen.set(base, n + 1);
    return [{level: m[1].length, title, slug: n ? base + '-' + n : base}];
  });
}

function scan(dir = docs, out = {files: [], folders: []}) {
  out.folders.push(dir);
  for (const e of entries(dir)) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) { if (hasMd(p)) scan(p, out); }
    else if (e.name.endsWith('.md') && (dir !== docs || e.name === INDEX)) out.files.push(p);
  }
  return out;
}

const loose = () => entries(docs).filter(e => e.isFile() && /\.(md|pdf|html)$/i.test(e.name) && e.name !== INDEX).map(e => path.join(docs, e.name));
const metaOf = p => fs.existsSync(p) ? parse(p).meta : {};
const children = dir => entries(dir).filter(e => e.isDirectory() && hasMd(path.join(dir, e.name))).map(e => path.join(dir, e.name));
const documents = dir => dir === docs ? [] : entries(dir).filter(e => e.isFile() && e.name.endsWith('.md') && e.name !== INDEX).map(e => path.join(dir, e.name));
const count = dir => documents(dir).length + children(dir).reduce((n, d) => n + count(d), 0);

function crumbs(file) {
  const dirs = [], own = path.dirname(file), index = path.basename(file) === INDEX;
  for (let d = own; ; d = path.dirname(d)) { dirs.unshift(d); if (d === docs) break; }
  return dirs.filter(d => !(index && d === own)).map(d => '[' + (metaOf(path.join(d, INDEX)).titulo || path.basename(d)) + '](' + slash(path.relative(own, path.join(d, INDEX))) + ')').join(' › ');
}

function nav(doc) {
  const up = crumbs(doc.file), parts = [];
  if (up) parts.push('Estás en: ' + up);
  if (path.basename(doc.file) !== INDEX) {
    const toc = headings(doc.body).filter(h => h.level === 2 || h.level === 3);
    parts.push('**Contenido**\n\n' + toc.map(h => '  '.repeat(h.level - 2) + '- [' + h.title + '](#' + h.slug + ')').join('\n'));
  }
  return parts.join('\n\n');
}

function tree(dir) {
  const parts = [], sub = children(dir), own = documents(dir);
  if (sub.length) {
    const row = (d, depth) => {
      const m = metaOf(path.join(d, INDEX)), n = count(d);
      const line = '| ' + '&nbsp;&nbsp;↳ '.repeat(depth) + '[' + (m.titulo || path.basename(d)) + '](' + slash(path.relative(dir, path.join(d, INDEX))) + ') | ' + cell(m.resumen) + ' | ' + n + ' |';
      return [line, ...(dir === docs && depth === 0 ? children(d).flatMap(c => row(c, 1)) : [])];
    };
    parts.push('| Carpeta | Qué encontrarás | Documentos |\n|---|---|---|\n' + sub.flatMap(d => row(d, 0)).join('\n'));
  }
  if (own.length) parts.push('| Documento | Qué encontrarás | Estado |\n|---|---|---|\n' + own.map(f => { const m = metaOf(f); return '| [' + (m.titulo || path.basename(f)) + '](' + path.basename(f) + ') | ' + cell(m.resumen) + ' | ' + (m.estado || '') + ' |'; }).join('\n'));
  return parts.join('\n\n') || 'Todavía no hay documentos en esta carpeta.';
}

function block(text, [start, end], content, fallback) {
  const full = start + '\n\n' + content + '\n\n' + end, a = text.indexOf(start), b = text.indexOf(end);
  if (a >= 0 && b > a) return text.slice(0, a) + full + text.slice(b + end.length);
  return fallback(text, full);
}

function strip(step) {
  const items = Object.entries(registry()).filter(([k]) => k.startsWith(step + '/')).sort((a, b) => a[1].fecha.localeCompare(b[1].fecha) || a[0].localeCompare(b[0]));
  if (!items.length) return 'Este paso no guarda imágenes.';
  const cells = items.map(([k, v]) => { const name = path.basename(k, path.extname(k)); return '[![' + name + '](../imagenes/' + k + ')](../imagenes/' + k + ')<br>' + name + ', ' + clock(v.fecha); });
  const rows = [];
  for (let i = 0; i < cells.length; i += 3) rows.push('| ' + [0, 1, 2].map(n => cells[i + n] || '').join(' | ') + ' |');
  return items.length + (items.length === 1 ? ' imagen.' : ' imágenes, por orden.') + '\n\n| | | |\n|---|---|---|\n' + rows.join('\n');
}

function history() {
  const by = new Map();
  for (const [k, v] of Object.entries(registry())) for (const p of v.publicada || []) by.set(p, [...(by.get(p) || []), [k, v]]);
  const rows = [...by].filter(([, v]) => v.length > 1).sort((a, b) => a[0].localeCompare(b[0], 'es')).map(([p, v]) => {
    const now = path.join(docs, p), name = p.replace(/^capturas\//, '').replace(/\.[a-z]+$/, '');
    const versions = v.sort((a, b) => a[1].fecha.localeCompare(b[1].fecha)).map(([k, x]) => '[' + x.fecha.slice(0, 10) + ' ' + clock(x.fecha) + '](imagenes/' + k + ') en [su paso](pasos/' + k.split('/')[0] + '.md)');
    return '| ' + (fs.existsSync(now) ? '[' + name + '](../' + p + ')' : name + ' (ya no está)') + ' | ' + v.length + ' | ' + versions.join('<br>') + ' |';
  });
  return rows.length ? '| Imagen actual | Versiones | De la primera a la última |\n|---|---|---|\n' + rows.join('\n') : 'Ninguna imagen tiene todavía más de una versión.';
}

function render(file) {
  const doc = parse(file);
  let body = block(doc.body, NAV, nav(doc), (t, full) => /^#\s.+$/m.test(t) ? t.replace(/^#\s.+$/m, h => h + '\n\n' + full) : full + '\n\n' + t);
  if (path.basename(file) === INDEX) body = block(body, TREE, tree(path.dirname(file)), (t, full) => t.trimEnd() + '\n\n' + full + '\n');
  const drawn = file === timeline ? history() : path.dirname(file) === steps && path.basename(file) !== INDEX ? strip(path.basename(file, '.md')) : '';
  if (drawn) body = block(body, IMAGES, drawn, (t, full) => t.trimEnd() + '\n\n' + full + '\n');
  return doc.text.slice(0, doc.text.length - doc.body.length) + body;
}

function alone(work) {
  const limit = Date.now() + PATIENCE;
  for (;;) {
    try { fs.mkdirSync(lock); break; } catch (e) {
      if (!['EEXIST', ...BUSY].includes(e.code)) throw e;
      try { if (Date.now() - fs.statSync(lock).mtimeMs > STALE) fs.rmdirSync(lock); } catch {}
      if (Date.now() > limit) throw Error('Otra sesión lleva demasiado tiempo rehaciendo los índices. Vuelve a intentarlo.');
      sleep(40 + Math.random() * 60);
    }
  }
  try { return work(); } finally { try { fs.rmdirSync(lock); } catch {} }
}

function patient(work) {
  for (let i = 0; ; i++) try { return work(); } catch (e) { if (i > 7 || !BUSY.includes(e.code)) throw e; sleep(60 * (i + 1)); }
}

function refresh(file) {
  for (;;) {
    const before = fs.readFileSync(file, 'utf8'), next = render(file);
    if (next === read(file)) return false;
    const temp = path.join(path.dirname(file), '.' + path.basename(file) + '.' + process.pid + '.tmp');
    fs.writeFileSync(temp, next);
    try {
      if (fs.readFileSync(file, 'utf8') !== before) continue;
      fs.renameSync(temp, file);
      return true;
    } finally { fs.rmSync(temp, {force: true}); }
  }
}

function scope(paths) {
  const keys = paths.map(p => {
    const key = slash(path.normalize(p)).replace(/^\.\//, '').replace(/^manifest3\//, '').replace(/^docs\//, '').replace(/^\.(claude|agents)\//, '').replace(/\/$/, '');
    if (![docs, game, path.join(project, '.claude'), project].some(base => fs.existsSync(path.join(base, key)))) throw Error('No existe: ' + p);
    return key;
  });
  return key => !keys.length || keys.some(k => key === k || key.startsWith(k + '/'));
}

function mirrors() {
  const out = [];
  if (fs.existsSync(guide)) out.push({key: 'AGENTS.md', file: guideCopy, text: read(guide)});
  if (fs.existsSync(skills)) for (const e of entries(skills)) {
    const source = path.join(skills, e.name, 'SKILL.md');
    if (!e.isDirectory() || !fs.existsSync(source)) continue;
    const front = read(source).match(/^---\n[\s\S]*?\n---\n/)?.[0] || '';
    out.push({key: 'skills/' + e.name, file: path.join(agents, e.name, 'SKILL.md'), text: front + '\nLas instrucciones de esta skill están en `.claude/skills/' + e.name + '/SKILL.md`, desde la raíz del proyecto. Lee ese archivo entero y síguelo. Este lo escribe `indices` y no se edita a mano.\n'});
  }
  return out;
}

const stale = m => !fs.existsSync(m.file) || read(m.file) !== m.text;

function indices(...paths) {
  const mine = scope(paths);
  let n = 0;
  for (const file of scan().files) {
    if (path.basename(file) !== INDEX && !mine(rel(file))) continue;
    if (patient(() => refresh(file))) { n++; console.log('actualizado  ' + rel(file)); }
  }
  for (const m of mirrors()) if (stale(m)) {
    fs.mkdirSync(path.dirname(m.file), {recursive: true});
    fs.writeFileSync(m.file, m.text);
    n++; console.log('actualizado  ' + slash(path.relative(project, m.file)));
  }
  console.log(n ? n + ' archivos puestos al día.' : 'Los índices ya estaban al día.');
}

function check(...paths) {
  const mine = scope(paths), errors = [], notes = [], {files, folders} = scan(), code = new Set(), named = new Set(), linked = new Set();
  const add = (key, text) => errors.push({key, text});
  const fail = (f, t) => add(f === docs ? INDEX : f === readme ? 'README.md' : rel(f), t);
  const links = (file, body) => {
    for (const m of prose(body).replace(/`[^`]*`/g, '').matchAll(/\]\(<?([^)>]+)>?\)/g)) {
      const target = m[1].trim();
      if (/^[a-z][a-z0-9+.-]*:/i.test(target)) continue;
      let [to, anchor] = target.split('#');
      try { to = decodeURI(to); } catch { fail(file, 'enlace mal escrito: ' + target); continue; }
      const p = to ? path.resolve(path.dirname(file), to) : file;
      if (!fs.existsSync(p)) { fail(file, 'enlace roto: ' + target); continue; }
      linked.add(p);
      if (anchor && p.endsWith('.md') && !headings(parse(p).body).some(h => h.slug === decodeURIComponent(anchor))) fail(file, 'la sección no existe: ' + target);
    }
  };
  for (const d of folders) {
    if (!fs.existsSync(path.join(d, INDEX))) fail(d, 'falta ' + INDEX + '. Créalo con «carpeta».');
    if (d !== docs && !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(path.basename(d))) fail(d, 'el nombre de la carpeta va en minúsculas, sin tildes y con guiones.');
  }
  for (const file of files) {
    const doc = parse(file), {meta, body} = doc, index = path.basename(file) === INDEX;
    if (!doc.front) { fail(file, 'falta la cabecera.'); continue; }
    for (const k of index ? ['titulo', 'resumen'] : ['titulo', 'resumen', 'estado', 'actualizado']) if (!meta[k]) fail(file, 'falta «' + k + '» en la cabecera.');
    if ((meta.resumen || '').length > MAX_SUMMARY) fail(file, 'el resumen pasa de ' + MAX_SUMMARY + ' caracteres.');
    const hs = headings(body), h1 = hs.filter(h => h.level === 1);
    if (h1.length !== 1 || h1[0].title !== meta.titulo) fail(file, 'debe tener un único título principal, igual que «titulo».');
    if (doc.text.includes(PLACEHOLDER)) fail(file, 'queda texto «' + PLACEHOLDER + '».');
    if (!index) {
      if (!/^[a-z0-9]+(-[a-z0-9]+)*\.md$/.test(path.basename(file))) fail(file, 'el nombre va en minúsculas, sin tildes y con guiones.');
      if (meta.estado && !STATES.includes(meta.estado)) fail(file, 'estado desconocido «' + meta.estado + '». Valen: ' + STATES.join(', ') + '.');
      if (meta.actualizado && !/^\d{4}-\d{2}-\d{2}$/.test(meta.actualizado)) fail(file, '«actualizado» va como AAAA-MM-DD.');
      if (meta.estado === 'retirado' && !meta.sustituido_por) fail(file, 'un documento retirado indica «sustituido_por».');
      if (meta.sustituido_por && meta.sustituido_por !== 'nada' && !fs.existsSync(path.resolve(path.dirname(file), meta.sustituido_por))) fail(file, '«sustituido_por» apunta a algo que no existe.');
      if (!hs.some(h => h.level === 2)) fail(file, 'necesita al menos una sección de segundo nivel.');
      const lines = block(doc.text, IMAGES, '', t => t).split('\n').length;
      if (lines > MAX_LINES) fail(file, lines + ' líneas. A partir de ' + MAX_LINES + ' se divide.');
      if (meta.estado !== 'retirado') {
        for (const c of list(meta.codigo)) {
          const p = path.join(game, c);
          if (!fs.existsSync(p)) { fail(file, 'declara código que no existe: ' + c); continue; }
          code.add(path.resolve(p));
          if (dayOf(p) > meta.actualizado) notes.push({key: rel(file), text: c + ' cambió después de ' + meta.actualizado + '. Revisa si sigue siendo cierto.'});
        }
        for (const s of list(meta.skills)) { named.add(s); if (!fs.existsSync(path.join(skills, s, 'SKILL.md'))) fail(file, 'declara una skill que no existe: ' + s); }
      }
    }
    links(file, body);
    if (render(file) !== doc.text) fail(file, 'índice sin actualizar. Ejecuta «indices».');
  }
  const inTree = new Set(linked);
  if (fs.existsSync(readme)) links(readme, read(readme));
  else add('README.md', 'no existe en la raíz del proyecto.');
  const copies = mirrors(), expected = new Set(copies.map(m => m.file));
  for (const m of copies) if (stale(m)) add(m.key, 'su copia para otros agentes no está al día. Ejecuta «indices».');
  if (fs.existsSync(agents)) for (const f of fs.readdirSync(agents, {recursive: true})) {
    const p = path.join(agents, f);
    if (fs.statSync(p).isFile() && !expected.has(p)) add('skills/' + slash(f).split('/')[0], 'sobra .agents/skills/' + slash(f) + '. Ahí solo va lo que escribe «indices».');
  }
  const src = path.join(game, 'src');
  if (fs.existsSync(src)) for (const f of fs.readdirSync(src, {recursive: true})) if (/\.(m?js|css|glsl|json)$/.test(f) && !code.has(path.resolve(src, f)) && !code.has(path.dirname(path.resolve(src, f)))) add('src/' + slash(f), 'ningún documento lo declara en «codigo».');
  if (fs.existsSync(skills)) for (const e of entries(skills)) if (e.isDirectory() && fs.existsSync(path.join(skills, e.name, 'SKILL.md')) && !named.has(e.name)) add('skills/' + e.name, 'ningún documento la declara en «skills».');
  if (fs.existsSync(shots)) for (const f of fs.readdirSync(shots, {recursive: true})) {
    if (!PICTURE.test(f)) continue;
    if (!inTree.has(path.join(shots, f))) add('capturas/' + slash(f), 'ningún documento la enlaza.');
    if (!/^[a-z0-9-]+\/[a-z0-9-]+\.[a-z]+$/.test(slash(f))) add('capturas/' + slash(f), 'va en una sección y con el nombre en minúsculas, sin tildes y con guiones.');
  }
  const stored = registry(), kept = new Set(Object.values(stored).map(v => v.sha)), onDisk = pictures(archive);
  for (const [base, dir] of [['capturas/', shots], ['img/', printed]]) for (const f of pictures(dir)) if (!kept.has(hash(path.join(dir, f)))) add(base + f, 'esta versión no está en el archivo. Guárdala con «archivar» antes de volver a generarla.');
  for (const f of onDisk) {
    if (!stored[f]) add('proceso/imagenes/' + f, 'no está en el registro. Las imágenes entran con «archivar».');
    else if (stored[f].sha !== hash(path.join(archive, f))) add('proceso/imagenes/' + f, 'ha cambiado. Una imagen archivada no se toca.');
  }
  for (const f of Object.keys(stored)) if (!onDisk.includes(f)) add('proceso/imagenes/' + f, 'falta. Una imagen archivada no se borra.');
  for (const s of new Set(Object.keys(stored).map(f => f.split('/')[0]))) if (!fs.existsSync(path.join(steps, s + '.md'))) add('proceso/pasos/' + s + '.md', 'hay imágenes de este paso y falta su documento.');
  for (const p of loose()) if (!inTree.has(p)) fail(p, 'está suelto en docs y ningún documento lo enlaza.');
  const own = errors.filter(e => mine(e.key)), warn = notes.filter(e => mine(e.key)), others = errors.length - own.length;
  const show = (title, items) => items.length && console.log(title + '\n' + items.map(e => '- ' + e.key + ': ' + e.text).join('\n') + '\n');
  show('AVISOS', warn); show('ERRORES', own);
  if (others) console.log('Hay ' + others + ' errores fuera de lo que has indicado.');
  if (own.length) process.exitCode = 1;
  else console.log('Correcto' + (paths.length ? ' en ' + paths.join(', ') : ': ' + files.length + ' archivos en ' + folders.length + ' carpetas') + '.');
}

function inside(target) {
  const p = path.resolve(docs, target || '');
  if (!target || p === docs || !p.startsWith(docs + path.sep)) throw Error('La ruta tiene que estar dentro de manifest3/docs.');
  return p;
}

function folder(target, titulo, resumen) {
  const p = inside(target), file = path.join(p, INDEX);
  if (!titulo || !resumen) throw Error('Uso: carpeta <ruta> "<título>" "<resumen>"');
  if (fs.existsSync(file)) throw Error('Ya existe ' + rel(file));
  if (!fs.existsSync(path.join(path.dirname(p), INDEX))) throw Error('Crea antes la carpeta superior.');
  fs.mkdirSync(p, {recursive: true});
  fs.writeFileSync(file, `---\ntitulo: ${titulo}\nresumen: ${resumen}\n---\n# ${titulo}\n\n## Qué va aquí\n\n${PLACEHOLDER}\n\n## Qué no va aquí\n\n${PLACEHOLDER}\n\n## Índice\n`);
  console.log('creado  ' + rel(file)); indices();
}

function create(target, titulo, resumen) {
  const file = inside(target?.endsWith('.md') ? target : target && target + '.md');
  if (!titulo || !resumen) throw Error('Uso: nuevo <carpeta/nombre> "<título>" "<resumen>"');
  if (fs.existsSync(file)) throw Error('Ya existe ' + rel(file));
  if (path.dirname(file) === docs) throw Error('Los documentos van dentro de una categoría.');
  if (!fs.existsSync(path.join(path.dirname(file), INDEX))) throw Error('La carpeta no tiene índice. Créala con «carpeta».');
  fs.writeFileSync(file, `---\ntitulo: ${titulo}\nresumen: ${resumen}\nestado: propuesta\nactualizado: ${today()}\ncodigo: []\nskills: []\n---\n# ${titulo}\n\n## Qué es\n\n${PLACEHOLDER}\n\n## Relacionado\n\n${PLACEHOLDER}\n`);
  console.log('creado  ' + rel(file)); indices();
}

function step(titulo, resumen) {
  if (!titulo || !resumen) throw Error('Uso: paso "<título>" "<resumen>"');
  const d = new Date(), name = today() + '-' + String(d.getHours()).padStart(2, '0') + String(d.getMinutes()).padStart(2, '0') + '-' + slug(titulo), file = path.join(steps, name + '.md');
  if (fs.existsSync(file)) throw Error('Ya existe ' + rel(file));
  fs.writeFileSync(file, `---\ntitulo: ${titulo}\nresumen: ${resumen}\nestado: hecho\nactualizado: ${today()}\ncodigo: []\nskills: []\n---\n# ${titulo}\n\n## Qué se buscaba\n\n${PLACEHOLDER}\n\n## Cómo se hizo\n\n${PLACEHOLDER}\n\n## Qué cambió y por qué\n\n${PLACEHOLDER}\n\n## Imágenes\n\n${IMAGES[0]}\n\n${IMAGES[1]}\n\n## Relacionado\n\n- [Iteraciones](../iteraciones.md)\n`);
  console.log('creado  ' + rel(file) + '\nGuarda sus imágenes con: archivar ' + name + ' <imágenes o carpetas>'); indices();
}

function keep(target, ...paths) {
  const name = path.basename(target || '', '.md');
  if (!name || !paths.length) throw Error('Uso: archivar <paso> <imágenes o carpetas…>');
  if (name + '.md' === INDEX) throw Error('INDICE no es un paso. Indica el nombre del tuyo.');
  if (!fs.existsSync(path.join(steps, name + '.md'))) throw Error('No existe el paso ' + name + '. Créalo con «paso».');
  const found = paths.flatMap(p => {
    const from = [path.resolve(p), path.join(game, p), path.join(docs, p)].find(x => fs.existsSync(x));
    if (!from) throw Error('No existe: ' + p);
    return fs.statSync(from).isDirectory() ? pictures(from).map(f => [path.join(from, f), f]) : [[from, path.basename(from)]];
  });
  const stored = registry(), known = new Map(Object.entries(stored).map(([k, v]) => [v.sha, k]));
  let added = 0, repeated = 0;
  fs.mkdirSync(path.join(archive, name), {recursive: true});
  for (const [from, short] of found) {
    const sha = hash(from), shown = slash(from).match(/\/(capturas\/[^/]+\/[^/]+|img\/[^/]+)$/)?.[1];
    if (known.has(sha)) {
      const entry = stored[known.get(sha)];
      if (shown && !entry.publicada?.includes(shown)) entry.publicada = [...(entry.publicada || []), shown];
      repeated++; continue;
    }
    const ext = path.extname(from).toLowerCase(), base = slug((shown ? shown.replace(/^capturas\//, '') : short).slice(0, -ext.length));
    let file = base + ext;
    for (let n = 2; stored[name + '/' + file] || fs.existsSync(path.join(archive, name, file)) && hash(path.join(archive, name, file)) !== sha; n++) file = base + '-' + n + ext;
    const to = path.join(archive, name, file), when = fs.statSync(from).mtime;
    fs.copyFileSync(from, to); fs.utimesSync(to, when, when);
    stored[name + '/' + file] = {sha, fecha: when.toISOString(), ...(shown && {publicada: [shown]})};
    known.set(sha, name + '/' + file); added++;
  }
  const temp = register + '.' + process.pid + '.tmp';
  fs.writeFileSync(temp, JSON.stringify(Object.fromEntries(Object.entries(stored).sort((a, b) => a[0].localeCompare(b[0]))), null, 1) + '\n');
  fs.renameSync(temp, register);
  console.log(added + ' imágenes guardadas en ' + name + '. ' + repeated + ' ya estaban en el archivo.'); indices();
}

const [command, ...args] = process.argv.slice(2), commands = {indices, comprobar: check, carpeta: folder, nuevo: create, paso: step, archivar: keep};
try {
  if (!commands[command]) throw Error('Órdenes: indices, comprobar, carpeta, nuevo, paso, archivar');
  alone(() => command === 'comprobar' ? patient(() => check(...args)) : commands[command](...args));
} catch (e) { console.error(e.message); process.exitCode = 1; }
