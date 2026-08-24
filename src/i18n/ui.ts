import type { Locale } from './config';

export const ui = {
  ja: {
    siteName: 'UI Is Not Universal',
    siteDescription:
      '言語や地域によって壊れるUI・UXを、再現可能なパターンとして記録する。',
    home: 'ホーム',
    patterns: 'パターン',
    about: 'このプロジェクトについて',
    contribute: '参加する',
    availableLanguages: '利用できる言語',
    draft: '草稿',
    draftNotice: 'このページは正式公開前の草稿です。',
    updatedAt: '更新日',
    categories: '問題領域',
    reviews: 'レビュー',
    noPatterns: 'この言語で利用できるパターンはまだありません。',
  },
  en: {
    siteName: 'UI Is Not Universal',
    siteDescription:
      'Reproducible patterns for UI and UX failures that appear across languages and regions.',
    home: 'Home',
    patterns: 'Patterns',
    about: 'About',
    contribute: 'Contribute',
    availableLanguages: 'Available languages',
    draft: 'Draft',
    draftNotice: 'This page is a draft and has not been published yet.',
    updatedAt: 'Updated',
    categories: 'Categories',
    reviews: 'Reviews',
    noPatterns: 'No patterns are available in this language yet.',
  },
} as const satisfies Record<Locale, Record<string, string>>;
