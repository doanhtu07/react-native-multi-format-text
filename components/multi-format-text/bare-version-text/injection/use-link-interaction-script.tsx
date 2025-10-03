import { useMemo } from "react";

import {
  BareVersionTextAttributes,
  BareVersionTextClasses,
  BareVersionTextMessageType,
} from "..";

const FUNCTION_NAME = "useLinkInteractionScript" as const;

export const useLinkInteractionScript = () => {
  const script = useMemo(() => {
    return /*javascript*/ `
      ;(function ${FUNCTION_NAME}() {
        // Add touch feedback to links
        const links = document.querySelectorAll(
          ".${BareVersionTextClasses.link}"
        );

        links.forEach((link) => {
          link.addEventListener("touchstart", function () {
            this.style.opacity = "0.6";
          });

          link.addEventListener("touchend", function () {
            this.style.opacity = "1";
          });

          link.addEventListener("touchcancel", function () {
            this.style.opacity = "1";
          });

          link.addEventListener("click", function () {
            const linkId = this.getAttribute(
              "${BareVersionTextAttributes.linkId}"
            );

            window.ReactNativeWebView?.postMessage(
              JSON.stringify({
                type: "${BareVersionTextMessageType.linkClick}",
                data: {
                  linkId: linkId,
                }
              })
            );
          });
        });
      })();

      true; // Required for injectedJavaScript
    `;
  }, []);

  return script;
};
