import Link from "next/link";
import { ReactNode } from "react";

type ButtonProps = {
  href: string;
  children: ReactNode;
  className?: string;
};

export function AccentButton({ href, children, className = "" }: ButtonProps) {
  return (
    <Link href={href} className={`btn btn-accent ${className}`.trim()}>
      {children}
    </Link>
  );
}

export function PurpleButton({ href, children, className = "" }: ButtonProps) {
  return (
    <Link href={href} className={`btn btn-purple ${className}`.trim()}>
      {children}
    </Link>
  );
}

export function GhostButton({ href, children, className = "" }: ButtonProps) {
  return (
    <Link href={href} className={`btn btn-ghost ${className}`.trim()}>
      {children}
    </Link>
  );
}
