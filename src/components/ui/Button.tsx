import Link from "next/link";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost";

const variantStyles: Record<Variant, string> = {
  primary: "bg-ink text-surface hover:bg-accent hover:-translate-y-0.5",
  secondary:
    "bg-surface text-ink border border-border hover:border-ink hover:-translate-y-0.5",
  ghost: "text-ink hover:text-accent",
};

const baseStyles =
  "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-all duration-200 disabled:cursor-not-allowed disabled:opacity-60";

type LinkButtonProps = {
  href: string;
  variant?: Variant;
  className?: string;
  children: React.ReactNode;
} & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href" | "className">;

type NativeButtonProps = {
  href?: undefined;
  variant?: Variant;
  className?: string;
  children: React.ReactNode;
} & Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className">;

function LinkButton({ href, variant = "primary", className, children, ...rest }: LinkButtonProps) {
  return (
    <Link href={href} className={cn(baseStyles, variantStyles[variant], className)} {...rest}>
      {children}
    </Link>
  );
}

function PlainButton({
  variant = "primary",
  className,
  children,
  ...rest
}: Omit<NativeButtonProps, "href">) {
  return (
    <button className={cn(baseStyles, variantStyles[variant], className)} {...rest}>
      {children}
    </button>
  );
}

function isLinkButtonProps(
  props: LinkButtonProps | NativeButtonProps
): props is LinkButtonProps {
  return typeof props.href === "string";
}

export function Button(props: LinkButtonProps | NativeButtonProps) {
  if (isLinkButtonProps(props)) {
    return <LinkButton {...props} />;
  }
  return <PlainButton {...props} />;
}