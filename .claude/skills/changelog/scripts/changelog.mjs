import fs from 'node:fs';
import path from 'node:path';
import {execFileSync} from 'node:child_process';
import {fileURLToPath, pathToFileURL} from 'node:url';

const project = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../../..');
const CHANGELOG = path.join(project, 'CHANGELOG.md');
const PENDING = path.join(project, 'changelog.d');
const PACKAGE = path.join(project, 'manifest3', 'package.json');
const ISSUES = 'https://github.com/yeagob/manifiest3/issues/';
const GENERATED = ['manifest3/Jugar.html'];
const GUIDE = 'LEEME.md';
const NAME = /^(?:(\d+)(?:-[a-z0-9]+)*|sin-issue(?:-[a-z0-9]+)+)\.md$/;

const read = p => fs.readFileSync(p, 'utf8').replace(/^\uFEFF/, '').replace(/\r\n/g, '\n');
const today = () => { const d = new Date(); return [d.getFullYear(), d.getMonth() + 1, d.getDate()].map(n => String(n).padStart(2, '0')).join('-'); };
const issueOf = name => Number(name.match(NAME)?.[1] || 0);
const label = version => version.replace('-', ' ');
const isDev = version => /-dev$/.test(version);
const current = () => JSON.parse(read(PACKAGE)).version;
const pending = () => fs.readdirSync(PENDING).filter(n => n !== GUIDE).map(name => ({name, text: read(path.join(PENDING, name))}));
const sectionOf = (changelog, version) => changelog.split('\n').findIndex(l => l.startsWith('## ' + label(version) + ' · '));

export function validate({name, text}) {
  if (!NAME.test(name)) return [name + ': el nombre es <issue>.md, <issue>-<detalle>.md o sin-issue-<nombre>.md.'];
  const out = [], issue = issueOf(name), lines = text.trim().split('\n');
  const start = issue ? '### #' + issue + ' — ' : '### ';
  if (!lines[0].startsWith(start) || !lines[0].slice(start.length).trim()) out.push(name + ': empieza por «' + start + '<título>».');
  if (!issue && /^### #\d/.test(lines[0])) out.push(name + ': si tiene issue, el archivo lleva su número.');
  if (lines.slice(1).some(l => /^#{1,3}\s/.test(l))) out.push(name + ': solo lleva un título, el de la primera línea.');
  if (!lines.some(l => /^- \S/.test(l))) out.push(name + ': falta al menos una viñeta con el cambio.');
  return out;
}

export function release({changelog, fragments, version, date}) {
  const lines = changelog.trimEnd().split('\n'), at = sectionOf(changelog, version);
  if (!fragments.length) {
    if (at >= 0) return changelog;
    throw Error('No hay cambios apuntados en changelog.d para la ' + label(version) + '.');
  }
  const body = [...fragments]
    .sort((a, b) => issueOf(b.name) - issueOf(a.name) || a.name.localeCompare(b.name))
    .map(f => f.text.trim().replace(/^### #(\d+)/, (_, n) => '### [#' + n + '](' + ISSUES + n + ')'))
    .join('\n\n').split('\n');
  const next = from => { const i = lines.findIndex((l, n) => n >= from && l.startsWith('## ')); return i < 0 ? lines.length : i; };
  if (at >= 0) {
    const end = next(at + 1);
    lines.splice(end, 0, ...(end === lines.length ? ['', ...body] : [...body, '']));
  } else {
    const first = next(0);
    const section = ['## ' + label(version) + ' · ' + date, '', ...body];
    lines.splice(first, 0, ...(first === lines.length ? ['', ...section] : [...section, '']));
  }
  return lines.join('\n') + '\n';
}

export function inspect({changelog, fragments, version}) {
  const out = fragments.flatMap(validate);
  if (isDev(version)) return out;
  if (sectionOf(changelog, version) < 0) out.push('CHANGELOG.md: falta la sección de la ' + label(version) + '. Ejecuta «version».');
  if (fragments.length) out.push('changelog.d: quedan cambios sin pasar a la ' + label(version) + '. Ejecuta «version».');
  return out;
}

export function missing(changes) {
  const work = changes.filter(c => !GENERATED.includes(c.file));
  const noted = work.some(c => c.state !== 'D' && c.file.startsWith('changelog.d/') && c.file !== 'changelog.d/' + GUIDE);
  return work.length > 0 && !noted;
}

export const state = () => ({changelog: read(CHANGELOG), fragments: pending(), version: current()});

function stop(problems) {
  if (problems.length) throw Error(problems.map(p => '- ' + p).join('\n'));
}

function check() {
  const now = state();
  stop(inspect(now));
  console.log('Correcto: ' + now.fragments.length + ' cambios apuntados en changelog.d.');
}

function branch(base = 'origin/develop') {
  check();
  const diff = execFileSync('git', ['diff', '--name-status', '--no-renames', base + '...HEAD'], {cwd: project, encoding: 'utf8'});
  const changes = diff.split('\n').filter(Boolean).map(l => ({state: l[0], file: l.slice(l.indexOf('\t') + 1)}));
  if (missing(changes)) throw Error('- Esta rama cambia el proyecto y no apunta nada en changelog.d.');
  console.log('Correcto: la rama apunta su cambio.');
}

function version() {
  const now = state();
  if (isDev(now.version)) return console.log('La ' + label(now.version) + ' está en desarrollo: el changelog no cambia.');
  stop(now.fragments.flatMap(validate));
  fs.writeFileSync(CHANGELOG, release({...now, date: today()}));
  for (const f of now.fragments) fs.unlinkSync(path.join(PENDING, f.name));
  console.log('CHANGELOG.md: ' + now.fragments.length + ' cambios en la ' + label(now.version) + '.');
}

if (process.argv[1] && import.meta.url === pathToFileURL(fs.realpathSync(process.argv[1])).href) {
  const [command, ...args] = process.argv.slice(2), commands = {comprobar: check, rama: branch, version};
  try {
    if (!commands[command]) throw Error('Órdenes: comprobar, rama [base], version');
    commands[command](...args);
  } catch (e) { console.error(e.message); process.exitCode = 1; }
}
