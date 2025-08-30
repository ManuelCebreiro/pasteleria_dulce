"use client";

import { clsx } from "clsx";
import Link from "next/link";
import React, { useEffect, useState } from "react";

export interface NavigationItem {
  label: string;
  href: string;
  active?: boolean;
}

export interface NavigationProps {
  items: NavigationItem[];
  className?: string;
  variant?: "horizontal" | "vertical";
  showMobileMenu?: boolean;
}

const Navigation: React.FC<NavigationProps> = ({
  items,
  className,
  variant = "horizontal",
  showMobileMenu = true,
}) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const navigationStyles = {
    horizontal: "flex items-center space-x-8",
    vertical: "flex flex-col space-y-4",
  };

  const linkStyles =
    "text-gray-700 hover:text-pink-600 transition-colors duration-200 font-medium";
  const activeLinkStyles = "text-pink-600 font-semibold";

  return (
    <nav className={clsx("relative", className)}>
      {/* Desktop Navigation */}
      <div
        className={clsx(
          variant === "horizontal" ? "hidden md:flex" : "flex",
          navigationStyles[variant]
        )}
      >
        {items.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={clsx(linkStyles, item.active && activeLinkStyles)}
          >
            <span className="text-body transition-colors duration-200">
              {item.label}
            </span>
          </Link>
        ))}
      </div>

      {/* Mobile Menu Button */}
      {showMobileMenu && variant === "horizontal" && (
        <div className="md:hidden">
          <button
            onClick={toggleMobileMenu}
            className="mobile-menu-button"
            aria-expanded={isMobileMenuOpen}
            aria-label="Abrir menú de navegación"
            type="button"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              {isMobileMenuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>
      )}

      {/* Mobile Menu */}
      {isClient &&
        showMobileMenu &&
        variant === "horizontal" &&
        isMobileMenuOpen && (
          <div className="absolute top-12 right-0 bg-white border border-gray-200 rounded-lg shadow-xl mt-2 py-6 px-4 md:hidden z-50 w-64">
            <div className="flex flex-col space-y-4">
              {items.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={clsx(
                    "block px-4 py-3 rounded-lg text-lg font-medium transition-colors duration-200 hover:bg-pink-50 text-center",
                    item.active
                      ? "text-pink-600 bg-pink-50 font-bold"
                      : "text-gray-700 hover:text-pink-600"
                  )}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        )}
    </nav>
  );
};

export default Navigation;
