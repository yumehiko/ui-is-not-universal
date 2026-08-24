import { describe, expect, it } from 'vitest';

import { localePath, patternPath } from './paths';

describe('localized paths', () => {
  it('builds a locale root with a trailing slash', () => {
    expect(localePath('ja')).toBe('/ja/');
  });

  it('builds a language-neutral pattern path', () => {
    expect(patternPath('en', 'enter-is-not-always-submit')).toBe(
      '/en/patterns/enter-is-not-always-submit/',
    );
  });
});
