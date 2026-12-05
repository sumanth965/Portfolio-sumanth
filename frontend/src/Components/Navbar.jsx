import React, { useState, useEffect } from "react";
import { motion as Motion, AnimatePresence, useScroll, useSpring } from "framer-motion";
import { Menu, X, Sparkles, ChevronRight } from "lucide-react";

/**
 * Minimal Cyber Navbar
 * Matches the exact design:
 * - Logo on far left: Icon box + SUMANTH.
 * - Navigation links centered: HOME, ABOUT, SKILLS, PROJECTS, CONTACT
 * - Active link pill: Glowing cyan pill
 * - Transparent background showing 3D scale texture
 */

const NAV_LINKS = [
  { name: "HOME", href: "#home" },
  { name: "ABOUT", href: "#about" },
  { name: "SKILLS", href: "#skills" },
  { name: "PROJECTS", href: "#projects" },
  { name: "CONTACT", href: "#contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("HOME");
  const [scrolled, setScrolled] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    let ticking = false;
    let cachedSections = [];

    const updateCachedSections = () => {
      cachedSections = NAV_LINKS.map(link => {
        const el = document.querySelector(link.href);
        if (!el) return null;
        const rect = el.getBoundingClientRect();
        const top = rect.top + window.scrollY;
        return {
          name: link.name,
          top,
          bottom: top + rect.height,
        };
      }).filter(Boolean);
    };

    updateCachedSections();
    window.addEventListener("resize", updateCachedSections, { passive: true });
    const resizeObserver = typeof ResizeObserver !== "undefined"
      ? new ResizeObserver(updateCachedSections)
      : null;
    if (resizeObserver) {
      resizeObserver.observe(document.body);
    }

    const handleScroll = () => {
      if (ticking) return;
      ticking = true;

      requestAnimationFrame(() => {
        const scrollY = window.scrollY;
        const isScrolledNow = scrollY > 20;
        
        setScrolled(prev => (prev !== isScrolledNow ? isScrolledNow : prev));

        const scrollPos = scrollY + 140;
        for (let i = 0; i < cachedSections.length; i++) {
          const sec = cachedSections[i];
          if (scrollPos >= sec.top && scrollPos < sec.bottom) {
            setActiveTab(prev => (prev !== sec.name ? sec.name : prev));
            break;
          }
        }
        ticking = false;
      });
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", updateCachedSections);
      resizeObserver?.disconnect();
    };
  }, []);

  return (
    <header className={`fixed top-0 left-0 right-0 z-[1000] px-6 sm:px-12 transition-all duration-300 ${
      scrolled
        ? "py-3.5 bg-[#060d1a]/80 backdrop-blur-xl border-b border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.5)]"
        : "py-5 bg-transparent"
    }`}>
      {/* Top Scroll Progress Line */}
      <Motion.div
        className="fixed top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-cyan-400 via-sky-500 to-purple-500 origin-left z-[1001]"
        style={{ scaleX }}
      />

      <div className="max-w-7xl mx-auto flex items-center justify-between pointer-events-auto">

        {/* LOGO: SUMANTH. */}
        <a href="#home" className="flex items-center gap-3 no-underline group">
          <div className="w-10 h-10 rounded-xl bg-[#091528] border border-cyan-500/30 flex items-center justify-center shadow-lg shadow-cyan-500/10 group-hover:border-cyan-400 transition-colors">
            <Sparkles className="text-cyan-400 w-5 h-5" />
          </div>
          <span className="text-xl font-black tracking-wider text-white">
            SUMANTH<span className="text-cyan-400">.</span>
          </span>
        </a>

        {/* CENTERED NAVIGATION LINKS */}
        <nav className="hidden md:flex items-center gap-6">
          {NAV_LINKS.map((link) => {
            const isActive = activeTab === link.name;
            return (
              <a
                key={link.name}
                href={link.href}
                className={`relative px-5 py-1.5 rounded-full text-xs font-black tracking-[0.2em] transition-all duration-300 no-underline ${
                  isActive
                    ? "text-cyan-400 bg-cyan-500/20 border border-cyan-400/40 shadow-[0_0_12px_rgba(34,211,238,0.25)]"
                    : "text-slate-300 hover:text-white"
                }`}
              >
                {link.name}
              </a>
            );
          })}
        </nav>

        {/* MOBILE MENU TOGGLE */}
        <div className="md:hidden">
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 rounded-xl bg-slate-900/80 border border-white/10 text-white"
            aria-label="Toggle menu"
            aria-expanded={isOpen}
          >
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

      </div>

      {/* MOBILE DRAWER */}
      <AnimatePresence>
        {isOpen && (
          <Motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="md:hidden mt-3 pointer-events-auto"
          >
            <div className="p-4 rounded-2xl bg-slate-950/90 backdrop-blur-2xl border border-white/15 shadow-2xl">
              <div className="flex flex-col gap-2">
                {NAV_LINKS.map((link) => {
                  const isActive = activeTab === link.name;
                  return (
                    <a
                      key={link.name}
                      href={link.href}
                      onClick={() => setIsOpen(false)}
                      className={`flex items-center justify-between p-3 rounded-lg no-underline transition-all ${
                        isActive
                          ? "bg-cyan-500/20 border border-cyan-400/40 text-cyan-300"
                          : "text-slate-300 hover:bg-white/5"
                      }`}
                    >
                      <span className="font-black uppercase tracking-widest text-xs">{link.name}</span>
                      <ChevronRight size={16} className={isActive ? "text-cyan-400" : "opacity-30"} />
                    </a>
                  );
                })}
              </div>
            </div>
          </Motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
