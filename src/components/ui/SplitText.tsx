import { Fragment, type ReactNode } from "react";

function splitWords(text: string, render: (word: string) => ReactNode) {
  return text.split(/(\s+)/).map((part, i) =>
    part.trim() ? <Fragment key={i}>{render(part)}</Fragment> : part,
  );
}

interface SplitHeadingProps {
  text: string;
  /** Content placed after the split words, left unsplit. */
  after?: ReactNode;
  className?: string;
  id?: string;
}

/** An h2 whose words are masked so they can rise into place on scroll. */
export function SplitHeading({ text, after, ...rest }: SplitHeadingProps) {
  return (
    <h2 {...rest}>
      {splitWords(text, (word) => (
        <span className="sp">
          <i>{word}</i>
        </span>
      ))}
      {after}
    </h2>
  );
}

/** Wraps each word in `span.w` so it can be faded in individually. */
export function SplitWords({ text }: { text: string }) {
  return <>{splitWords(text, (word) => <span className="w">{word}</span>)}</>;
}

/** A page's h1, whose words rise in one after another on load. */
export function SplitTitle({ text, className }: { text: string; className?: string }) {
  return (
    <h1 className={className}>
      {text.split(" ").map((word, i) => (
        <Fragment key={i}>
          {i > 0 && " "}
          <span className="sp">
            <i style={{ animationDelay: `${0.08 + i * 0.06}s` }}>{word}</i>
          </span>
        </Fragment>
      ))}
    </h1>
  );
}
