"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Mail, Menu, MessageCircle, X } from "lucide-react";

const navLinks = [
  { id: "about", label: "About" },
  { id: "work", label: "Work" },
  { id: "pricing", label: "Pricing" },
  { id: "contact", label: "Contact" },
];

const RESUME = "/Damalla_Yathin_Resume.pdf";
const EMAIL_LINK = "mailto:damallayathin030@gmail.com";
const WHATSAPP_LINK = `https://wa.me/917981466508?text=${encodeURIComponent("Hi Yathin, I just visited your portfolio and I'm interested in your work. Could we catch up sometime when you're free?")}`;

const contactOptions = [
  { label: "Email me", href: EMAIL_LINK, icon: Mail, external: false },
  { label: "Chat on WhatsApp", href: WHATSAPP_LINK, icon: MessageCircle, external: true },
];

// Designpreneurss primary logo (steel circle, white mark), from the brand logo pack
const LogoMark = () => (
  // eslint-disable-next-line @next/next/no-img-element
  <img src="/logos/designpreneurss.svg" alt="Designpreneurss" className="h-10 w-10" />
);

export const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);

  const scrollToSection = (id: string) => {
    setMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    } else {
      // Navbar also renders on /resume, where these sections don't exist
      window.location.href = `/#${id}`;
    }
  };

  return (
    <header className="absolute top-0 left-0 right-0 z-[100] px-4 sm:px-6 font-[family-name:var(--font-jbmono)]">
      <div className="max-w-6xl mx-auto flex items-center justify-between py-5">
        <button onClick={() => scrollToSection("home")} aria-label="Home" className="cursor-pointer">
          <LogoMark />
        </button>

        {/* Center pill */}
        <nav className="hidden md:flex items-center gap-1 rounded-full bg-[#1c1510]/80 border border-white/10 px-3 py-2 backdrop-blur-md">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => scrollToSection(link.id)}
              className="px-4 py-1.5 text-[13px] text-white/80 hover:text-white transition-colors cursor-pointer"
            >
              {link.label}
            </button>
          ))}
          <span className="w-px h-5 bg-white/15 mx-2" />
          <a
            href={RESUME}
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-1.5 text-[13px] text-[#F7A45C] hover:text-[#ffc58f] transition-colors"
          >
            View Resume
          </a>
        </nav>

        <div className="flex items-center gap-2">
          {/* Get in touch: opens a small menu (hover on desktop, tap on touch) instead of scrolling */}
          <div
            className="relative hidden sm:block"
            onMouseEnter={() => setContactOpen(true)}
            onMouseLeave={() => setContactOpen(false)}
          >
            <button
              onClick={() => setContactOpen((open) => !open)}
              aria-haspopup="menu"
              aria-expanded={contactOpen}
              className="group flex items-center gap-3 pl-6 pr-1.5 py-1.5 rounded-full bg-[#F7A45C] text-[#1a0f06] text-[13px] font-semibold hover:bg-[#ffb575] transition-colors cursor-pointer"
            >
              Get in touch
              <span className="w-9 h-9 rounded-full bg-[#1a0f06] flex items-center justify-center text-white">
                <ArrowUpRight size={15} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </span>
            </button>

            <AnimatePresence>
              {contactOpen && (
                <motion.div
                  role="menu"
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.15 }}
                  // pt-2 keeps a hover bridge between the button and the menu
                  className="absolute right-0 top-full pt-2 w-56"
                >
                  <div className="rounded-2xl border border-white/15 bg-[#1c1510]/95 backdrop-blur-xl p-1.5 shadow-[0_12px_32px_rgba(0,0,0,0.5)]">
                    {contactOptions.map((opt) => {
                      const Icon = opt.icon;
                      return (
                        <a
                          key={opt.label}
                          role="menuitem"
                          href={opt.href}
                          {...(opt.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                          onClick={() => setContactOpen(false)}
                          className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-[13px] text-white/85 hover:bg-white/[0.07] hover:text-white transition-colors"
                        >
                          <span className="w-8 h-8 rounded-full bg-[#F7A45C]/15 text-[#F7A45C] flex items-center justify-center">
                            <Icon size={15} />
                          </span>
                          {opt.label}
                        </a>
                      );
                    })}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Mobile menu toggle */}
          <button
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            className="md:hidden w-10 h-10 rounded-full bg-[#1c1510]/80 border border-white/15 flex items-center justify-center text-white/90 cursor-pointer"
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            id="mobile-nav"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="md:hidden mx-auto max-w-6xl bg-[#1c1510]/95 backdrop-blur-xl border border-white/15 rounded-3xl p-3 flex flex-col"
          >
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => scrollToSection(link.id)}
                className="text-left px-4 py-3 rounded-2xl text-sm text-white/80 hover:bg-white/[0.05] hover:text-white transition-colors cursor-pointer"
              >
                {link.label}
              </button>
            ))}
            <a
              href={RESUME}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-3 rounded-2xl text-sm text-[#F7A45C] hover:bg-white/[0.05]"
            >
              View Resume
            </a>
            {contactOptions.map((opt) => {
              const Icon = opt.icon;
              return (
                <a
                  key={opt.label}
                  href={opt.href}
                  {...(opt.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  onClick={() => setMenuOpen(false)}
                  className="mt-1 flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-semibold text-[#1a0f06] bg-[#F7A45C]"
                >
                  <Icon size={16} /> {opt.label}
                </a>
              );
            })}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
};
