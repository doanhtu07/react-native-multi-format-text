import {useMemo} from "react"

const FUNCTION_NAME = "useMetaScript" as const
const META_ELEMENT_ID = "use-meta-script" as const

export const useMetaScript = () => {
  const script = useMemo(() => {
    return /*javascript*/ `
      ;(function ${FUNCTION_NAME}() {
        // Create or get existing meta element
        let metaElement = document.getElementById("${META_ELEMENT_ID}");
        if (!metaElement) {
          metaElement = document.createElement("meta");
          metaElement.id = "${META_ELEMENT_ID}";
          metaElement.name = "viewport";
          metaElement.content = "width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no";
          document.head.appendChild(metaElement);
        }
      })();

      true; // Required for injectedJavaScript
    `
  }, [])

  return script
}
