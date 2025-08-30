"use client";

import Navigation, { NavigationItem } from "@/components/molecules/Navigation";
import { clsx } from "clsx";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React from "react";

export interface HeaderProps {
  className?: string;
}

const Header: React.FC<HeaderProps> = ({ className }) => {
  const pathname = usePathname();

  const navigationItems: NavigationItem[] = [
    { label: "Inicio", href: "/", active: pathname === "/" },
    {
      label: "Productos",
      href: "/productos",
      active: pathname === "/productos",
    },
    {
      label: "Sobre Nosotros",
      href: "/sobre-nosotros",
      active: pathname === "/sobre-nosotros",
    },
    { label: "Contacto", href: "/contacto", active: pathname === "/contacto" },
  ];

  return (
    <header
      className={clsx(
        "bg-white shadow-sm border-b border-gray-100 sticky top-0 z-40",
        className
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2 flex-shrink-0">
            <Image
              src="/logo.png"
              alt="Pastelería Dulce Logo"
              width={40}
              height={40}
              className="h-8 w-8 sm:h-10 sm:w-10"
              priority
            />
            <h3 className="text-lg sm:text-xl font-bold text-pink-600 hidden xs:block">
              Pastelería Dulce
            </h3>
            <h3 className="text-lg font-bold text-pink-600 xs:hidden">
              P. Dulce
            </h3>
          </Link>

          {/* Navigation */}
          <Navigation
            items={navigationItems}
            variant="horizontal"
            showMobileMenu={true}
          />
        </div>
      </div>
    </header>
  );
};

export default Header;
