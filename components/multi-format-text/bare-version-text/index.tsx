import React, { FC, useEffect, useState } from "react";
import { StyleSheet, View, ViewStyle } from "react-native";
import { WebView } from "react-native-webview";

import { useWrapHtml } from "./html/use-wrap-html";
import { useCommonStyleScript } from "./injection/use-common-style-script";
import { useContentSizeObserverScript } from "./injection/use-content-size-observer-script";
import { useLinkInteractionScript } from "./injection/use-link-interaction-script";
import { useMetaScript } from "./injection/use-meta-script";
import { MeasureText } from "./measure-text";

export type BareVersionTextProps = {
  /**
   * HTML content supports following special classes/attributes:
   * - `.text`: For normal text
   * - `.link`: For links (touchable with feedback)
   * - `data-link-id`: attribute on `.link` elements to identify which link was clicked
   */
  htmlContent: string;
  onLinkPress?: (linkId: string) => void;

  /**
   * Override some default styles (e.g. body background color)
   */
  htmlStyles?: {
    bodyBackgroundColor?: string;
    textColor?: string;
    linkColor?: string;
  };

  /**
   * Inject additional custom classes + styles that can be used directly inside htmlContent
   */
  htmlClasses?: { className: string; cssStyle: string }[];

  styles?: { root?: ViewStyle };
};

export const BareVersionTextClasses = {
  text: "text",
  link: "link",
} as const;

export const BareVersionTextAttributes = {
  linkId: "data-link-id",
} as const;

export const BareVersionTextMessageType = {
  size: "size",
  linkClick: "linkClick",
} as const;

export const Ids = {
  contentWrapper: "content-wrapper",
} as const;

/**
 * # How does this component work?
 *
 * 1. It first renders a hidden `MeasureText` component to measure the true size of the HTML content
 *  - `MeasureText` uses the same content and styles, but does not care about device width
 *
 * 2. Once the true size of the content is known, it replaces `MeasureText` with the actual `WebView`
 *  - The width is set to the true content width, capped at device width (maxWidth = 100%)
 *  - The height is dynamic and adjusts to content changes thanks to `head > meta > width = "device-width"`
 *
 * # Why is this necessary?
 *
 * By default, we need to set some kind of sizes for the `WebView` to base its rendering on
 *
 * But if we want the `WebView` to be as wide as its HTML content + scale according to React layout, there is currently no built-in way to do so
 *
 * That's why we need to go through some hassle and sacrifice a bit of performance to measure the content first
 *
 * # Inspiration
 *
 * - Github: expo/packages/expo/src/dom/webview-wrapper.tsx
 */
export const BareVersionText: FC<BareVersionTextProps> = ({
  htmlContent,
  onLinkPress,
  htmlStyles,
  htmlClasses,
  styles,
}) => {
  const [trueSize, setTrueSize] = useState<
    { width: number; height: number } | undefined
  >(undefined);

  const [renderSize, setRenderSize] = useState<
    { width: number; height: number } | undefined
  >(undefined);

  const html = useWrapHtml({ htmlContent });

  const metaScript = useMetaScript();
  const commonStyleScript = useCommonStyleScript({ htmlStyles, htmlClasses });
  const linkInteractionScript = useLinkInteractionScript();
  const contentSizeObserverScript = useContentSizeObserverScript();

  // MARK: Effects

  useEffect(() => {
    setTrueSize(undefined);
    setRenderSize(undefined);
  }, [html]);

  // MARK: Renderers

  if (!trueSize) {
    return (
      <MeasureText
        htmlContent={htmlContent}
        onSizeChange={setTrueSize}
        htmlStyles={htmlStyles}
        htmlClasses={htmlClasses}
      />
    );
  }

  return (
    <View
      style={[
        localStyles.root,
        {
          width: Math.ceil(trueSize.width) + 1, // +1 to prevent weird line break behavior
          minHeight: renderSize?.height,
        },
        styles?.root,
      ]}
    >
      <WebView
        originWhitelist={["*"]}
        source={{ html }}
        //
        scrollEnabled={false}
        showsVerticalScrollIndicator={false}
        //
        injectedJavaScript={[
          metaScript,
          commonStyleScript,
          linkInteractionScript,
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
              setRenderSize({ width, height });
            } else if (type === BareVersionTextMessageType.linkClick) {
              const { linkId } = data;
              onLinkPress?.(linkId);
            }
          } catch (error) {
            console.error("MultiFormatText WebView onMessage error:", error);
          }
        }}
      />
    </View>
  );
};

const localStyles = StyleSheet.create({
  root: {
    maxWidth: "100%",
  } as ViewStyle,
});
