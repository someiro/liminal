# liminal

このフォルダーには、アプリで使うReact UIコンポーネントをまとめています。
コンポーネントと公開型は `@/components/liminal` から読み込めます。

## セットアップ

アプリのエントリーポイントで共通スタイルを一度だけ読み込みます。

```tsx
import "@/components/liminal/globals.css";
```

使用するコンポーネントだけを読み込みます。

```tsx
import { Button, Text } from "@/components/liminal";

export default function Example() {
  return (
    <Button>
      <Text size="xl" weight="bold">Hello, liminal</Text>
    </Button>
  );
}
```

入力値などのアプリケーションデータは、コンポーネントの親で管理してください。

## コンポーネント

### Button

```tsx
<Button
  variant="filled"
  intention="primary"
  onClick={() => console.log("clicked")}
>
  保存
</Button>
```

| Props | 型 | 既定値 |
| --- | --- | --- |
| `children` | `ReactNode` | `"button"` |
| `disabled` | `boolean` | `false` |
| `size` | `"small" \| "large"` | `"large"` |
| `variant` | `"outlined" \| "filled" \| "text"` | `"outlined"` |
| `intention` | `"primary" \| "secondary" \| "shade" \| "negative"` | `"shade"` |
| `type` | `"button" \| "submit" \| "reset"` | 省略時はHTMLの既定値 |
| `onClick` | クリック時の関数 | — |

### Text

```tsx
<Text size="xl" weight="bold">見出し</Text>
```

- `size`: `"xs" | "s" | "r" | "xr" | "l" | "xl"`（既定値: `"r"`）
- `weight`: `"normal" | "bold"`（既定値: `"normal"`）
- `children`: 表示するReactNode

### TextField / TextArea

どちらも入力値を親から受け取るコンポーネントです。`value` と `onChange` を
組み合わせて使います。

```tsx
const [name, setName] = useState("");

<TextField
  label="名前"
  value={name}
  onChange={(event) => setName(event.target.value)}
/>;
```

共通propsは `id`、`label`、`ariaLabel`、`size`、`disabled`、`required`、
`error`、`helperText`、`value`、`onChange` です。

- `size`: `"medium"` または `"large"`（既定値: `"medium"`）
- `value`: 既定値は空文字列
- `helperText`: `error` が `true` のときに表示
- `TextArea` のみ `rows` を指定可能（既定値: `1`、1未満は1に補正）

見えるラベルには `label` を、ラベルを表示しない場合は `ariaLabel` を指定します。

### Checkbox

```tsx
const [accepted, setAccepted] = useState(false);

<Checkbox
  checked={accepted}
  label="利用規約に同意する"
  onChange={setAccepted}
/>;
```

`checked`（既定値: `false`）、`disabled`（既定値: `false`）、`label`、
`ariaLabel`、`onChange(checked: boolean)` を指定できます。
`label` または `ariaLabel` を設定してください。

### Radio

```tsx
const [format, setFormat] = useState("video");

<Radio
  label="形式"
  value={format}
  onChange={setFormat}
  contents={[
    { label: "動画", value: "video" },
    { label: "音声", value: "audio" },
  ]}
/>;
```

- `contents`: `{ label: string; value: string; checked?: boolean }` の配列
- その他のprops: `label`、`value`、`name`、`disabled`（既定値: `false`）、
  `ariaLabel`、`onChange(value: string)`

選択状態を管理する場合は `value` と `onChange` を使います。`value` を省略した場合は、
`contents` のうち `checked: true` の項目が初期選択になります。`label` を省略する場合は
`ariaLabel` を指定してください。

### Switch

```tsx
<Switch
  checked={enabled}
  onChange={setEnabled}
  label="メール通知を受け取る"
/>;
```

`checked`（既定値: `false`）、`onChange(checked: boolean)`、`disabled`
（既定値: `false`）、`label`、`ariaLabel` を指定できます。
`label` または `ariaLabel` を設定してください。

