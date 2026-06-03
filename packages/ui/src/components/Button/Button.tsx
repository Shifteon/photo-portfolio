"use client";

import { Button as BaseButton } from "@base-ui-components/react/button";
import Link from "next/link";

type ButtonProps = React.ComponentProps<typeof BaseButton> & {
  href?: string;
  variant?: "primary" | "secondary" | "danger" | "outline";
  size?: "sm" | "md";
  loading?: boolean;
};

export const Button = ({
  href,
  variant = "primary",
  size = "md",
  loading = false,
  className,
  ...props
}: ButtonProps) => {
  const baseStyles =
    "w-fit cursor-pointer rounded-full font-medium transition-opacity disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 shadow-sm no-underline inline-flex";

  const variants = {
    primary: "bg-primary text-on-primary hover:opacity-90",
    secondary:
      "bg-secondary-container text-on-secondary-container hover:opacity-80",
    danger: "bg-error text-on-error hover:opacity-90",
    outline:
      "bg-transparent text-on-surface-container hover:bg-secondary hover:text-on-secondary transition-colors border border-outline",
  };

  const sizes = {
    sm: "px-4 py-1.5 text-xs",
    md: "px-6 py-2.5 text-sm",
  };

  const buttonClassName = `${baseStyles} ${variants[variant]} ${sizes[size]} ${className || ""}`;

  if (href) {
    return (
      <Link href={href} className={buttonClassName}>
        {props.children}
      </Link>
    );
  }

  return (
    <BaseButton className={buttonClassName} {...props}>
      {loading && (
        <div className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
      )}
      {props.children}
    </BaseButton>
  );
};
