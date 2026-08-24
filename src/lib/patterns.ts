import { getCollection, type CollectionEntry } from 'astro:content';

import type { Locale } from '@/i18n/config';

export type PatternEntry = CollectionEntry<'patterns'>;
export type TranslationEntry = CollectionEntry<'translations'>;

export interface LocalizedPattern {
  pattern: PatternEntry;
  translation: TranslationEntry;
  availableTranslations: TranslationEntry[];
}

export async function getLocalizedPatterns(
  locale: Locale,
): Promise<LocalizedPattern[]> {
  const patterns = await getCollection('patterns');
  const translations = await getCollection('translations');
  const patternById = new Map(patterns.map((pattern) => [pattern.id, pattern]));

  for (const translation of translations) {
    if (!patternById.has(translation.data.patternId)) {
      throw new Error(
        `Translation ${translation.id} references missing pattern ${translation.data.patternId}`,
      );
    }
  }

  return translations
    .filter((translation) => translation.data.locale === locale)
    .map((translation) => {
      const pattern = patternById.get(translation.data.patternId);

      if (!pattern) {
        throw new Error(`Missing pattern ${translation.data.patternId}`);
      }

      return {
        pattern,
        translation,
        availableTranslations: translations.filter(
          (candidate) => candidate.data.patternId === pattern.id,
        ),
      };
    })
    .filter(({ pattern }) => pattern.data.status !== 'proposal')
    .sort((a, b) =>
      a.translation.data.title.localeCompare(b.translation.data.title, locale),
    );
}

export async function getAllLocalizedPatterns(): Promise<LocalizedPattern[]> {
  const [ja, en] = await Promise.all([
    getLocalizedPatterns('ja'),
    getLocalizedPatterns('en'),
  ]);
  return [...ja, ...en];
}
