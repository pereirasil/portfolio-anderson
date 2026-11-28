"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FaBars, FaBookOpen, FaBriefcase, FaCode, FaEnvelope, FaHome, FaTimes } from "react-icons/fa";

export default function NavbarNew() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");
  const items = [
    { label: "Início", href: "#hero" },
    { label: "Projetos", href: "#projetos" },
    { label: "Tecnologias", href: "#tecnologias" },
    { label: "Sobre", href: "#sobre" },
    { label: "Experiência", href: "#experiencia" },
    { label: "Minha história", href: "#minha-historia" },
    { label: "Contato", href: "#contato" },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = ["hero", "projetos", "experiencia", "minha-historia", "contato"]
      .map((id) => document.getElementById(id))
      .filter((section): section is HTMLElement => section !== null);
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActiveSection(visible.target.id);
      },
      { rootMargin: "-25% 0px -60% 0px", threshold: [0, 0.15, 0.35, 0.6] },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const mobileItems = [
    { label: "Início", href: "#hero", icon: FaHome, id: "hero" },
    { label: "Projetos", href: "#projetos", icon: FaCode, id: "projetos" },
    { label: "Experiência", href: "#experiencia", icon: FaBriefcase, id: "experiencia" },
    { label: "História", href: "#minha-historia", icon: FaBookOpen, id: "minha-historia" },
    { label: "Contato", href: "#contato", icon: FaEnvelope, id: "contato" },
  ];

  return (
    <>
    <header className="fixed top-3 left-1/2 -translate-x-1/2 z-50 w-[94%] max-w-6xl">
      <motion.nav
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className={`flex items-center justify-between rounded-xl px-3 py-2.5 transition-all duration-300 sm:px-4 sm:py-3 ${
          scrolled ? "glass shadow-lg shadow-slate-950/20" : "border border-transparent bg-transparent"
        }`}
      >
        <div className="flex items-center gap-3">
          <a href="#hero" className="text-lg font-bold text-white tracking-normal">
            Anderson<span className="text-brand-primary">.</span>
          </a>
        </div>

        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-white/[0.72]">
          {items.map((item) => (
            <a key={item.href} href={item.href} className="hover:text-white transition-colors">
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="/curriculo"
            className="hidden md:inline-flex rounded-lg bg-white px-4 py-2 text-sm font-semibold text-slate-950 shadow-sm hover:bg-slate-100 transition-colors"
          >
            Currículo
          </a>
          <button
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/[0.12] text-white md:hidden"
            onClick={() => setOpen(!open)}
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            aria-expanded={open}
            aria-controls="mobile-navigation"
          >
            {open ? <FaTimes size={18} /> : <FaBars size={18} />}
          </button>
        </div>
      </motion.nav>
      {open && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          id="mobile-navigation"
          className="mt-2 max-h-[calc(100dvh-8rem)] overflow-y-auto rounded-xl border border-white/10 bg-slate-950/95 shadow-xl md:hidden"
        >
          {items.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="block border-b border-white/10 px-4 py-3 text-sm font-medium text-white/[0.85] last:border-b-0 hover:bg-white/10"
            >
              {item.label}
            </a>
          ))}
          <a
            href="/curriculo"
            onClick={() => setOpen(false)}
            className="block px-4 py-3 text-sm font-semibold text-white hover:bg-white/10"
          >
            Currículo
          </a>
        </motion.div>
      )}
    </header>
    <div className="fixed inset-x-3 bottom-2 z-[60] pb-[env(safe-area-inset-bottom)] md:hidden">
      <nav aria-label="Navegação principal móvel" className="grid grid-cols-5 rounded-2xl border border-white/10 bg-slate-950/90 px-1 py-1.5 shadow-[0_12px_36px_rgba(0,0,0,0.45)] backdrop-blur-xl">
        {mobileItems.map((item) => {
          const Icon = item.icon;
          const active = activeSection === item.id;
          return (
            <a
              key={item.id}
              href={item.href}
              aria-label={item.label}
              aria-current={active ? "location" : undefined}
              onClick={() => { setActiveSection(item.id); setOpen(false); }}
              className={`flex min-h-12 flex-col items-center justify-center gap-1 rounded-xl px-1 text-[10px] font-semibold transition-colors ${active ? "bg-blue-500/15 text-cyan-200" : "text-slate-400 hover:text-white"}`}
            >
              <Icon size={16} aria-hidden="true" />
              <span className="leading-none">{item.label}</span>
            </a>
          );
        })}
      </nav>
    </div>
    </>
  );
}
