"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import Link from "next/link";

interface HeaderProps {
  activeSection: string;
}

export default function Header({ activeSection }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
    setIsOpen(false);
  };

  const navItems = [
    { id: "about", label: "About" },
    { id: "work-with-me", label: "Work With Me" },
    { id: "work-with-team", label: "Work With Team" },
    { id: "approach", label: "Our Approach" },
    { id: "conditions", label: "Conditions" },
    { id: "testimonials", label: "Testimonials" },
    { id: "contact", label: "Contact" },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">

        {/* LEFT - LOGO + NAME */}
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => scrollToSection("hero")}>
          <div className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center font-bold">
            H
          </div>
          <span className="font-serif font-bold text-lg text-foreground">
            drazeemshomoeopathy
          </span>
        </div>

        {/* CENTER - NAV BUTTONS */}
        <div className="hidden lg:flex items-center gap-8">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              className={`text-sm font-light transition-colors ${
                activeSection === item.id
                  ? "text-primary font-semibold"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* RIGHT - SOCIAL ICONS */}
        <div className="hidden lg:flex items-center gap-5">

          {/* Instagram */}
          <a href="https://www.instagram.com/drazeemshomoeopathy?igsh=MWx3NjQ3NDU4aTJ3Yg==" target="_blank" rel="noopener noreferrer">
            <svg width="20" height="20" fill="none" stroke="#335239" strokeWidth="2" viewBox="0 0 24 24">
              <rect x="2" y="2" width="20" height="20" rx="5" />
              <path d="M16 11.37A4 4 0 1 1 12.63 8" />
              <circle cx="17.5" cy="6.5" r="1" />
            </svg>
          </a>

          {/* YouTube */}
          <a href="https://youtube.com/@dr.azeemuddin6024?si=eFXhqWZ7VQ2Gl6xI" target="_blank" rel="noopener noreferrer">
            <svg width="22" height="22" fill="none" stroke="#335239" strokeWidth="2" viewBox="0 0 24 24">
              <path d="M22.54 6.42A2.78 2.78 0 0 0 20 4.5H4A2.78 2.78 0 0 0 1.46 6.42 
              29.9 29.9 0 0 0 1 12a29.9 29.9 0 0 0 .46 5.58A2.78 2.78 0 0 0 4 19.5h16
              a2.78 2.78 0 0 0 2.54-1.92A29.9 29.9 0 0 0 23 12a29.9 29.9 0 0 0-.46-5.58z" />
              <polygon points="9.75 15.02 15.5 12 9.75 8.98" />
            </svg>
          </a>

          {/* Facebook */}
          <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">
            <svg width="20" height="20" fill="none" stroke="#335239" strokeWidth="2" viewBox="0 0 24 24">
              <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
            </svg>
          </a>
        </div>

        {/* MOBILE MENU BUTTON */}
        <button className="lg:hidden" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* MOBILE MENU */}
      {isOpen && (
        <div className="lg:hidden bg-background border-t border-border p-4 flex flex-col gap-4">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              className="text-left text-sm text-muted-foreground hover:text-foreground"
            >
              {item.label}
            </button>
          ))}
        </div>
      )}
    </header>
  );
}
