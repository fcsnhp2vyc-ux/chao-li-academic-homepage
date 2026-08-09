"use client";

import Link from "next/link";
import { useState } from "react";
import { navigation, profile } from "@/data/profile";

export function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link className="brand" href="/" onClick={() => setIsOpen(false)}>
          <span className="brand-mark" aria-hidden="true">
            {profile.initials}
          </span>
          <span className="brand-name">
            Chao Li <span>李超</span>
          </span>
        </Link>

        <button
          className="menu-button"
          type="button"
          aria-expanded={isOpen}
          aria-controls="primary-navigation"
          aria-label={isOpen ? "Close navigation" : "Open navigation"}
          onClick={() => setIsOpen((open) => !open)}
        >
          <span />
          <span />
        </button>

        <nav
          id="primary-navigation"
          className={`primary-nav ${isOpen ? "is-open" : ""}`}
          aria-label="Primary navigation"
        >
          {navigation.map((item) => (
            <Link key={item.href} href={item.href} onClick={() => setIsOpen(false)}>
              {item.label}
            </Link>
          ))}
          <div className="language-switch" aria-label="Language options">
            <span className="active">EN</span>
            <span aria-hidden="true">/</span>
            <span className="planned" title="Chinese version planned for a future release">
              中文
            </span>
          </div>
        </nav>
      </div>
    </header>
  );
}
