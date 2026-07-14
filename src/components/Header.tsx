"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Menu, X, Settings, CircleDot } from "lucide-react";

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: "CNC & Machine Tools", href: "/cnc-machining" },
    { name: "PCB & Electronics", href: "/pcb-electronics" },
    { name: "Industrial Automation", href: "/automation" },
    { name: "Made in India", href: "/made-in-india" },
    { name: "About", href: "/about" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <header className="w-full bg-white border-b border-tech-gray sticky top-0 z-50">
      {/* Top Banner Tagline */}
      <div className="bg-brand-blue text-white py-1 px-4 border-b border-brand-copper/30">
        <div className="max-w-7xl mx-auto flex items-center justify-between font-mono text-[8px] sm:text-[9px] uppercase tracking-widest text-gray-300">
          <span>PORTAL_ACTIVE // ENGI_TRADE_JOURNAL_IN</span>
          <span className="hidden sm:inline">COIMBATORE // PUNE // NOIDA // BENGALURU</span>
          <span>JULY 2026 EDITION</span>
        </div>
      </div>

      {/* Main Branding Header Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex items-center justify-between relative">
        {/* Mobile menu toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden text-brand-blue p-2 hover:bg-bg-warm transition-colors border border-tech-gray"
          aria-label="Toggle navigation menu"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>

        {/* Logo Badge (Technical drafting motif) */}
        <Link href="/" className="flex items-center gap-3 select-none mx-auto lg:mx-0">
          <div className="relative w-10 h-10 flex items-center justify-center border-2 border-brand-blue bg-bg-warm tech-border-corner tech-border-corner-tl tech-border-corner-br">
            <CircleDot className="w-5 h-5 text-brand-copper animate-spin-slow" />
            <div className="absolute inset-0 border border-dashed border-brand-copper/40 m-0.5"></div>
          </div>
          <div className="text-left">
            <h1 className="font-serif font-black text-xl sm:text-2xl uppercase tracking-tight text-brand-blue leading-none">
              BHARAT <span className="text-brand-copper">MACHINIST</span>
            </h1>
            <p className="font-mono text-[9px] tracking-widest uppercase text-brand-blue/60 font-semibold mt-1">
              Manufacturing &amp; Automation Intelligence
            </p>
          </div>
        </Link>

        {/* Action Button (Desktop Only) */}
        <div className="hidden lg:flex items-center gap-4">
          <a
            href="#newsletter-section"
            className="font-mono text-xs font-bold uppercase tracking-wider text-brand-blue hover:text-white hover:bg-brand-blue transition-all py-2.5 px-5 border border-brand-blue bg-bg-warm"
          >
            SUBSCRIBE TO JOURNAL
          </a>
        </div>
      </div>

      {/* Primary Navigation Links (Desktop) */}
      <nav className="hidden lg:block border-t border-tech-gray bg-bg-warm">
        <div className="max-w-7xl mx-auto px-8">
          <div className="flex justify-between items-center h-11">
            <div className="flex gap-1.5 h-full">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="flex items-center px-4 font-mono text-[11px] font-bold uppercase tracking-wider text-brand-blue/80 hover:text-brand-copper border-b-2 border-transparent hover:border-brand-copper transition-all h-full"
                >
                  {link.name}
                </Link>
              ))}
            </div>
            <div className="font-mono text-[10px] text-brand-blue/50 tracking-wider font-semibold">
              INDEX_ID: BM_NET_MAP_v1.0
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer (Client Side) */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-tech-gray bg-white py-4 px-6 absolute top-full left-0 right-0 shadow-lg z-50">
          <div className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="py-3 px-4 font-mono text-xs font-bold uppercase tracking-wider text-brand-blue hover:text-brand-copper hover:bg-bg-warm transition-colors border border-transparent hover:border-tech-gray"
              >
                {link.name}
              </Link>
            ))}
            <div className="border-t border-dashed border-tech-gray pt-4 mt-2">
              <a
                href="#newsletter-section"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full text-center block font-mono text-xs font-bold uppercase tracking-wider bg-brand-copper hover:bg-brand-copper/90 text-brand-blue py-3 border border-brand-copper transition-colors"
              >
                Subscribe to Journal
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
