import React from "react";

export interface NavigationRailProps {
  children: React.ReactNode;
  className?: string;
  header?: React.ReactNode;
  footer?: React.ReactNode;
}

export const NavigationRail = ({
  children,
  className = "",
  header,
  footer,
}: NavigationRailProps) => {
  return (
    <nav
      className={`flex h-full w-20 flex-col items-center gap-4 bg-surface-container py-4 ${className}`}
    >
      {header && <div className="mb-4">{header}</div>}
      <div className="flex w-full flex-1 flex-col items-center gap-3">
        {children}
      </div>
      {footer && <div className="mt-auto">{footer}</div>}
    </nav>
  );
};
