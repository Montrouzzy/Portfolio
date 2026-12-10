import { readFile, access } from 'node:fs/promises';
import { resolve, sep } from 'node:path';

const root = resolve(import.meta.dirname, '..');
const data = {};
const errors = [];
const fail = message => errors.push(message);
for (const name of ['profile', 'career', 'projects', 'education', 'skills', 'certificates', 'reviews', 'contacts']) {
  data[name] = JSON.parse(await readFile(resolve(root, 'src/data', `${name}.json`), 'utf8'));
}
function text(value, label) { if (typeof value !== 'string' || !value.trim()) fail(`${label}: требуется непустая строка`); }
function optionalString(value, label) { if (typeof value !== 'string') fail(`${label}: требуется строка (или "")`); }
function url(value, label) {
  if (!value) return;
  try { const u = new URL(value); if (u.protocol !== 'https:') fail(`${label}: используйте https://`); }
  catch { fail(`${label}: некорректный URL`); }
}
async function asset(path, label, optional = false) {
  if (optional && !path) return;
  if (typeof path !== 'string' || !path.startsWith('assets/') || path.includes('\\') || path.split('/').includes('..')) { fail(`${label}: путь должен начинаться с assets/ и не содержать ..`); return; }
  const fullPath = resolve(root, 'public', path);
  if (!fullPath.startsWith(resolve(root, 'public') + sep)) { fail(`${label}: путь вне public/`); return; }
  try { await access(fullPath); } catch { fail(`${label}: файл не найден: ${path}`); }
}
for (const name of ['name', 'initials', 'specialization', 'status', 'headline', 'intro']) text(data.profile[name], `profile.${name}`);
for (const name of ['photo', 'resume']) optionalString(data.profile[name], `profile.${name}`);
for (const paragraph of data.profile.about) text(paragraph, 'profile.about');
await asset(data.profile.photo, 'profile.photo', true);
// Missing PDF intentionally hides the download button; no broken link is emitted.
if (data.profile.resume && !/^assets\/resume\/[^/]+\.pdf$/.test(data.profile.resume)) fail('profile.resume: ожидается assets/resume/имя.pdf');
for (const name of ['institution', 'program', 'status', 'description']) text(data.education[name], `education.${name}`);
text(data.career.goal, 'career.goal');
for (const item of data.career.items) for (const field of ['label', 'title', 'description']) text(item[field], `career.${field}`);
const ids = new Set();
for (const project of data.projects) {
  for (const field of ['id', 'category', 'title', 'summary', 'role', 'situation', 'task', 'actions', 'result']) text(project[field], `project.${field}`);
  if (ids.has(project.id) || !/^[a-z0-9-]+$/.test(project.id)) fail(`project.id: некорректный или повторный ID ${project.id}`);
  ids.add(project.id);
  for (const field of ['skills', 'technologies', 'plannedTechnologies']) { if (!Array.isArray(project[field])) fail(`project.${field}: требуется массив`); else project[field].forEach(item => text(item, `project.${field}`)); }
  optionalString(project.repository, 'project.repository'); url(project.repository, 'project.repository');
  for (const image of project.screenshots) { text(image.alt, 'screenshot.alt'); await asset(image.src, 'screenshot.src'); }
}
for (const group of data.skills) { text(group.id, 'skills.id'); text(group.title, 'skills.title'); group.items.forEach(item => text(item, 'skills.items')); }
for (const certificate of data.certificates) { text(certificate.title, 'certificate.title'); text(certificate.alt, 'certificate.alt'); await asset(certificate.src, 'certificate.src'); }
for (const review of data.reviews) for (const field of ['text', 'author', 'position']) text(review[field], `review.${field}`);
for (const name of ['email', 'telegram', 'github']) optionalString(data.contacts[name], `contacts.${name}`);
if (data.contacts.email && !/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(data.contacts.email)) fail('contacts.email: некорректный email');
for (const name of ['telegram', 'github']) url(data.contacts[name], `contacts.${name}`);
for (const contact of data.contacts.other) { text(contact.label, 'contacts.other.label'); text(contact.url, 'contacts.other.url'); url(contact.url, 'contacts.other.url'); }
if (errors.length) { console.error(errors.join('\n')); process.exit(1); }
console.log(`Контент проверен: ${data.projects.length} кейса, ${data.skills.length} категорий навыков. Пути к заполненным изображениям корректны.`);