### Select

```tsx
<Select
  label="カテゴリー"
  value={category}
  onChange={setCategory}
  options={[
    { label: "音楽", value: "music" },
    { label: "映像", value: "video" },
  ]}
/>;
```

- `options`: 公開型 `SelectOption`（`{ label: string; value: string }`）の配列
- その他のprops: `id`、`label`、`ariaLabel`、`value`、`onChange(value: string)`、
  `disabled`（既定値: `false`）

キーボード操作と読み上げに対応するため、ネイティブの`select`を使っています。

### Badge

```tsx
<Badge label="配信中" intention="primary" />
```

- `label`: 既定値は `"label"`
- `intention`: `"primary" | "secondary" | "shade" | "negative" | "notice"`
  （既定値: `"primary"`）

### Card

```tsx
<Card
  image="/images/thumbnail.jpg"
  imageAlt="ライブ演奏のサムネイル"
  title="ライブ演奏"
  detail="説明"
  meta="2026-05-26"
/>;
```

全propsは省略できます。`image` を省略するとプレースホルダーを表示します。
`imageAlt` は `title`、`title` は `"Card Title"`、`detail` は `"Detail Text"`、
`meta` は `"yyyy-mm-dd"` が既定値です。

### Container / CardContainer

```tsx
<Container maxWidth={800} padding>
  {children}
</Container>
```

どちらも `maxWidth`（既定値: `1000`）、`fullWidth`（既定値: `false`）、
`padding`（既定値: `false`）、`children` を受け取ります。
`CardContainer` は子要素をレスポンシブなグリッドで表示します。

### Spacer

`<Spacer size={24} />` は縦方向の余白を追加します。`size` はpx単位で、既定値は`24`です。

### Header

`left`、`center`、`right` にReactNodeを指定できます。`maxWidth` の既定値は`1200`、
`fixed` の既定値は`false`です。`fixed` の場合、下に64pxのスペーサーを追加します。

### Modal

```tsx
<Modal open={isOpen}>
  <h2>ダイアログのタイトル</h2>
  {children}
</Modal>
```

`open`（既定値: `false`）で表示を制御し、`children` に内容を指定します。
ダイアログに名前を付ける場合は `ariaLabel` を指定してください。

### Menu

`<Menu>{children}</Menu>` は、画面右下のボタンから左に開くカプセル型メニューを表示します。
開閉にはCSSのspring風アニメーションを使い、OSの「視差効果を減らす」設定にも対応します。
`Escape`キーで閉じられます。

### Loading

`<Loading size={42} />` は読み込み中の表示を出します。`size` はpx単位で、
既定値は`42`です。

### Tabs

```tsx
<Tabs
  default="home"
  lazyMount
  tabs={[
    { value: "home", label: "ホーム", component: <p>ホームの内容</p> },
    { value: "about", label: "概要", component: <p>概要</p> },
  ]}
/>;
```

- 各タブは `value`、`label`（ReactNode）、`component`（ReactNodeまたは戻り値がReactNodeの関数）
- `default`: 初期選択するタブの`value`
- `lazyMount`: 既定値は`false`。`true`の場合、タブ内容は初めて選択されたときに描画

左右矢印キー、Home、Endキーでタブを移動できます。

### Upload

```tsx
import { useState } from "react";
import { Upload, type UploadValue } from "@/components/liminal";

const [thumbnail, setThumbnail] = useState<UploadValue>({
  file: null,
  preview: "",
});

<Upload value={thumbnail} onChange={setThumbnail} />;
```

`UploadValue` は `file: Blob | null` と `preview: string` を持ちます。
JPG / PNGを選択し、ドラッグ＆ドロップまたはクリックで画像を読み込めます。
完了時に1280×720のJPEG画像を返します。返されたプレビューURLは親側が所有するため、
不要になった時点で `URL.revokeObjectURL` を呼び出してください。
