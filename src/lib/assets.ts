// The same resource prefix works at / and at /repository/ on GitHub Pages.
export function assetUrl(path: string) {
  return `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`;
}
const resumeFiles = import.meta.glob('/public/assets/resume/*.pdf', { eager: true, query: '?url', import: 'default' });
export function resumeExists(path: string) {
  return Boolean(path && Object.hasOwn(resumeFiles, `/public/${path}`));
}
