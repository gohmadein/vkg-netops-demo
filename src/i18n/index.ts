export const LANGS = ['zh', 'en'] as const;
export type Lang = (typeof LANGS)[number];

export const LANG_TAGS: Record<Lang, string> = { zh: 'zh-CN', en: 'en' };
export const LANG_NAMES: Record<Lang, string> = { zh: '中文', en: 'English' };

const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');

export const langPaths = () =>
  LANGS.map((lang) => ({ params: { lang: lang === 'zh' ? undefined : lang } }));

function stripBase(pathname: string): string {
  if (BASE && pathname.startsWith(BASE)) {
    const rest = pathname.slice(BASE.length);
    return rest.startsWith('/') ? rest : `/${rest}`;
  }
  return pathname;
}

export function langOf(pathname: string): Lang {
  const rel = stripBase(pathname);
  return rel === '/en' || rel.startsWith('/en/') ? 'en' : 'zh';
}

export function localize(href: string, lang: Lang): string {
  if (!href.startsWith('/')) return href;
  const prefix = lang === 'en' ? `${BASE}/en` : BASE;
  return `${prefix}${href}`;
}

export function switchTarget(lang: Lang): string {
  return lang === 'en' ? `${BASE}/en/` : `${BASE}/`;
}
