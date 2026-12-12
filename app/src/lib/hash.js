// Old page links (aboutme.html, ages1216.html, ...) redirect to index.html#about,
// #modern, #first or #other. This reads which archive group the hash names.
export const archiveKeys = ['modern', 'first', 'other'];

export function hashTab() {
  if (typeof window === 'undefined') return null;
  const key = window.location.hash.replace('#', '');
  return archiveKeys.includes(key) ? key : null;
}
