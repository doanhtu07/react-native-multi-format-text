import { useMemo } from "react";
import { PixelRatio } from "react-native";

import { useThemeColor } from "@/hooks/use-theme-color";
import { BareVersionTextClasses, BareVersionTextProps, Ids } from "..";

const FUNCTION_NAME = "useCommonStyleScript" as const;
const STYLE_ELEMENT_ID = "use-common-style-script" as const;

type UseStyleScriptProps = Pick<
  BareVersionTextProps,
  "htmlStyles" | "htmlClasses"
>;

export const useCommonStyleScript = ({
  htmlStyles,
  htmlClasses,
}: UseStyleScriptProps) => {
  const textColor = useThemeColor({}, "text");
  const linkColor = useThemeColor({}, "link");
  const backgroundColor = useThemeColor({}, "background");

  const script = useMemo(() => {
    const fontScale = PixelRatio.getFontScale();
    const baseFontSize = 14 * fontScale;

    return /*javascript*/ `
      ;(function ${FUNCTION_NAME}() {
        // Create or get existing style element
        let styleElement = document.getElementById("${STYLE_ELEMENT_ID}");
        if (!styleElement) {
          styleElement = document.createElement("style");
          styleElement.id = "${STYLE_ELEMENT_ID}";
          document.head.appendChild(styleElement);
        }

        // Add the CSS rule
        const cssRule = \`
          * { 
            box-sizing: border-box;
          }

          body {
            display: flex;
            margin: 0;
            padding: 0;

            background-color: ${htmlStyles?.bodyBackgroundColor ?? backgroundColor};
            font-family: -apple-system, BlinkMacSystemFont, Roboto;

            -webkit-user-select: none;
            -moz-user-select: none;
            -ms-user-select: none;
            user-select: none;
            -webkit-touch-callout: none;
          }

          #${Ids.contentWrapper} {
            display: flex;
          }

          .${BareVersionTextClasses.text} {
            font-size: ${baseFontSize}px;
            margin: 0;
            color: ${htmlStyles?.textColor ?? textColor};
          }

          .${BareVersionTextClasses.link} {
            color: ${htmlStyles?.linkColor ?? linkColor};
            text-decoration: underline;
            font-weight: 600;
          }

          ${htmlClasses?.map((c) => `.${c.className} { ${c.cssStyle} }`).join("\n") ?? ""}
        \`;

        styleElement.textContent += cssRule;
      })();

      true; // Required for injectedJavaScript
    `;
  }, [
    htmlStyles?.bodyBackgroundColor,
    htmlStyles?.textColor,
    htmlStyles?.linkColor,
    backgroundColor,
    textColor,
    linkColor,
    htmlClasses,
  ]);

  return script;
};
