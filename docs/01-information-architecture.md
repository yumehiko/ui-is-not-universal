# 情報設計とコンテンツモデル

## 基本単位

### Pattern

再発する問題の説明です。URLとIDは言語に依存させません。

例：`enter-is-not-always-submit`

### Observation

実在製品、OSS Issue、研究、利用者報告などで観測された例です。確認日、環境、バージョン、状態を持ちます。

### Demo

イベント観察、シミュレーター、比較UI、テスト用文字列など、問題を体験または検証する部品です。

### Translation

Pattern本文の言語別表現です。原文と翻訳を上下関係にせず、共通のPattern IDに結び付けます。

## 推奨URL

```text
/ja/
/ja/patterns/
/ja/patterns/enter-is-not-always-submit/
/ja/about/
/ja/contribute/

/en/
/en/patterns/
/en/patterns/enter-is-not-always-submit/
```

実例は最初はPatternページ内に表示します。件数が増えてから独立URLを検討します。

## 分類軸

カテゴリーは一つに固定せず、複数の軸で検索できるようにします。

### 問題領域

- `input-interaction`
- `typography-rendering`
- `layout-readability`
- `directionality`
- `locale-data-forms`
- `language-culture`
- `accessibility`

### 原因層

- `internationalization`
- `localization-implementation`
- `localized-design`
- `linguistic-quality`
- `cultural-adaptation`
- `quality-assurance`

### 影響対象

- BCP 47言語タグ
- 文字体系
- 地域
- OS、ブラウザ、ゲームエンジン
- 入力方式

言語と国を同一視しないため、`ja`、`Jpan`、`JP`は必要に応じて別々に記録します。

## Patternページの構成

すべてのPatternは、共有された開発者が抱く次の四つの疑問へ答えます。

1. **Why am I here?**：このURLが共有された理由と、このページが扱う問題
2. **OK, what's wrong?**：利用者に何が起き、体験上なぜ問題なのか
3. **Why does this happen?**：問題が生じる原理または背景
4. **How can I fix it?**：望ましい体験と、改善へ進むための一般的な方針

見出しは各表示言語で自然に調整します。ページタイトルと検索用メタデータには、一般的な問いではなく個別の症状が分かる表現を使います。

次の要素はPatternに応じて追加しますが、一律の必須要件にはしません。

- 操作デモまたはBefore／After
- 影響範囲の詳細
- テスト方法と受け入れ条件
- 実在する観測例と最小再現
- 仕様・公式資料・関連Pattern
- 環境別のコード例

すべてのページに、公開状態、レビュー範囲、更新日、訂正方法を表示します。

## フロントマター案

```yaml
patternId: enter-is-not-always-submit
locale: ja
title: Enterは常に送信ではない
summary: IME変換中のEnterを送信として扱うと、入力途中の文章が送信される。
status: draft
symptomAliases:
  - エンターで送信される
  - 変換中に送られる
categories:
  - input-interaction
causes:
  - internationalization
affectedLanguages:
  - ja
affectedScripts:
  - Jpan
platforms:
  - web
reviews:
  - kind: ux
    reviewer: project-maintainer
    scope: 日本語入力時の利用者体験
    status: reviewed
updatedAt: 2026-08-24
```

言語ごとの本文に影響範囲などの構造化情報を重複させると差分が生まれるため、実装時にはPattern共通データと翻訳本文を別コレクションにする案を優先します。

## 検索・一覧で最初から必要なもの

- キーワード検索
- 問題領域による絞り込み
- 影響言語・文字体系による絞り込み
- デモあり／なし
- UX、言語、技術などの範囲別レビュー状態
- 修正済みの実例を含むか

製品名からも検索可能にしますが、製品別ランキングは作りません。

検索対象には専門用語だけでなく、利用者が入力しそうな症状表現を含めます。たとえばIMEのPatternでは、「エンターで送信される」「変換中に送られる」のような語から到達できるようにします。

## 公開状態

- `proposal`：GitHub上で提案・議論している段階。公開サイトには生成しない。
- `draft`：内容と表示を確認するための仮公開。草稿表示と `noindex` を付け、通常のPattern一覧、検索、サイトマップには含めない。
- `published`：編集責任者が共有可能と判断した状態。通常の一覧、検索、サイトマップへ含める。
- `deprecated`：現在は推奨しない、統合された、または前提が変わった状態。理由と移動先を表示する。
