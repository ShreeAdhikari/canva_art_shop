import React from 'react';

type CardProps = React.PropsWithChildren<{
  className?: string;
  title?: React.ReactNode;
  footer?: React.ReactNode;
}>;

export default function Card({ children, className = '', title, footer }: CardProps) {
  return (
    <article className={`bg-canvas border border-border-subtle rounded-md p-4 shadow-none ${className}`}>
      {title && <header className="mb-3 text-lg font-semibold text-[var(--color-text-primary)]">{title}</header>}
      <div>{children}</div>
      {footer && <footer className="mt-4 text-sm text-[var(--color-text-secondary)]">{footer}</footer>}
    </article>
  );
}
