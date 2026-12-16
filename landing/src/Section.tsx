import type { ReactNode } from 'react';

/** A section of the page, between two dashed rules, with "+" marks where the rules meet the side guides. */
export function Section({ id, className = '', children }: { id?: string; className?: string; children: ReactNode }) {
  return (
    <section id={id} className={`section ${className}`}>
      <Cross className="cross-start" />
      <Cross className="cross-end" />
      {children}
    </section>
  );
}

export function SectionHeading({ tag, title, children }: { tag: string; title: string; children?: ReactNode }) {
  return (
    <div className="section-heading">
      <p className="tag">{tag}</p>
      <h2>{title}</h2>
      {children && <p className="lede">{children}</p>}
    </div>
  );
}

export function Cross({ className = '' }: { className?: string }) {
  return (
    <svg className={`cross ${className}`} width="9" height="9" viewBox="0 0 9 9" shapeRendering="crispEdges" aria-hidden="true">
      <path fill="currentColor" d="M4 0h1v4h4v1H5v4H4V5H0V4h4z" />
    </svg>
  );
}
