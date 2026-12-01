export const SITE_TITLE = 'PROCJAM Zine';
export const SITE_DESCRIPTION = 'Articles, tutorials and zines from the PROCJAM community.';
export const REPO_URL = 'https://github.com/ProcJam/Zine';

export function href(path = ''): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const clean = path.replace(/^\//, '');
  return `${base}/${clean}`;
}

export function formatDate(d: Date): string {
  return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
}
