"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Menu, Moon, Network, Sun, X } from "lucide-react";

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [dark, setDark] = useState(false);

  function toggleTheme() {
    const nextDark = !dark;
    setDark(nextDark);
    document.documentElement.classList.toggle("dark", nextDark);
  }

  return (
    <header className="site-header">
      <div className="container site-header-inner">
        <Link href="/" aria-label="Algorithm Atlas home" className="brand">
          <span className="brand-mark"><Network size={17} /></span>
          algorithm atlas<span className="brand-period">.</span>
        </Link>
        <nav aria-label="Main navigation" className={menuOpen ? "main-nav is-open" : "main-nav"}>
          <Link className="muted" href="/courses/dsa" onClick={() => setMenuOpen(false)}>Courses</Link>
          <Link
            className="muted"
            href="/#method"
            onClick={() => setMenuOpen(false)}
          >
            Method
          </Link>

          <Link
            className="muted"
            href="/#curriculum"
            onClick={() => setMenuOpen(false)}
          >
            Curriculum
          </Link>          <Link href="/courses/dsa" className="nav-cta" onClick={() => setMenuOpen(false)}>Explore DSA <ArrowRight size={14} /></Link>
        </nav>
        <div className="header-actions">
          <button type="button" className="icon-button" onClick={toggleTheme} aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}>
            {dark ? <Sun size={17} /> : <Moon size={17} />}
          </button>
          <button type="button" className="icon-button mobile-menu-button" onClick={() => setMenuOpen((open) => !open)} aria-expanded={menuOpen} aria-controls="mobile-navigation" aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}>
            {menuOpen ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
      </div>
    </header>
  );
}
