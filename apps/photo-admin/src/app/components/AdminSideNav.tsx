"use client";

import { NavigationRail, NavigationRailItem } from "@portfolio/ui";
import { Home, Image, Library, BookText, LogOut } from "lucide-react";
import { usePathname, useRouter } from "next/navigation";
import { signOutAction } from "../actions/authActions";

export function AdminSideNav() {
  const pathname = usePathname();
  const router = useRouter();

  if (pathname === "/login") {
    return null;
  }

  return (
    <NavigationRail>
      <NavigationRailItem
        icon={<Home />}
        label="Home"
        active={pathname === "/"}
        onClick={() => router.push("/")}
      />
      <NavigationRailItem
        icon={<Image />}
        label="Photos"
        active={pathname.startsWith("/photos")}
        onClick={() => router.push("/photos")}
      />
      <NavigationRailItem
        icon={<Library />}
        label="Collections"
        active={pathname.startsWith("/collections")}
        onClick={() => router.push("/collections")}
      />
      <NavigationRailItem
        icon={<BookText />}
        label="Poems"
        active={pathname.startsWith("/poems")}
        onClick={() => router.push("/poems")}
      />
      <NavigationRailItem
        icon={<LogOut />}
        label="Sign Out"
        active={false}
        onClick={() => void signOutAction()}
      />
    </NavigationRail>
  );
}
