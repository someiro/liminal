import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import Button from "./Button/Button";
import Card from "./Card/Card";
import Select from "./Select/Select";
import Text from "./Text/Text";
import TextField from "./TextField/TextField";

describe("liminal components", () => {
  it("renders a zero value as Text content", () => {
    const markup = renderToStaticMarkup(<Text>{0}</Text>);

    expect(markup).toContain(">0</p>");
  });

  it("passes the requested button type through", () => {
    const markup = renderToStaticMarkup(<Button type="submit">Save</Button>);

    expect(markup).toContain('type="submit"');
    expect(markup).toContain(">Save</button>");
  });

  it("renders a local sample image when Card has no image", () => {
    const markup = renderToStaticMarkup(<Card />);

    expect(markup).not.toContain("i.pravatar.cc");
    expect(markup).toContain("<img");
    expect(markup).toContain('alt="Card Title"');
  });

  it("associates the TextField label and error message", () => {
    const markup = renderToStaticMarkup(
      <TextField
        label="Name"
        value=""
        onChange={() => {}}
        error
        helperText="Name is required"
      />,
    );
    const inputId = markup.match(/<input[^>]*\sid="([^"]+)"/)?.[1];

    expect(inputId).toBeDefined();
    expect(markup).toContain(`for="${inputId}"`);
    expect(markup).toContain('aria-invalid="true"');
    expect(markup).toContain("Name is required");
  });

  it("renders Select as a labelled native control", () => {
    const markup = renderToStaticMarkup(
      <Select
        label="Format"
        value="video"
        onChange={() => {}}
        options={[
          { label: "Video", value: "video" },
          { label: "Audio", value: "audio" },
        ]}
      />,
    );
    const selectId = markup.match(/<select[^>]*\sid="([^"]+)"/)?.[1];

    expect(selectId).toBeDefined();
    expect(markup).toContain("<select");
    expect(markup).toContain(`for="${selectId}"`);
    expect(markup).toContain('value="video" selected=""');
  });
});
