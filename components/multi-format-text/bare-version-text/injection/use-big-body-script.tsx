import {useMemo} from "react"

const FUNCTION_NAME = "useBigBodyScript" as const

export const useBigBodyScript = () => {
  const script = useMemo(() => {
    return /*javascript*/ `
      ;(function ${FUNCTION_NAME}() {
        document.body.style.width = "9999px";
      })();
      
      true; // Required for injectedJavaScript
    `
  }, [])

  return script
}
