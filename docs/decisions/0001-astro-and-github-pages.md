# ADR-0001：AstroとGitHub Pagesを初期基盤にする

- 状態：提案
- 日付：2026-08-24

## Context

本サイトは長文のPattern記事が中心ですが、一部のページにはIME、文字方向、フォント、フォームなどの操作デモが必要です。公開リポジトリでレビューし、初期はサーバーを運用せずに公開したいという条件があります。

## Decision

Astroで静的サイトを生成し、GitHub ActionsからGitHub Pagesへデプロイします。記事はMarkdownを基本とし、デモ埋め込みが必要な記事のみMDXを使います。コンテンツメタデータはContent Collectionsのschemaで検証します。

## Consequences

### Positive

- 記事の大部分をJavaScriptなしの静的HTMLにできる。
- 操作デモだけをクライアント側で実行できる。
- GitHub上で記事とコードを同じPull Requestとしてレビューできる。
- サーバー保守なしで初期公開できる。

### Negative

- 投稿、コメント、動的検索には別の仕組みが必要。
- GitHub Pagesのrepository base pathを考慮する必要がある。
- 多言語の翻訳状態やフォールバック規則は自分たちで設計する。
- MDXを外部投稿へ無制限に許可できない。

## Alternatives

- Docusaurus：文書機能は豊富だが、独自デモとコンテンツモデルには重い。
- Next.js：将来サーバー機能が必要になれば再検討する。
- Eleventy：静的記事には適するが、型付きデータとデモ統合の自作範囲が増える。

