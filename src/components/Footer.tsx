"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Mail, ArrowUpRight } from "lucide-react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGithub, faLinkedinIn } from "@fortawesome/free-brands-svg-icons";
import Link from "next/link";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

export default function Footer() {
  const footerRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const ctx = gsap.context(() => {
        gsap.fromTo(
          ".footer-hl",
          { y: 100, opacity: 0, skewY: 5 },
          {
            y: 0,
            opacity: 1,
            skewY: 0,
            duration: 1,
            stagger: 0.1,
            ease: "power4.out",
            scrollTrigger: {
              trigger: footerRef.current,
              start: "top 80%",
            },
          },
        );

        gsap.fromTo(
          ".footer-line",
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 1.5,
            ease: "power3.inOut",
            scrollTrigger: {
              trigger: footerRef.current,
              start: "top 85%",
            },
          },
        );

        gsap.fromTo(
          ".footer-link",
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            stagger: 0.1,
            ease: "back.out(1.5)",
            scrollTrigger: {
              trigger: footerRef.current,
              start: "top 75%",
            },
          },
        );
      }, footerRef);

      return () => ctx.revert();
    },
    { scope: footerRef },
  );

  return (
    <footer
      id="contact"
      ref={footerRef}
      className="relative bg-[#05050b] text-white pt-24 pb-10 px-5 sm:px-8 md:px-14 lg:px-20 overflow-hidden font-[family-name:var(--font-syne)] border-t border-white/5"
    >
      {/* Background Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[100vw] h-[50vw] bg-indigo-600/10 blur-[150px] rounded-full pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto flex flex-col">
        {/* Top Grid Section */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8 mb-14">
          {/* Left: CTA & Info */}
          <div className="md:col-span-6 flex flex-col items-start">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold uppercase leading-[1.1] tracking-tighter mb-6">
              <span className="block overflow-hidden">
                <span className="footer-hl block">Have an idea?</span>
              </span>
              <span className="block overflow-hidden">
                <span className="footer-hl block text-indigo-400">
                  Let&apos;s build it.
                </span>
              </span>
            </h2>
            <p className="footer-link text-zinc-400 max-w-md font-[family-name:var(--font-dm)] mb-10 leading-relaxed text-sm md:text-base">
              I&apos;m always open to new opportunities, collaborations, and exciting
              freelance projects. If you need a developer to bring your vision
              to life, I&apos;m just an email away.
            </p>
            <a
              href="mailto:suman132j.com"
              className="footer-link flex items-center justify-center gap-3 bg-white text-black hover:bg-zinc-200 rounded-full px-8 py-4 transition-all duration-300 font-bold"
            >
              <span className="text-sm tracking-widest uppercase">
                Get in touch
              </span>
              <ArrowUpRight className="w-5 h-5 text-indigo-600" />
            </a>
          </div>

          {/* Right: Links & Socials Grid */}
          <div className="md:col-span-6 grid grid-cols-2 gap-8 md:gap-12 md:pl-10 lg:pl-20 mt-4 md:mt-0">
            {/* Navigation */}
            <div className="flex flex-col gap-6">
              <h4 className="footer-link text-white/30 text-xs font-bold tracking-[0.2em] uppercase">
                Menu
              </h4>
              <div className="flex flex-col gap-4 text-base md:text-lg font-bold">
                <Link
                  href="/"
                  className="footer-link text-zinc-300 hover:text-indigo-400 transition-colors w-fit"
                >
                  Home
                </Link>
                <Link
                  href="/#about"
                  className="footer-link text-zinc-300 hover:text-indigo-400 transition-colors w-fit"
                >
                  About
                </Link>
                <Link
                  href="/#projects"
                  className="footer-link text-zinc-300 hover:text-indigo-400 transition-colors w-fit"
                >
                  Projects
                </Link>
                <Link
                  href="/#contact"
                  className="footer-link text-zinc-300 hover:text-indigo-400 transition-colors w-fit"
                >
                  Contact
                </Link>
              </div>
            </div>

            {/* Socials */}
            <div className="flex flex-col gap-6">
              <h4 className="footer-link text-white/30 text-xs font-bold tracking-[0.2em] uppercase">
                Socials
              </h4>
              <div className="flex flex-col gap-4 text-base md:text-lg font-bold">
                <a
                  href="https://github.com/SumanMishra2004"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-link text-zinc-300 hover:text-indigo-400 transition-colors flex items-center gap-3 w-fit"
                >
                  <FontAwesomeIcon icon={faGithub} className="w-4 h-4" /> GitHub
                </a>
                <a
                  href="https://www.linkedin.com/in/sumanmishra2004"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-link text-zinc-300 hover:text-indigo-400 transition-colors flex items-center gap-3 w-fit"
                >
                  <FontAwesomeIcon icon={faLinkedinIn} className="w-4 h-4" />{" "}
                  LinkedIn
                </a>
                <a
                  href="mailto:suman132j@gmail.com"
                  className="footer-link text-zinc-300 hover:text-indigo-400 transition-colors flex items-center gap-3 w-fit"
                >
                  <Mail className="w-4 h-4" /> Email
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Massive Name Display */}
        <div className="hidden footer-line absolute -top-[7%] w-full md:flex justify-center items-center overflow-hidden select-none pointer-events-none">
          <h1 className="text-[12vw] sm:text-[13vw] font-black leading-none tracking-tighter text-white/[0.03] uppercase">
            Suman Mishra
          </h1>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 pt-6 border-t border-white/10">
          <p className="footer-link text-zinc-500 text-xs tracking-widest uppercase">
            © {new Date().getFullYear()} Suman Mishra.
          </p>

          <div className="footer-link flex gap-6 text-zinc-500 text-xs tracking-widest uppercase">
            <span className="hover:text-white transition-colors cursor-pointer">
              Privacy
            </span>
            <span className="hover:text-white transition-colors cursor-pointer">
              Terms
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
