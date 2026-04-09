"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faGithub,
  faLinkedinIn,
  faTwitter,
  faInstagram,
} from "@fortawesome/free-brands-svg-icons";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "About", href: "/#about" },
  { name: "Projects", href: "/#projects" },
  { name: "Contact", href: "/#contact" },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const tl = useRef<gsap.core.Timeline | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Setup the timeline for the modern full-screen menu override
      tl.current = gsap
        .timeline({ paused: true })
        // Smoothly drop down the dark overlay using clip-path
        .to(".menu-overlay", {
          duration: 1,
          clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
          ease: "power4.inOut",
        })
        // Stagger in the giant typography links
        .from(
          ".nav-link",
          {
            duration: 0.8,
            y: 100,
            opacity: 0,
            rotation: 5,
            stagger: 0.1,
            ease: "power4.out",
          },
          "-=0.5",
        )
        // Fade in any extra footer items in the menu
        .from(
          ".nav-extra",
          {
            duration: 0.6,
            opacity: 0,
            ease: "power2.out",
          },
          "-=0.6",
        );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (isOpen) {
      tl.current?.play();
      document.body.style.overflow = "hidden"; // Prevent scrolling when open
    } else {
      tl.current?.reverse();
      document.body.style.overflow = "unset";
    }
  }, [isOpen]);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <div ref={containerRef} className="relative z-[100]">
      {/* ── FLOATING HEADER ── */}
      <nav className="fixed w-full z-[101] py-6 px-5 sm:px-8 md:px-14 lg:px-20 flex justify-between items-center mix-blend-difference pointer-events-none">
        {/* LOGO */}
        <Link
          href="/"
          id="nav-logo"
          className="pointer-events-auto text-lg pt-2 font-extralight text-white font-[family-name:var(--font-rockybilly)] tracking-wide hover:opacity-80 transition-opacity"
          onClick={() => {
            if (isOpen) toggleMenu();
          }}
        >
          Suman.
        </Link>

        {/* MODERN MENU TOGGLE */}
        <button
          onClick={toggleMenu}
          className="pointer-events-auto flex items-center justify-center gap-3 group"
        >
          <span className="text-white text-sm font-semibold uppercase transition-colors tracking-widest hidden sm:inline-block">
            {isOpen ? "Close" : "Menu"}
          </span>
          <div className="relative w-8 h-2 flex flex-col justify-between overflow-hidden">
            <span
              className={`w-full h-[2px] bg-white transition-transform duration-500 origin-right ${isOpen ? "-rotate-45 -translate-x-1" : "group-hover:scale-x-75"}`}
            ></span>
            <span
              className={`w-full h-[2px] bg-white transition-transform duration-500 origin-right ${isOpen ? "rotate-45 -translate-x-1" : "group-hover:scale-x-100"}`}
            ></span>
          </div>
        </button>
      </nav>

      {/* ── FULL SCREEN OVERLAY ── */}
      <div
        className="menu-overlay fixed inset-0 w-full h-full bg-[#111111] z-[100] flex flex-col justify-center px-5 sm:px-8 md:px-14 lg:px-20"
        style={{ clipPath: "polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)" }}
      >
        <div className="flex flex-col gap-2 mt-10 md:mt-20">
          {navLinks.map((link, idx) => (
            <div key={idx} className="overflow-hidden p-2">
              <Link
                href={link.href}
                onClick={toggleMenu}
                className="nav-link text-[3rem] sm:text-[4rem] md:text-[6rem] font-black uppercase tracking-tighter text-white hover:text-[#6366f1] transition-colors block leading-[0.9] origin-left"
                style={{
                  fontFamily: "var(--font-velonik-regular), sans-serif",
                }}
              >
                {link.name}
              </Link>
            </div>
          ))}
        </div>

        {/* ── EXTRA OVERLAY FOOTER ── */}
        <div className="nav-extra mt-16  flex flex-col sm:flex-row gap-10 md:gap-20 text-white/50 text-xs sm:text-sm tracking-widest uppercase">
          <div>
            <p className="text-white mb-4">Socials</p>
            <div className="flex flex-col gap-2">
              <a
                href="https://www.linkedin.com/in/sumanmishra2004"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors flex items-center gap-2"
              >
                <FontAwesomeIcon icon={faLinkedinIn} className="w-4 h-4" />{" "}
                LinkedIn
              </a>
              <a
                href="https://github.com/SumanMishra2004"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors flex items-center gap-2"
              >
                <FontAwesomeIcon icon={faGithub} className="w-4 h-4" /> GitHub
              </a>
             
            </div>
          </div>
          <div>
            <p className="text-white mb-4">Inquiries</p>
            <a
              href="mailto:suman132j@gmail.com"
              className="hover:text-white transition-colors"
            >
              suman132j@gmail.com
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
