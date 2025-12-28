"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { easing } from "@/lib/animations";

const navLinks = [
  { href: "/a-propos", label: "À propos" },
  { href: "/sorties", label: "Sorties" },
];

const navLinksRight = [
  { href: "/partenaires", label: "Partenaires" },
  { href: "/contact", label: "Contact" },
];

const allNavLinks = [...navLinks, ...navLinksRight];

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      const scrollY = window.scrollY;
      document.body.style.overflow = "hidden";
      document.body.style.position = "fixed";
      document.body.style.top = `-${scrollY}px`;
      document.body.style.left = "0";
      document.body.style.right = "0";
      document.body.style.touchAction = "none";
    } else {
      const scrollY = document.body.style.top;
      document.body.style.overflow = "";
      document.body.style.position = "";
      document.body.style.top = "";
      document.body.style.left = "";
      document.body.style.right = "";
      document.body.style.touchAction = "";
      if (scrollY) {
        window.scrollTo(0, parseInt(scrollY || "0") * -1);
      }
    }
    return () => {
      document.body.style.overflow = "";
      document.body.style.position = "";
      document.body.style.top = "";
      document.body.style.left = "";
      document.body.style.right = "";
      document.body.style.touchAction = "";
    };
  }, [isMobileMenuOpen]);

  const isActive = (href: string) => pathname === href;

  return (
    <>
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: easing.outExpo }}
      className={cn(
        "fixed top-0 left-0 right-0 z-50",
        isScrolled && !isMobileMenuOpen
          ? "bg-[#09090B]/80 backdrop-blur-md py-4"
          : isMobileMenuOpen
          ? "bg-transparent py-6"
          : "bg-transparent py-6"
      )}
      style={{
        transition: "background-color 0.3s cubic-bezier(0.16, 1, 0.3, 1), padding 0.3s cubic-bezier(0.16, 1, 0.3, 1)",
      }}
    >
      {/* Navigation centré */}
      <nav className="max-w-7xl mx-auto px-6 flex items-center justify-center">
        {/* Left Navigation */}
        <ul className="hidden md:flex items-center gap-8">
          {navLinks.map((link, index) => (
            <motion.li
              key={link.href}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.1 + index * 0.05, ease: easing.outExpo }}
            >
              <Link
                href={link.href}
                className={cn(
                  "text-sm font-medium relative py-2 link-underline",
                  isActive(link.href)
                    ? "text-[#D4541E]"
                    : "text-[#FAFAFA]/80 hover:text-[#FAFAFA]"
                )}
                style={{
                  transition: "color 0.2s cubic-bezier(0.25, 1, 0.5, 1)",
                }}
              >
                {link.label}
                {isActive(link.href) && (
                  <motion.div
                    layoutId="activeNav"
                    className="absolute -bottom-1 left-0 right-0 h-0.5 bg-[#D4541E]"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </Link>
            </motion.li>
          ))}
        </ul>

        {/* Logo Center */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.2, ease: easing.outExpo }}
        >
          <Link
            href="/"
            className="mx-12 text-xl font-display font-bold text-[#FAFAFA] tracking-tight group"
          >
            <motion.span
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: "spring", stiffness: 400, damping: 25 }}
              className="inline-block"
            >
              E.<span className="text-[#D4541E] transition-colors duration-200 group-hover:text-[#E8652F]">NEPVEU</span>
            </motion.span>
          </Link>
        </motion.div>

        {/* Right Navigation */}
        <ul className="hidden md:flex items-center gap-8">
          {navLinksRight.map((link, index) => (
            <motion.li
              key={link.href}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.15 + index * 0.05, ease: easing.outExpo }}
            >
              <Link
                href={link.href}
                className={cn(
                  "text-sm font-medium relative py-2 link-underline",
                  isActive(link.href)
                    ? "text-[#D4541E]"
                    : "text-[#FAFAFA]/80 hover:text-[#FAFAFA]"
                )}
                style={{
                  transition: "color 0.2s cubic-bezier(0.25, 1, 0.5, 1)",
                }}
              >
                {link.label}
                {isActive(link.href) && (
                  <motion.div
                    layoutId="activeNavRight"
                    className="absolute -bottom-1 left-0 right-0 h-0.5 bg-[#D4541E]"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </Link>
            </motion.li>
          ))}
        </ul>

        {/* Animated Hamburger Button */}
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="md:hidden absolute right-6 w-10 h-10 flex flex-col items-center justify-center gap-1.5 z-50"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {/* Top bar */}
          <motion.span
            animate={{
              rotate: isMobileMenuOpen ? 45 : 0,
              y: isMobileMenuOpen ? 7 : 0,
            }}
            transition={{ duration: 0.3, ease: easing.outExpo }}
            className="w-6 h-0.5 bg-[#FAFAFA] rounded-full origin-center"
          />
          {/* Middle bar */}
          <motion.span
            animate={{
              opacity: isMobileMenuOpen ? 0 : 1,
              x: isMobileMenuOpen ? -20 : 0,
            }}
            transition={{ duration: 0.2, ease: easing.outExpo }}
            className="w-6 h-0.5 bg-[#FAFAFA] rounded-full"
          />
          {/* Bottom bar */}
          <motion.span
            animate={{
              rotate: isMobileMenuOpen ? -45 : 0,
              y: isMobileMenuOpen ? -7 : 0,
            }}
            transition={{ duration: 0.3, ease: easing.outExpo }}
            className="w-6 h-0.5 bg-[#FAFAFA] rounded-full origin-center"
          />
        </motion.button>
      </nav>
    </motion.header>

    {/* Fullscreen Mobile Menu - Outside header for proper fixed positioning */}
    <AnimatePresence>
      {isMobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3, ease: easing.outExpo }}
          className="md:hidden fixed inset-0 bg-[#09090B] z-40"
        >
          {/* Background gradient decoration */}
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute top-1/4 -right-32 w-96 h-96 bg-[#D4541E]/10 rounded-full blur-3xl" />
            <div className="absolute bottom-1/4 -left-32 w-96 h-96 bg-[#D4541E]/5 rounded-full blur-3xl" />
          </div>

          {/* Menu Content */}
          <div className="relative h-full flex flex-col items-center justify-center">
            {/* Navigation Links */}
            <nav className="flex flex-col items-center gap-8">
              {allNavLinks.map((link, index) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 20 }}
                  transition={{
                    duration: 0.4,
                    delay: 0.1 + index * 0.05,
                    ease: easing.outExpo,
                  }}
                >
                  <Link
                    href={link.href}
                    className={cn(
                      "text-3xl font-display font-bold tracking-tight transition-colors duration-200",
                      isActive(link.href)
                        ? "text-[#D4541E]"
                        : "text-[#FAFAFA] hover:text-[#D4541E]"
                    )}
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
            </nav>

            {/* Logo at bottom */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{
                duration: 0.4,
                delay: 0.3,
                ease: easing.outExpo,
              }}
              className="absolute bottom-12"
            >
              <Link
                href="/"
                className="text-lg font-display font-bold text-[#FAFAFA]/50"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                E.<span className="text-[#D4541E]/50">NEPVEU</span>
              </Link>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
    </>
  );
}
