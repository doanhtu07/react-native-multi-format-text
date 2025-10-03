import { useMemo } from "react";

import { BareVersionTextProps, Ids } from "..";

type UseWrapHtmlProps = Pick<BareVersionTextProps, "htmlContent">;

export const useWrapHtml = ({ htmlContent }: UseWrapHtmlProps) => {
  const html = useMemo(() => {
    return `
      <div id="${Ids.contentWrapper}">
        ${htmlContent}
      </div>
    `;
  }, [htmlContent]);

  return html;
};
