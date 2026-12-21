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
