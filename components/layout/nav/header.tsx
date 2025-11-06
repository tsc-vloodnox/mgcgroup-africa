"use client";

import React, { ReactNode } from "react";
import Link from "next/link";
import { useLayout } from "../layout-context";
import { Menu, X } from "lucide-react";
import Image from "next/image";

export const Header = () => {
  const { globalSettings } = useLayout();
  const header = globalSettings?.header;

  const [menuState, setMenuState] = React.useState(false);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setMenuState(false);
    }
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
                  {header.nav?.map((item, index) => (
                    <li key={index} className="relative">
                      <Link
                        href={item?.href || "#"}
                        onClick={(e) => handleNavClick(e, item?.href || "#")}
                        className="text-muted-foreground hover:text-accent-foreground block duration-150"
                      >
                        <span>{item?.label}</span>
                        {item?.isNew && (
                          <span className="absolute -top-2 -right-8 bg-vtc-500 text-white text-xs px-2 py-0.5 rounded-full whitespace-nowrap">
                            New
                          </span>
                        )}
                      </Link>
                    </li>
                  ))}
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
                  {header.nav?.map((item, index) => (
                    <li key={index} className="relative">
                      <Link
                        href={item?.href || "#"}
                        onClick={(e) => handleNavClick(e, item?.href || "#")}
                        className="text-muted-foreground hover:text-accent-foreground block duration-150"
                      >
                        <span>{item?.label}</span>
                        {item?.isNew && (
                          <span className="ml-2 bg-vtc-500 text-white text-xs px-2 py-0.5 rounded-full">
                            New
                          </span>
                        )}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
};