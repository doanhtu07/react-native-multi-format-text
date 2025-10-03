import React, { FC } from "react";
import { StyleSheet, View, ViewStyle } from "react-native";
import { WebView } from "react-native-webview";

import { useWrapHtml } from "./html/use-wrap-html";
import { BareVersionTextMessageType, BareVersionTextProps } from "./index";
import { useBigBodyScript } from "./injection/use-big-body-script";
import { useCommonStyleScript } from "./injection/use-common-style-script";
import { useContentSizeObserverScript } from "./injection/use-content-size-observer-script";

type MeasureTextProps = Pick<
  BareVersionTextProps,
  "htmlContent" | "htmlStyles" | "htmlClasses"
> & {
  onSizeChange: (size: { width: number; height: number }) => void;
};

export const MeasureText: FC<MeasureTextProps> = ({
  htmlContent,
  htmlStyles,
  htmlClasses,
  onSizeChange,
}) => {
  const html = useWrapHtml({ htmlContent });

  const bigBodyScript = useBigBodyScript();
  const commonStyleScript = useCommonStyleScript({ htmlStyles, htmlClasses });
  const contentSizeObserverScript = useContentSizeObserverScript();

  return (
    <View style={localStyles.root}>
      <WebView
        originWhitelist={["*"]}
        source={{ html }}
        //
        scrollEnabled={false}
        showsVerticalScrollIndicator={false}
        //
        injectedJavaScript={[
          bigBodyScript,
          commonStyleScript,
          contentSizeObserverScript,
          "true;",
        ]
          .filter(Boolean)
          .join("\n")}
        onMessage={(event) => {
          try {
            const { type, data } = JSON.parse(event.nativeEvent.data);

            if (type === BareVersionTextMessageType.size) {
              const { width, height } = data;
              onSizeChange({ width, height });
            }
          } catch (error) {
            console.error("MeasureText WebView onMessage error:", error);
          }
        }}
      />
    </View>
  );
};

const localStyles = StyleSheet.create({
  root: {
    height: 0,
    width: 0,
    overflow: "hidden",
  } as ViewStyle,
});
