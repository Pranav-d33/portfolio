import { Fragment } from "react";

interface SectionHeadingProps {
  /** Kept for screen readers and the outline; not shown. */
  label: string;
  /** The line people read. Wrap the phrase to stress in *asterisks*, as in the hero. */
  intro?: string;
  className?: string;
  id?: string;
}

function withEmphasis(text: string) {
  return text.split(/(\*[^*]+\*)/).map((part, i) =>
    part.startsWith("*") && part.endsWith("*") ? (
      <em key={i}>{part.slice(1, -1)}</em>
    ) : (
      <Fragment key={i}>{part}</Fragment>
    )
  );
}

export function SectionHeading({ label, intro, className = "", id }: SectionHeadingProps) {
  return (
    <div id={id} className={`section-header ${className}`}>
      <h2 className="section-title">
        <span className="sr-only">{label}: </span>
        {withEmphasis(intro ?? label)}
      </h2>
    </div>
  );
}
