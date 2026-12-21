"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ArrowRight,
  Menu,
  Moon,
  Network,
  Search,
  Sun,
  X,
} from "lucide-react";
import { useTheme } from "@/components/theme-provider";

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className="site-header">
      <div className="container site-header-inner">
        <Link
          href="/"
          aria-label="Algorithm Atlas home"
          className="brand"
          onClick={closeMenu}
        >
          <span className="brand-mark">
            <Network aria-hidden="true" size={17} />
          </span>
          <span>
            algorithm atlas<span className="brand-period">.</span>
          </span>
        </Link>

        <nav
          id="primary-navigation"
          aria-label="Primary navigation"
          className={menuOpen ? "main-nav is-open" : "main-nav"}
        >
          <Link className="nav-link" href="/courses/dsa" onClick={closeMenu}>
            Courses
          </Link>
          <Link className="nav-link" href="/search" onClick={closeMenu}>
            <Search aria-hidden="true" size={14} /> Search
          </Link>
          <Link className="nav-link" href="/#method" onClick={closeMenu}>
            Method
          </Link>
          <Link className="nav-link" href="/#curriculum" onClick={closeMenu}>
            Curriculum
          </Link>
          <Link
            href="/courses/dsa"
            className="nav-cta"
            onClick={closeMenu}
          >
            Explore DSA <ArrowRight aria-hidden="true" size={14} />
          </Link>
        </nav>

        <div className="header-actions">
          <button
            type="button"
            className="icon-button"
            onClick={toggleTheme}
            aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
            title={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
          >
            {theme === "dark" ? (
              <Sun aria-hidden="true" size={17} />
            ) : (
              <Moon aria-hidden="true" size={17} />
            )}
          </button>
          <button
            type="button"
            className="icon-button mobile-menu-button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="primary-navigation"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          >
            {menuOpen ? (
              <X aria-hidden="true" size={19} />
            ) : (
              <Menu aria-hidden="true" size={19} />
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
