import { useMemo } from "react";

import { BareVersionTextMessageType, Ids } from "..";

const FUNCTION_NAME = "useContentSizeObserverScript" as const;

export const useContentSizeObserverScript = () => {
  const script = useMemo(() => {
    return /*javascript*/ `
      ;(function ${FUNCTION_NAME}() {
        const mainDiv = document.getElementById("${Ids.contentWrapper}");

        if (!mainDiv) {
          return;
        }

        new ResizeObserver((entries) => {
          const { width, height } = entries[0].contentRect;

          window.ReactNativeWebView?.postMessage(
            JSON.stringify({
              type: "${BareVersionTextMessageType.size}",
              data: {
                width: width,
                height: height
              }
            })
          );
        }).observe(mainDiv);

        window.ReactNativeWebView?.postMessage(
          JSON.stringify({
            type: "${BareVersionTextMessageType.size}",
            data: {
              width: mainDiv.clientWidth,
              height: mainDiv.clientHeight
            }
          })
        );
      })();

      true; // Required for injectedJavaScript
    `;
  }, []);

  return script;
};
