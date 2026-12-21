import { memo } from "react";
import katex from "katex";
export const Formula = memo(function Formula({ value }: { value: string }) {
  return (
    <div
      className="formula"
      dangerouslySetInnerHTML={{
        __html: katex.renderToString(value, {
          displayMode: true,
          throwOnError: true,
        }),
      }}
    />
  );
});
