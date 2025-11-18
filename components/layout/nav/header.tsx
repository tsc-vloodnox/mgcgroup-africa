"use client";

import React, { ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLayout } from "../layout-context";
import { Menu, X } from "lucide-react";
import Image from "next/image";

export const Header = () => {
  const { globalSettings } = useLayout();
  const header = globalSettings?.header;

  const navItems = [
    { label: "Accueil", href: "/" },
    { label: "Agriculture", href: "/agriculture" },
    { label: "NAbHÖRAN VTC", href: "/vtc" },
    { label: "Notre Équipe", href: "/equipe" },
    { label: "Contact", href: "/contact" },
  ];

  const [menuState, setMenuState] = React.useState(false);
  const pathname = usePathname();

  const isActive = (href?: string) => {
    if (!href) return false;
    // treat root specially
    if (href === "/") return pathname === "/";
    return pathname?.startsWith(href);
  };

  if (!header) return null;

  return (
    <header>
      <nav
        data-state={menuState ? "active" : ""}
        className="bg-background/50 fixed z-20 w-full border-b backdrop-blur-3xl"
      >
        <div className="mx-auto max-w-6xl px-6 transition-all duration-300">
          <div className="relative flex flex-wrap items-center justify-between gap-6 py-3 lg:gap-0 lg:py-4">
            <div className="flex w-full items-center justify-between gap-12">
              <Link
                href="/"
                aria-label="home"
                className="flex items-center space-x-2"
              >
                {header.icon?.logo && (
                  <Image
                    src={header.icon.logo}
                    alt={header.icon.name || "Logo"}
                    width={Number(header.icon.width) || 120}
                    height={Number(header.icon.height) || 35}
                  />
                )}
                {header.name && <span>{header.name}</span>}
              </Link>

              <button
                onClick={() => setMenuState(!menuState)}
                aria-label={menuState ? "Close Menu" : "Open Menu"}
                className="relative z-20 -m-2.5 -mr-4 block cursor-pointer p-2.5 lg:hidden"
              >
                <Menu
                  className={`m-auto size-6 duration-200 ${
                    menuState ? "rotate-180 scale-0 opacity-0" : ""
                  }`}
                />
                <X
                  className={`absolute inset-0 m-auto size-6 duration-200 ${
                    menuState
                      ? "rotate-0 scale-100 opacity-100"
                      : "-rotate-180 scale-0 opacity-0"
                  }`}
                />
              </button>

              <div className="hidden lg:block">
                <ul className="flex gap-8 text-sm">
                  {navItems.map((item, index) => {
                    const active = isActive(item.href);
                    return (
                      <li key={index} className="relative">
                        <Link
                          href={item?.href || "/"}
                          className={`block duration-150 transition-colors px-1 py-0.5 ${
                            active
                              ? "text-accent-foreground font-semibold underline decoration-accent-foreground underline-offset-4"
                              : "text-muted-foreground hover:text-accent-foreground hover:underline hover:underline-offset-4"
                          }`}
                          aria-current={active ? "page" : undefined}
                        >
                          <span>{item?.label}</span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>

            <div
              className={`bg-background mb-6 w-full flex-wrap items-center justify-end space-y-8 rounded-3xl border p-6 shadow-2xl shadow-zinc-300/20 md:flex-nowrap lg:m-0 lg:flex lg:w-fit lg:gap-6 lg:space-y-0 lg:border-transparent lg:bg-transparent lg:p-0 lg:shadow-none dark:shadow-none dark:lg:bg-transparent ${
                menuState ? "flex" : "hidden lg:flex"
              }`}
            >
              <div className="lg:hidden">
                <ul className="space-y-6 text-base">
                  {navItems.map((item, index) => {
                    const active = isActive(item.href);
                    return (
                      <li key={index} className="relative">
                        <Link
                          href={item?.href || "/"}
                          className={`block duration-150 transition-colors px-1 py-1 ${
                            active
                              ? "text-accent-foreground font-semibold"
                              : "text-muted-foreground hover:text-accent-foreground"
                          }`}
                          aria-current={active ? "page" : undefined}
                        >
                          <span>{item?.label}</span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
};