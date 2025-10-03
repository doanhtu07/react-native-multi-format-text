"use dom";

import { DOMProps } from "expo/dom";

type ExpoVersionTextProps = {
  text: string;
  dom?: DOMProps;
};

export default function ExpoVersionText({
  text,
}: Readonly<ExpoVersionTextProps>) {
  return (
    <div style={{ userSelect: "none", WebkitUserSelect: "none" }}>
      <p style={{ margin: 0 }}>{text}</p>
    </div>
  );
}
