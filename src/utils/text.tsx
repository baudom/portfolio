import { Fragment, ReactNode } from "react";

export const renderFormattedText = (text: string): ReactNode => {
  return text.split("\n").map((line, lineIdx, lines) => {
    const tokens = line
      .split(/(\*\*\*.*?\*\*\*|\*\*.*?\*\*|`.*?`|\^.*?\^|\*.*?\*)/g)
      .map((part, tokenIdx) => {
        const tokenKey = `${lineIdx}:${tokenIdx}:${part}`;
        if (part.length > 6 && part.startsWith("***") && part.endsWith("***")) {
          return (
            <cite
              key={tokenKey}
              className="font-bold"
            >
              {part.slice(3, -3)}
            </cite>
          );
        }
        if (part.length > 4 && part.startsWith("**") && part.endsWith("**")) {
          return <b key={tokenKey}>{part.slice(2, -2)}</b>;
        }
        if (part.length > 2 && part.startsWith("`") && part.endsWith("`")) {
          return <code key={tokenKey}>{part.slice(1, -1)}</code>;
        }
        if (part.length > 2 && part.startsWith("^") && part.endsWith("^")) {
          return (
            <sup
              key={tokenKey}
              className="text-xs"
            >
              {part.slice(1, -1)}
            </sup>
          );
        }
        if (part.length > 2 && part.startsWith("*") && part.endsWith("*")) {
          return <cite key={tokenKey}>{part.slice(1, -1)}</cite>;
        }
        return <Fragment key={tokenKey}>{part}</Fragment>;
      });

    const lineKey = `line:${lineIdx}:${line}`;
    return (
      <Fragment key={lineKey}>
        {tokens}
        {lineIdx < lines.length - 1 && <br />}
      </Fragment>
    );
  });
};
