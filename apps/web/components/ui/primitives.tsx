import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { ArrowRight } from "lucide-react";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
  action?: {
    href: string;
    label: string;
  };
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  action,
}: SectionHeadingProps) {
  return (
    <div className="section-heading">
      <div className="section-heading-copy">
        <p className="eyebrow">{eyebrow}</p>
        <h2 className="section-title">{title}</h2>
        {description ? <p className="section-description">{description}</p> : null}
      </div>
      {action ? (
        <Link className="text-link" href={action.href}>
          {action.label} <ArrowRight aria-hidden="true" size={15} />
        </Link>
      ) : null}
    </div>
  );
}

export function SurfaceCard({
  children,
  className = "",
  ...props
}: ComponentProps<"article"> & { children: ReactNode }) {
  return (
    <article className={`surface-card ${className}`.trim()} {...props}>
      {children}
    </article>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return <p className="eyebrow">{children}</p>;
}

type ButtonLinkProps = {
  href: string;
  variant?: "primary" | "secondary";
  children: ReactNode;
  className?: string;
};

export function ButtonLink({
  href,
  variant = "primary",
  children,
  className = "",
}: ButtonLinkProps) {
  return (
    <Link className={`button button-${variant} ${className}`.trim()} href={href}>
      {children}
    </Link>
  );
}
