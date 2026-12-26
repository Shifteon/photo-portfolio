"use client";

import { Stack, Tooltip, UnstyledButton } from "@mantine/core";
import {
  Home,
  Image as ImageIcon,
  Library,
  BookText,
  LogOut,
} from "lucide-react";
import { usePathname, useRouter } from "next/navigation";
import { signOutAction } from "../actions/authActions";

interface RailItemProps {
  icon: React.ReactNode;
  label: string;
  active: boolean;
  onClick: () => void;
  withTooltip?: boolean;
}

function NavItem({
  icon,
  label,
  active,
  onClick,
  withTooltip = false,
}: RailItemProps) {
  const button = (
    <UnstyledButton
      onClick={onClick}
      aria-label={label}
      aria-current={active ? "page" : undefined}
      className={`flex flex-1 flex-col items-center justify-center gap-1 rounded-md px-1 py-2 text-xs transition-colors md:w-20 md:flex-none ${
        active
          ? "bg-neutral-200 font-medium text-neutral-900 dark:bg-neutral-800 dark:text-neutral-100"
          : "text-neutral-500 hover:bg-neutral-100 hover:text-neutral-900 dark:text-neutral-400 dark:hover:bg-neutral-900 dark:hover:text-neutral-100"
      }`}
    >
      <span className="flex h-5 w-5 items-center justify-center">{icon}</span>
      <span>{label}</span>
    </UnstyledButton>
  );

  if (!withTooltip) {
    return button;
  }

  return (
    <Tooltip label={label} position="right" withArrow>
      {button}
    </Tooltip>
  );
}

export function AdminSideNav() {
  const pathname = usePathname();
  const router = useRouter();

  if (pathname === "/login") {
    return null;
  }

  const navItems = [
    {
      icon: <Home size={18} />,
      label: "Home",
      active: pathname === "/",
      href: "/",
    },
    {
      icon: <ImageIcon size={18} />,
      label: "Photos",
      active: pathname.startsWith("/photos"),
      href: "/photos",
    },
    {
      icon: <Library size={18} />,
      label: "Collections",
      active: pathname.startsWith("/collections"),
      href: "/collections",
    },
    {
      icon: <BookText size={18} />,
      label: "Poems",
      active: pathname.startsWith("/poems"),
      href: "/poems",
    },
  ];

  return (
    <>
      {/* Mobile top bar with separated Sign Out */}
      <div className="order-first flex shrink-0 items-center justify-between border-b border-neutral-200 px-4 py-2 md:hidden dark:border-neutral-800">
        <span className="text-sm font-medium">Admin</span>
        <UnstyledButton
          onClick={() => void signOutAction()}
          aria-label="Sign Out"
          className="flex items-center gap-1.5 rounded-md px-2 py-1 text-xs text-neutral-500 transition-colors hover:bg-neutral-100 hover:text-neutral-900 dark:text-neutral-400 dark:hover:bg-neutral-900 dark:hover:text-neutral-100"
        >
          <LogOut size={16} />
          <span>Sign Out</span>
        </UnstyledButton>
      </div>

      {/* Bottom bar on mobile, left rail on desktop */}
      <nav
        aria-label="Admin navigation"
        className="order-last flex shrink-0 items-center justify-around border-t border-neutral-200 px-2 py-1.5 md:order-first md:h-full md:w-24 md:flex-col md:justify-start md:border-t-0 md:border-r md:py-4 dark:border-neutral-800"
      >
        <div className="flex w-full items-center justify-around gap-1 md:hidden">
          {navItems.map((item) => (
            <NavItem
              key={item.href}
              icon={item.icon}
              label={item.label}
              active={item.active}
              onClick={() => router.push(item.href)}
            />
          ))}
        </div>

        <Stack
          gap="xs"
          align="center"
          className="hidden w-full flex-1 md:flex"
        >
          {navItems.map((item) => (
            <NavItem
              key={item.href}
              icon={item.icon}
              label={item.label}
              active={item.active}
              onClick={() => router.push(item.href)}
              withTooltip
            />
          ))}
        </Stack>

        <div className="hidden md:block">
          <NavItem
            icon={<LogOut size={18} />}
            label="Sign Out"
            active={false}
            onClick={() => void signOutAction()}
            withTooltip
          />
        </div>
      </nav>
    </>
  );
}
