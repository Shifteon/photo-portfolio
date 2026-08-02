"use client";

import React from "react";

export interface NavigationRailItemProps {
  icon: React.ReactNode;
  label: string;
  active?: boolean;
  onClick?: () => void;
  className?: string;
}

export const NavigationRailItem = ({
  icon,
  label,
  active = false,
  onClick,
  className = "",
}: NavigationRailItemProps) => {
  return (
    <button
      onClick={onClick}
      className={`group flex min-h-[56px] w-full cursor-pointer flex-col items-center gap-1 border-none bg-transparent px-2 ${className}`}
    >
      <div
        className={`flex h-8 w-14 items-center justify-center rounded-full transition-colors duration-200 ${
          active
            ? "bg-secondary-container text-on-secondary-container"
            : "text-on-surface-variant group-hover:bg-surface-container-high"
        } `}
      >
        {icon}
      </div>
      <span
        className={`w-full truncate text-center text-xs font-medium transition-colors duration-200 ${active ? "text-on-surface" : "text-on-surface-variant"} `}
      >
        {label}
      </span>
    </button>
  );
};
