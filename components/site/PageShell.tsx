"use client";

import { forwardRef, ReactNode } from "react";

type PageShellProps = {
  children: ReactNode;
  className?: string;
};

const PageShell = forwardRef<HTMLDivElement, PageShellProps>(function PageShell(
  { children, className = "" },
  ref
) {
  return (
    <div ref={ref} className={`page ${className}`.trim()}>
      {children}
    </div>
  );
});

export default PageShell;
