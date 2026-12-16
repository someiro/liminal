import {
  Card as LiminalCard,
  CardContainer as LiminalCardContainer,
  Spacer,
} from "../../liminal";
import CodeExample from "./CodeExample";
import DemoSection from "./DemoSection";
import labelStyles from "./DemoLabel.module.css";

const CardContainer = () => (
  <>
    <h3>CardContainer</h3>
    <Spacer size={10} />
    <p>
      カードをグリッド状に並べるためのコンテナです。カードが横に収まらない場合は自動で折り返します。
    </p>
    <Spacer size={30} />
    <h4>使い方</h4>
    <Spacer size={10} />
    <CodeExample
      code={`<CardContainer maxWidth={1000} padding>
  <Card title="お知らせ" />
  <Card title="新着情報" />
</CardContainer>`}
    />
    <Spacer size={30} />
    <DemoSection>
      <div style={{ display: "grid", gap: 20 }}>
        <div style={{ border: "2px dashed #d4d4d478", padding: 12 }}>
          <small className={labelStyles.label}>maxWidth = 1000, padding = true</small>
          <Spacer size={15} />
          <LiminalCardContainer maxWidth={1000} padding>
            <LiminalCard
              title="お知らせ"
              detail="新着のお知らせです。"
            />
            <LiminalCard
              title="新着情報"
              detail="新しい情報を紹介します。"
            />
          </LiminalCardContainer>
        </div>
        <div
          style={{
            width: "100%",
            maxWidth: 680,
            boxSizing: "border-box",
            border: "2px dashed #d4d4d478",
            padding: 12,
          }}
        >
          <small className={labelStyles.label}>fullWidth = true, 親幅 = 680px</small>
          <Spacer size={15} />
          <LiminalCardContainer fullWidth padding>
            <LiminalCard
              title="お知らせ"
              detail="親幅が狭い場合の表示です。"
            />
            <LiminalCard
              title="新着情報"
              detail="カードは自動で縦に並びます。"
            />
          </LiminalCardContainer>
        </div>
      </div>
    </DemoSection>
    <h4>props</h4>
    <Spacer size={10} />
    <ul>
      <li>
        <small className={labelStyles.label}><code>maxWidth</code></small> :
        最大幅をピクセル単位で指定します。 (既定値は 1000)
      </li>
      <li>
        <small className={labelStyles.label}><code>fullWidth</code></small> : true にすると幅を 100% にします。
      </li>
      <li>
        <small className={labelStyles.label}><code>padding</code></small> : true にすると内側に左右の余白を付けます。
      </li>
      <li>
        <small className={labelStyles.label}><code>children</code></small> : グリッド内に並べる要素です。
      </li>
    </ul>
    <Spacer size={30} />
  </>
);

export default CardContainer;
