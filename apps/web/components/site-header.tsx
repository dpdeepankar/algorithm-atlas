"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, Menu, Moon, Network, Search, Sun, X } from "lucide-react";
import { useTheme } from "@/components/theme-provider";

const courses = [
  { href: "/courses/dsa", title: "Data Structures & Algorithms", description: "Theory, practicals, and algorithmic patterns" },
  { href: "/courses/statistical-techniques", title: "Statistical Techniques", description: "Statistics, probability, inference, and sampling" },
  { href: "/courses/dbms", title: "Database Management Systems", description: "Database architecture, data models, SQL and design" },
  { href: "/courses/terraform-mastery", title: "Terraform Mastery", description: "Infrastructure as Code, architecture and Terraform engineering" },
];

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const coursesMenuRef = useRef<HTMLDetailsElement>(null);
  const searchFormRef = useRef<HTMLFormElement>(null);
  const searchButtonRef = useRef<HTMLButtonElement>(null);
  const { theme, toggleTheme } = useTheme();

  function closeMenu() { setMenuOpen(false); }
  function closeSearch() { setSearchOpen(false); searchButtonRef.current?.focus(); }

  useEffect(() => { if (searchOpen) searchInputRef.current?.focus(); }, [searchOpen]);
  useEffect(() => {
    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setSearchOpen(false);
        setMenuOpen(false);
        coursesMenuRef.current?.removeAttribute("open");
      }
    }
    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, []);
  useEffect(() => {
    function handlePointerDown(event: PointerEvent) {
      const target = event.target as Node;
      if (!searchFormRef.current?.contains(target)) setSearchOpen(false);
      if (!coursesMenuRef.current?.contains(target)) coursesMenuRef.current?.removeAttribute("open");
    }
    document.addEventListener("pointerdown", handlePointerDown);
    return () => document.removeEventListener("pointerdown", handlePointerDown);
  }, []);

  return (
    <header className="site-header">
      <div className="container site-header-inner">
        <Link href="/" aria-label="Algorithm Atlas home" className="brand" onClick={closeMenu}>
          <span className="brand-mark"><Network aria-hidden="true" size={17} /></span>
          <span>algorithm atlas<span className="brand-period">.</span></span>
        </Link>
        <nav id="primary-navigation" aria-label="Primary navigation" className={menuOpen ? "main-nav is-open" : "main-nav"}>
          <details ref={coursesMenuRef} className="courses-menu">
            <summary className="nav-link courses-trigger">Courses <ChevronDown aria-hidden="true" size={14} /></summary>
            <div className="courses-dropdown" aria-label="Available courses">
              {courses.map((course) => (
                <Link href={course.href} key={course.href} onClick={closeMenu}>
                  <strong>{course.title}</strong>
                  <span>{course.description}</span>
                </Link>
              ))}
            </div>
          </details>
          <Link className="nav-link" href="/patterns" onClick={closeMenu}>Patterns</Link>
          <Link className="nav-link" href="/labs" onClick={closeMenu}>Labs</Link>
          <Link className="nav-link" href="/#method" onClick={closeMenu}>Method</Link>
          <Link className="nav-link" href="/#curriculum" onClick={closeMenu}>Curriculum</Link>
        </nav>
        <div className="header-actions">
          <form ref={searchFormRef} className={searchOpen ? "header-search is-open" : "header-search"} action="/search" method="get" role="search">
            {searchOpen ? <><Search aria-hidden="true" size={17} /><input ref={searchInputRef} name="q" type="search" placeholder="Search courses and concepts…" aria-label="Search courses and concepts" /><button type="button" className="header-search-close" onClick={closeSearch} aria-label="Close search"><X size={16} /></button></> :
              <button ref={searchButtonRef} type="button" className="icon-button header-search-toggle" onClick={() => setSearchOpen(true)} aria-label="Open search"><Search aria-hidden="true" size={17} /></button>}
          </form>
          <button type="button" className="icon-button" onClick={toggleTheme} aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"} title={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}>{theme === "dark" ? <Sun aria-hidden="true" size={17} /> : <Moon aria-hidden="true" size={17} />}</button>
          <button type="button" className="icon-button mobile-menu-button" onClick={() => setMenuOpen((open) => !open)} aria-expanded={menuOpen} aria-controls="primary-navigation" aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}>{menuOpen ? <X aria-hidden="true" size={19} /> : <Menu aria-hidden="true" size={19} />}</button>
        </div>
      </div>
    </header>
  );
}
