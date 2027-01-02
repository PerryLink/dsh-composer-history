# dsh-composer-history

> ターミナルのように ↑ キーで入力履歴を呼び出せます——書きかけの下書きは一文字も失いません。

[简体中文](README.md) · [English](README-en.md) · [繁體中文](README-zh-TW.md) · **日本語** · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

```sh
dsh plugin --profile web add dsh-composer-history
```

![DSH Web UI 実機スクリーンショット：Ctrl+R インクリメンタル逆検索オーバーレイ](docs/assets/dsh-composer-history-hero-real.png)

## 概要

`dsh-composer-history` は DeepSeek Harness Web GUI コンポーザー向けのブラウザ専用入力履歴プラグインです。送信フローを変更することなく、境界優先の `ArrowUp` / `ArrowDown` 履歴呼び出し、未送信下書きの退避と `Esc` 復元、ブラウザ `localStorage` 永続化、`Ctrl+R` 逆検索、スニペット／テンプレート庫、再利用インサイト、圧縮サマリー認識、バージョン付き JSON バックアップを提供します。

## クイックスタート

1. Web プロファイルにプラグインをインストールします：

```sh
dsh plugin --profile web add dsh-composer-history
```

2. DSH Web GUI をリロードまたは再起動すると、コンポーザー入力欄に自動接続されます。
3. 先頭行で `↑` を押して履歴を呼び出し、`↓` または `Esc` で編集中の下書きへ戻るか、`Ctrl+R` で逆検索オーバーレイを開きます。

## 主な機能

- **境界優先呼び出しと無損失下書き退避**：カーソルが先頭行／末尾行にある場合のみ矢印キーを捕捉し、履歴閲覧前に `{ draft, caret }` を退避、`Esc` または末尾復帰で即時復元します。
- **`Ctrl+R` 逆検索と永続ストレージ**：セッション履歴と `localStorage` 永続エントリ（`dsh.composer-history.v1`、`.snippets.v1`、`.templates.v1`、`.insights.v1`）をインクリメンタル検索できます。
- **スニペット庫と動的テンプレート**：`/save` と `/load` で定型プロンプトを管理し、`{{workspace}}`・`{{session}}`・`{{draft}}` 変数展開と再利用分析に対応します。
- **圧縮認識とバージョン付きバックアップ**：圧縮後の `[compacted] …` 要約を認識して `/compact` ヒントを表示し、`schemaVersion: 1` の JSON インポート／エクスポートを備えます。

## 動作の仕組み

![dsh-composer-history ワークフロー](docs/assets/dsh-composer-history-flow-v5-light.svg)

プラグインはブラウザクライアント内でのみ動作し、キー入力とコマンド接頭辞を監視してメモリ上の履歴と `localStorage` インデックスを検索します。選択や展開の結果はすべて `setDraft` で入力欄に反映するのみで、自動でメッセージを送信することはありません。

## コマンド・ツール・UI

| 入口 | トリガー | 説明 |
| --- | --- | --- |
| `ArrowUp` / `ArrowDown` | コンポーザー境界キー | 境界優先で履歴を閲覧し、未送信下書きを自動退避・復元 |
| `Esc` | 履歴閲覧中のキー | 履歴閲覧を終了し、元の下書きとカーソル位置を即時復元 |
| `Ctrl+R` | コンポーザーショートカット | インクリメンタル逆検索オーバーレイを開いて履歴とスニペットを絞り込み |
| `/save` | スラッシュコマンド | 現在の下書きまたは指定内容を再利用スニペットとして保存 |
| `/load` | スラッシュコマンド | 保存済みスニペットや動的テンプレートを検索して下書きへ展開 |

## 設定

よく使う 7 つの主要設定キーを示します。全 25 キーの型と既定値は [docs/configuration.md](docs/configuration.md) を参照してください。

| 設定キー | 型 | 既定値 | 説明 |
| --- | --- | --- | --- |
| `recallWithDraft` | `boolean` | `true` | 未送信の下書きがある場合でも境界矢印キーで履歴を呼び出せるようにする |
| `restoreOnEscape` | `boolean` | `true` | 履歴閲覧中に `Esc` を押したとき元の下書きを復元する |
| `edgeMode` | `'line' \| 'caret'` | `'line'` | 履歴呼び出しを発火させるカーソル境界の判定モード |
| `maxHistory` | `number` | `200` | ブラウザ内に保持する履歴エントリの最大件数 |
| `historyScope` | `'session' \| 'workspace' \| 'global'` | `'workspace'` | 履歴の永続化および呼び出しスコープ |
| `enableSearch` | `boolean` | `true` | `Ctrl+R` 逆検索オーバーレイを有効にするかどうか |
| `maxSnippets` | `number` | `100` | ローカルスニペット庫に保存できる最大件数 |

## セキュリティ境界・権限・既知の制限

- **宣言権限**：`browser:local-storage` のみを使用。外部通信、ホストファイル書き込み、子プロセス実行は一切行いません。
- **純 UI 書き込み**：すべての呼び出し・検索選択・テンプレート展開は `setDraft` のみを行い、確認なしで自動送信しません。
- **環境制限**：DSH Web GUI 専用（`dsh tui` は対象外）です。ブラウザのサイトデータを削除する前に内蔵 JSON エクスポートでバックアップしてください。

## 互換性

DSH `>=0.4.0-rc.1 <0.5.0-0`（`0.4.1-alpha.1` デフォルト PTC モード対応） · Node `^24.22.3 || >=26.13.1` · クライアント `web` · プロトコル `harness-profile` · ライセンス `Apache-2.0`

## 拡張と応用

- **テンプレート変数**：スニペット内で `{{workspace}}`・`{{session}}`・`{{draft}}` を組み合わせ、現在の下書きを定型レビュー指示に差し込めます。
- **環境移行**：`schemaVersion: 1` の JSON バックアップをエクスポートすれば、別ブラウザの DSH Web UI へ一括復元できます。

## FAQ

**Q：複数行入力の途中で `↑` を押すと誤って履歴に切り替わりますか？**  
既定の `edgeMode: 'line'` では先頭行（または末尾行）にある場合のみ履歴を呼び出すため、複数行の途中でのカーソル移動は妨げません。

**Q：履歴を呼び出すと書きかけの文章は消えますか？**  
消えません。最初の `↑` で下書きとカーソル位置を退避し、`↓` で末尾へ戻るか `Esc` を押すとそのまま復元されます。

## エコシステムと相互運用

`dsh-composer-history` は PerryLink DSH プラグイン群の一員であり、`dsh-output-styles` や `dsh-translate` などの Web プラグインとシームレスに連携します。全体一覧は [docs/family.md](docs/family.md) を参照してください。

## 開発とライセンス

```sh
pnpm install
pnpm run check
```

[Apache-2.0](LICENSE) ライセンスで公開されています。
