"use client";
import React, { ReactNode } from "react";
import Link from "next/link";
import Image from "next/image";
import { Icon } from "../../icon";
import { useLayout } from "../layout-context";
import { Mail, Phone } from "lucide-react";

export const Footer = () => {
  const { globalSettings } = useLayout();
  const { header, footer, contactInfo } = globalSettings!;

  const currentYear = new Date().getFullYear();

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          <div>
                          {header?.icon?.logo && (
                            <Image
                              src={header.icon.logo}
                              alt={header.icon.name || "Logo"}
                              width={Number(header.icon.width) || 120}
                              height={Number(header.icon.height) || 35}
                            />
                          )}
                          {header?.name && <span>{header.name}</span>}

            <p className="text-gray-400 leading-relaxed mb-4">
              De l'agriculture durable au transport moderne : votre partenaire
              de confiance en Guinée.
            </p>
            <div className="flex gap-4">
              {footer?.social?.map((link: any, index: any) => (
                <Link
                  key={`${link!.icon}${index}`}
                  href={link!.url!}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Icon
                    data={{ ...link!.icon, size: "small" }}
                    className="text-muted-foreground hover:text-primary block"
                  />
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Navigation</h4>
            <ul className="space-y-2">
                  {header?.nav?.map((item, index) => (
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

          <div>
            <h4 className="text-white font-semibold mb-4">Nos Services</h4>
            <ul className="space-y-2">
              <li>
                <a
                  href="#produits"
                  onClick={(e) => handleNavClick(e, "#produits")}
                  className="hover:text-primary-400 transition-colors"
                >
                  Agriculture Bio
                </a>
              </li>
              <li>
                <a
                  href="#vtc"
                  onClick={(e) => handleNavClick(e, "#vtc")}
                  className="hover:text-vtc-400 transition-colors"
                >
                  NAbHÖRAN VTC
                </a>
              </li>
              <li>
                <a
                  href="#vtc"
                  onClick={(e) => handleNavClick(e, "#vtc")}
                  className="hover:text-vtc-400 transition-colors"
                >
                  Devenir Chauffeur
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  onClick={(e) => handleNavClick(e, "#contact")}
                  className="hover:text-primary-400 transition-colors"
                >
                  Partenariats
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2">
                <Phone className="w-5 h-5 text-primary-400 flex-shrink-0 mt-1" />
                <a
                  href={`tel:${contactInfo?.phone}`}
                  className="hover:text-primary-400 transition-colors"
                >
                  {contactInfo?.phoneDisplay}
                </a>
              </li>
              <li className="flex items-start gap-2">
                <Mail className="w-5 h-5 text-primary-400 flex-shrink-0 mt-1" />
                <div>
                  <a
                    href={`mailto:${contactInfo?.email}`}
                    className="hover:text-primary-400 transition-colors block"
                  >
                    {contactInfo?.email}
                  </a>
                  <a
                    href={`mailto:${contactInfo?.emailVTC}`}
                    className="hover:text-vtc-400 transition-colors text-sm block mt-1"
                  >
                    {contactInfo?.emailVTC}
                  </a>
                </div>
              </li>
            </ul>

            <div className="mt-6">
              <p className="text-sm text-gray-400 mb-3">Télécharger NAbHÖRAN</p>
              <div className="flex flex-col gap-2">
                <a
                  href="#"
                  className="inline-flex items-center gap-2 bg-gray-800 px-3 py-2 rounded-lg hover:bg-gray-700 transition-colors text-sm"
                >
                  <svg
                    className="w-5 h-5"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M18.71 19.5C17.88 20.74 17 21.95 15.66 21.97C14.32 22 13.89 21.18 12.37 21.18C10.84 21.18 10.37 21.95 9.09997 22C7.78997 22.05 6.79997 20.68 5.95997 19.47C4.24997 17 2.93997 12.45 4.69997 9.39C5.56997 7.87 7.12997 6.91 8.81997 6.88C10.1 6.86 11.32 7.75 12.11 7.75C12.89 7.75 14.37 6.68 15.92 6.84C16.57 6.87 18.39 7.1 19.56 8.82C19.47 8.88 17.39 10.1 17.41 12.63C17.44 15.65 20.06 16.66 20.09 16.67C20.06 16.74 19.67 18.11 18.71 19.5ZM13 3.5C13.73 2.67 14.94 2.04 15.94 2C16.07 3.17 15.6 4.35 14.9 5.19C14.21 6.04 13.07 6.7 11.95 6.61C11.8 5.46 12.36 4.26 13 3.5Z" />
                  </svg>
                  <span>App Store</span>
                </a>
                <a
                  href="#"
                  className="inline-flex items-center gap-2 bg-gray-800 px-3 py-2 rounded-lg hover:bg-gray-700 transition-colors text-sm"
                >
                  <svg
                    className="w-5 h-5"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M3,20.5V3.5C3,2.91 3.34,2.39 3.84,2.15L13.69,12L3.84,21.85C3.34,21.6 3,21.09 3,20.5M16.81,15.12L6.05,21.34L14.54,12.85L16.81,15.12M20.16,10.81C20.5,11.08 20.75,11.5 20.75,12C20.75,12.5 20.53,12.9 20.18,13.18L17.89,14.5L15.39,12L17.89,9.5L20.16,10.81M6.05,2.66L16.81,8.88L14.54,11.15L6.05,2.66Z" />
                  </svg>
                  <span>Google Play</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8">
          <p className="text-center text-gray-400 text-sm">
            © {currentYear} MGC Group Africa SARL. Tous droits réservés.
          </p>
        </div>
      </div>
    </footer>
  );
};
