import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const navLinks = [
  { label: "Timeline", href: "#timeline" },
  { label: "Discover Tools", href: "#tools" },
  { label: "Connections", href: "#connections" },
  { label: "Scenario", href: "#scenario" },
];

interface NavbarProps {
  onNavClick?: (label: string) => void;
}

const Navbar = ({ onNavClick }: NavbarProps) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleClick = (label: string, href: string) => {
    setMobileOpen(false);
    onNavClick?.(label);
    const el = document.querySelector(href);
    el?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "py-3 bg-[#FCFBF8]/90 backdrop-blur-xl border-b border-[#E8E5DF] shadow-sm"
          : "py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="flex flex-col items-center justify-center group"
        >
          <h1 className={`font-black tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-purple-600 via-[#4285F4] to-emerald-500 leading-none transition-all duration-300 ${scrolled ? "text-3xl" : "text-4xl"}`}>
            HYPACT
          </h1>
          <div className="flex justify-between w-full mt-1 font-extrabold uppercase tracking-[0.2em] text-[0.45rem] sm:text-[0.55rem]">
            <span className="text-purple-600">HYPE</span>
            <span className="text-teal-500">ACTION</span>
            <span className="text-emerald-500">IMPACT</span>
          </div>
        </button>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-2">
          {navLinks.map((link) => (
            <button
              key={link.label}
              onClick={() => handleClick(link.label, link.href)}
              className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-300 ${
                scrolled
                  ? "text-stone-600 hover:text-stone-900 hover:bg-stone-100"
                  : "text-stone-700 hover:text-stone-950 hover:bg-black/5"
              }`}
            >
              {link.label}
            </button>
          ))}
          <a
            href="/mentor"
            className="ml-2 px-5 py-2.5 rounded-xl text-sm font-bold bg-stone-900 text-white shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg flex items-center gap-2"
          >
            My Mentor ✨
          </a>
          <a
            href="#how-to-use"
            className="ml-2 px-6 py-2.5 rounded-xl text-sm font-bold bg-gradient-to-r from-purple-600 to-teal-500 text-white shadow-md shadow-purple-600/10 hover:shadow-lg hover:shadow-purple-600/20 transition-all duration-300 hover:scale-[1.02]"
          >
            Get Started
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden p-2.5 rounded-xl text-stone-600 hover:text-stone-900 hover:bg-stone-100 transition-colors"
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="md:hidden mx-4 mt-2 p-3 rounded-2xl bg-[#FCFBF8] border border-[#E8E5DF] shadow-xl"
          >
            {navLinks.map((link) => (
              <button
                key={link.label}
                onClick={() => handleClick(link.label, link.href)}
                className="block w-full text-left px-4 py-3 rounded-xl text-sm font-semibold text-stone-700 hover:bg-stone-100/80 transition-colors"
              >
                {link.label}
              </button>
            ))}
            <div className="border-t border-[#E8E5DF] mt-2 pt-2">
              <a
                href="#how-to-use"
                className="block w-full text-center px-4 py-3 rounded-xl text-sm font-bold bg-gradient-to-r from-purple-600 to-teal-500 text-white shadow-sm"
              >
                Get Started
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;
