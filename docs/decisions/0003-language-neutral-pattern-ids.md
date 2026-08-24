# ADR-0003：パターンIDと翻訳を分離する

- 状態：提案
- 日付：2026-08-24

## Context

英語版を常に原文として扱うと、英語圏から見えにくい問題を扱うプロジェクトの目的と矛盾します。また、言語ごとの記事へ影響範囲や実例を重複して書くと、事実データがずれます。

## Decision

各問題に言語非依存の `patternId` を付けます。影響範囲、カテゴリー、Observation、デモ参照などの共通データと、言語別の説明本文を分離します。

URLは言語プレフィックスを持ちますが、slugには共通のPattern IDを使います。

```text
/ja/patterns/enter-is-not-always-submit/
/en/patterns/enter-is-not-always-submit/
```

## Consequences

### Positive

- どの言語からもPatternを提案できる。
- 翻訳間で実例や状態を共有できる。
- 言語間リンクと翻訳状態を生成しやすい。
- URLの対応関係が明確になる。

### Negative

- 英語slugが完全に言語中立ではない。
- 本文と共通データの編集場所が分かれる。
- 言語ごとに構成を大きく変えたい場合、共通schemaとの境界判断が必要になる。

英語slugの代わりに数値IDやUUIDを使う案もあるものの、人間がレビューしにくいため初期は説明的なASCII IDを採用します。

