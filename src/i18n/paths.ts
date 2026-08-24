import type { Locale } from './config';

function withBase(pathname: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const path = pathname.replace(/^\//, '');
  return `${base}/${path}`.replace(/\/{2,}/g, '/');
}

export function localePath(locale: Locale, pathname = ''): string {
  const suffix = pathname.replace(/^\/+|\/+$/g, '');
  return withBase(`${locale}/${suffix}${suffix ? '/' : ''}`);
}

export function patternPath(locale: Locale, patternId: string): string {
  return localePath(locale, `patterns/${patternId}`);
}
