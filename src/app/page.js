"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { ThemeToggle } from "../components/ThemeToggle";
import {
  ArrowRight,
  Menu,
  X,
} from "lucide-react";

// --- Animation Variants ---
const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } },
};

const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};



// --- Navbar ---
function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b
      ${scrolled ? "bg-bg-primary/80 backdrop-blur-xl saturate-[1.8] border-border" : "bg-transparent border-transparent"}`}>
      <div className="max-w-[1200px] mx-auto px-6 flex items-center justify-between h-16">
        {/* Logo */}
        <a href="#" className="flex items-center transition-opacity hover:opacity-80">
          <Image src="/hearthBlackLogo.png" alt="Hearth RWA Logo" width={160} height={40} className="w-auto h-8 theme-logo-light" unoptimized />
          <Image src="/hearthWhiteLogo.png" alt="Hearth RWA Logo" width={160} height={40} className="w-auto h-8 theme-logo-dark" unoptimized />
        </a>

        {/* Desktop Actions */}
        <div className="hidden md:flex items-center gap-3">
          <ThemeToggle />
          <a href="#contact" className="text-sm font-medium bg-text-primary text-bg-primary px-5 py-2.5 rounded-lg hover:opacity-90 transition-all hover:-translate-y-0.5">
            Request Access
          </a>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-text-primary p-2" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Toggle menu">
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-bg-secondary border-b border-border px-6 pb-6 flex flex-col gap-4 pt-4"
        >
          <div className="flex justify-center">
            <ThemeToggle />
          </div>
          <a href="#contact" className="text-sm font-medium bg-text-primary text-bg-primary text-center px-5 py-2.5 rounded-lg w-full hover:opacity-90 transition-opacity">Request Access</a>
        </motion.div>
      )}
    </nav>
  );
}



// --- Main Page ---
export default function Home() {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const heroOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const heroY = useTransform(scrollYProgress, [0, 0.5], [0, 100]);

  return (
    <main>
      <Navbar />

      {/* ====== HERO ====== */}
      <section ref={heroRef} className="relative min-h-screen flex flex-col items-center justify-center text-center pt-32 pb-16 overflow-hidden" id="hero">

        <div className="max-w-[1200px] mx-auto px-6 relative z-[2]">
          <motion.div style={{ opacity: heroOpacity, y: heroY }}>
            <motion.div initial="hidden" animate="visible" variants={staggerContainer} className="max-w-[900px] mx-auto">
              {/* Badge */}
              <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 px-4 py-1.5 bg-bg-secondary border border-border rounded-full text-sm text-text-secondary font-medium mb-6">
                <span className="w-1.5 h-1.5 bg-text-tertiary rounded-full animate-pulse-dot" />
                Institutional Platform — Controlled Access
              </motion.div>

              {/* Heading */}
              <motion.h1 variants={fadeInUp} className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-[1.05] tracking-[-0.04em] mb-6 hero-gradient-text">
                The infrastructure for{" "}
                <span className="gradient-text">Hearth RWA</span>
              </motion.h1>

              {/* Subtitle */}
              <motion.p variants={fadeInUp} className="text-lg sm:text-xl text-text-secondary max-w-[600px] mx-auto mb-8 leading-relaxed">
                Hearth RWA powers the digitization and lifecycle management of real estate and mortgage-backed assets for OFA Group and affiliated institutional partners.
              </motion.p>

              {/* CTAs */}
              <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-20 sm:mb-28">
                <a href="#contact"
                  className="inline-flex items-center gap-2 px-7 py-3.5 bg-text-primary text-bg-primary font-medium rounded-xl hover:opacity-90 hover:-translate-y-0.5 transition-all text-base">
                  Request Access <ArrowRight size={18} />
                </a>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>

        {/* Product Screenshot Area - Expanded width */}
        <div className="w-full relative px-4 md:px-8 lg:px-12 z-[2]">
          <motion.div
            initial={{ opacity: 0, y: 60, scale: 0.98 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full max-w-[1600px] mx-auto flex items-center justify-center"
          >
            <div className="relative w-full flex items-center justify-center rounded-[2rem] border border-border overflow-hidden bg-bg-card shadow-2xl group">
              <Image
                src="/product_screen.png"
                alt="Hearth RWA Platform Dashboard — Institutional Asset Management Interface"
                width={3454}
                height={1930}
                priority
                unoptimized
                className="w-full max-w-full h-auto block mx-auto object-center transition-transform duration-700 group-hover:scale-[1.01]"
              />
              <div className="absolute inset-0 ring-1 ring-inset ring-border/50 rounded-[2rem] pointer-events-none" />
            </div>
          </motion.div>
        </div>
      </section>

      {/* ====== ABOUT US ====== */}
      <section className="py-24 border-t border-border" id="about">
        <div className="max-w-[1200px] mx-auto px-6">
          <motion.div 
            initial="hidden" 
            whileInView="visible" 
            viewport={{ once: true, margin: "-80px" }} 
            variants={staggerContainer} 
            className="max-w-[800px] mx-auto text-center"
          >
            <motion.div variants={fadeInUp}>
              <h2 className="text-4xl sm:text-5xl font-bold leading-tight tracking-[-0.04em] mb-8 hero-gradient-text">
                Redefining the future of <span className="gradient-text">institutional asset management</span>
              </h2>
              <div className="space-y-6 text-lg text-text-secondary leading-relaxed">
                <p>
                  Hearth RWA was founded with a single mission: to provide the most secure, efficient, and transparent infrastructure for the tokenization of real-world assets.
                </p>
                <p>
                  We enable institutional partners to digitize, manage, and scale their real estate and mortgage-backed portfolios with unprecedented speed and regulatory compliance.
                </p>
                <p>
                  Built by a team of finance and technology veterans, our platform bridges the gap between traditional capital markets and the next generation of digital finance.
                </p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ====== CTA ====== */}
      <section className="py-20" id="contact">
        <div className="max-w-[1200px] mx-auto px-6">
          <motion.div
            initial="hidden" whileInView="visible" viewport={{ once: true }}
            variants={fadeInUp}
            className="relative p-16 sm:p-20 rounded-3xl border border-border bg-bg-card text-center overflow-hidden"
          >
            <h2 className="relative text-3xl sm:text-4xl font-bold tracking-[-0.03em] mb-4">Ready to get started?</h2>
            <p className="relative text-lg text-text-secondary max-w-[500px] mx-auto mb-8">
              Hearth is available to OFA Group and affiliated institutional partners. Request access to the platform today.
            </p>
            <a href="mailto:contact@hearthrwa.com"
              className="relative inline-flex items-center gap-2 px-7 py-3.5 bg-text-primary text-bg-primary font-medium rounded-xl hover:opacity-90 hover:-translate-y-0.5 transition-all text-base">
              Request Institutional Access <ArrowRight size={18} />
            </a>
          </motion.div>
        </div>
      </section>

      {/* ====== FOOTER ====== */}
      <footer className="py-16 border-t border-border">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr] gap-10 mb-12">
            {/* Brand */}
            <div className="max-w-[280px]">
              <a href="#" className="flex items-center mb-5 transition-opacity hover:opacity-80">
                <Image src="/hearthBlackLogo.png" alt="Hearth RWA Logo" width={160} height={40} className="w-auto h-9 theme-logo-light" unoptimized />
                <Image src="/hearthWhiteLogo.png" alt="Hearth RWA Logo" width={160} height={40} className="w-auto h-9 theme-logo-dark" unoptimized />
              </a>
              <p className="text-sm text-text-tertiary leading-relaxed">Institutional platform for the digitization and lifecycle management of real-world assets.</p>
            </div>

            {/* Platform */}
            <div>
              <h4 className="text-sm font-semibold uppercase tracking-[0.08em] mb-5">Platform</h4>
              <ul className="space-y-3">
                {[["About Us", "#about"], ["Request Access", "#contact"]].map(([label, href]) => (
                  <li key={label}><a href={href} className="text-sm text-text-tertiary hover:text-text-secondary transition-colors">{label}</a></li>
                ))}
              </ul>
            </div>

            {/* Company */}
            <div>
              <h4 className="text-sm font-semibold uppercase tracking-[0.08em] mb-5">Company</h4>
              <ul className="space-y-3">
                {[["About", "#about"], ["Partners", "#about"], ["Contact", "mailto:contact@hearthrwa.com"], ["Careers", "mailto:careers@hearthrwa.com"]].map(([label, href]) => (
                  <li key={label}><a href={href} className="text-sm text-text-tertiary hover:text-text-secondary transition-colors">{label}</a></li>
                ))}
              </ul>
            </div>

            {/* Legal */}
            <div>
              <h4 className="text-sm font-semibold uppercase tracking-[0.08em] mb-5">Legal</h4>
              <ul className="space-y-3">
                {["Privacy Policy", "Terms of Service", "Cookie Policy"].map((label) => (
                  <li key={label}><a href="#" className="text-sm text-text-tertiary hover:text-text-secondary transition-colors">{label}</a></li>
                ))}
              </ul>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between pt-6 border-t border-border gap-4">
            <p className="text-sm text-text-tertiary">&copy; 2026 Hearth RWA. All rights reserved.</p>
            <div className="flex gap-6">
              <a href="#" className="text-sm text-text-tertiary hover:text-text-secondary transition-colors">Privacy</a>
              <a href="#" className="text-sm text-text-tertiary hover:text-text-secondary transition-colors">Terms</a>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
