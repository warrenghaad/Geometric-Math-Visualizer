import React, { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/catalogue", label: "Catalogue" },
  { href: "/companion", label: "Research Companion" },
  { href: "/overview", label: "Camp Overview" },
];

export default function Nav() {
  const [location] = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        background: scrolled
          ? "rgba(12, 19, 48, 0.95)"
          : "rgba(12, 19, 48, 0.7)",
        backdropFilter: "blur(12px)",
        borderBottom: scrolled ? "1px solid rgba(201, 162, 62, 0.3)" : "1px solid transparent",
      }}
    >
      <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">
        <Link href="/">
          <span className="font-serif text-lg font-bold tracking-widest uppercase" style={{ color: "#C9A23E", cursor: "pointer" }}>
            EUCLID · Time Detectives
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => {
            const isActive = location === link.href;
            return (
              <Link key={link.href} href={link.href}>
                <span
                  className="px-4 py-2 text-sm font-semibold tracking-wider uppercase transition-all duration-200 cursor-pointer"
                  style={{
                    color: isActive ? "#C9A23E" : "rgba(245, 238, 221, 0.75)",
                    borderBottom: isActive ? "2px solid #C9A23E" : "2px solid transparent",
                    fontFamily: "'Outfit', sans-serif",
                  }}
                >
                  {link.label}
                </span>
              </Link>
            );
          })}
        </div>

        <button
          className="md:hidden p-2"
          onClick={() => setMenuOpen((v) => !v)}
          style={{ color: "#C9A23E" }}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            {menuOpen ? (
              <path d="M18 6L6 18M6 6l12 12" />
            ) : (
              <>
                <path d="M3 6h18M3 12h18M3 18h18" />
              </>
            )}
          </svg>
        </button>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden overflow-hidden"
            style={{ background: "rgba(12, 19, 48, 0.98)", borderTop: "1px solid rgba(201, 162, 62, 0.2)" }}
          >
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href}>
                <span
                  className="block px-6 py-4 text-sm font-semibold tracking-wider uppercase border-b cursor-pointer"
                  style={{
                    color: location === link.href ? "#C9A23E" : "rgba(245, 238, 221, 0.8)",
                    borderColor: "rgba(201, 162, 62, 0.15)",
                    fontFamily: "'Outfit', sans-serif",
                  }}
                  onClick={() => setMenuOpen(false)}
                >
                  {link.label}
                </span>
              </Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
