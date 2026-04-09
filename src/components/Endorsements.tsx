"use client";

import React, { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

/* ─── Accent per card ─── */
const ACCENTS = [
  { color: "#D4A84B", glow: "rgba(212,168,75,0.14)",  border: "rgba(212,168,75,0.25)"  },
  { color: "#7EADDC", glow: "rgba(126,173,220,0.14)", border: "rgba(126,173,220,0.25)" },
  { color: "#B87ED4", glow: "rgba(184,126,212,0.14)", border: "rgba(184,126,212,0.25)" },
];

const endorsements = [
  {
    id: 0,
    name: "Dr. Shirshendu Roy",
    designation: "Asst. Professor, Dayananda Sagar University · Founder & Editor, JEDSD",
    linkedin: "https://www.linkedin.com/in/dr-shirshendu-roy-32a1b321/",
    quote:
      "Suman single-handedly engineered the entire JEDSD platform. His technical ownership and ability to deliver a polished production-ready system as a freelancer was genuinely impressive.",
    image: "/image3.png",
    index: "01",
    autograph :"S. Roy"
  },
  {
    id: 1,
    name: "Dr. Sandip Mandal",
    designation: "HOD – CSE (IoT, Cyber Security & Blockchain), UEM & IEM",
    linkedin: "https://www.linkedin.com/in/dr-sandip-mandal/",
    quote:
      "He built multiple platforms that streamlined our academic operations — a rare blend of initiative and engineering maturity well beyond expectation.",
    image: "/image.png",
    index: "02",
    autograph: "S. Mandal"
  },
  {
    id: 2,
    name: "Prof. Avik Kr. Das",
    designation: "Researcher · Faculty CSE(IoT, CS, BT), IEM Kolkata",
    linkedin: "#",
    quote:
      "His ability to bridge cutting-edge AI and IoT concepts with real, deployable systems reflects a maturity well beyond his years.",
    image: "/image2.png",
    index: "03",
    autograph: "A. Das"
  },
];


/* ─── Single card ─── */
function Card({
  item,
  accent,
}: {
  item: (typeof endorsements)[0];
  accent: (typeof ACCENTS)[0];
}) {
  return (
    <div
      className="endo-card group relative flex flex-col"
      data-idx={item.id}
      style={{
        background: "linear-gradient(155deg,#0f0f1d 0%,#09090f 100%)",
        border: `1px solid ${accent.border}`,
        borderRadius: 20,
        padding: "28px 24px 24px",
        overflow: "hidden",
      }}
    >
      {/* hover glow blob */}
      <div
        className="pointer-events-none absolute -top-12 -left-12 w-48 h-48 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-700"
        style={{ background: accent.glow, filter: "blur(40px)" }}
      />

      {/* ── TOP ROW: avatar + index ── */}
      <div className="relative flex items-center justify-between mb-5">
        <div
          className="endo-avatar relative shrink-0"
          style={{
            width: 50, height: 50,
            borderRadius: "50%",
            overflow: "hidden",
            border: `2px solid ${accent.border}`,
            boxShadow: `0 0 0 4px ${accent.glow}`,
          }}
        >
          <Image
            src={item.image}
            alt={item.name}
            fill
            className="object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
          />
        </div>

        <span
          className="select-none leading-none"
          style={{
            fontFamily: "var(--font-syne,'Syne',sans-serif)",
            fontSize: 40,
            fontWeight: 800,
            color: accent.color,
            opacity: 0.1,
          }}
        >
          {item.index}
        </span>
      </div>

      {/* ── NAME ── */}
      <a
        href={item.linkedin}
        target="_blank"
        rel="noopener noreferrer"
        className="group/ln inline-block mb-0.5"
      >
        <span
          className="endo-name block text-[15px] font-bold leading-snug group-hover/ln:opacity-60 transition-opacity"
          style={{
            fontFamily: "var(--font-syne,'Syne',sans-serif)",
            color: "#DDD5C4",
          }}
        >
          {item.name}
        </span>
      </a>

      {/* ── AUTOGRAPH / SIGNATURE ── */}
      <h1 
        className="text-xs py-3 opacity-80 mb-2 font-[family-name:var(--font-rockybilly)] -rotate-6 relative z-10"
        style={{ color: accent.color }}
      >
        {item.autograph}
      </h1>

      {/* ── THIN RULE ── */}
      <div
        className="endo-rule mb-3"
        style={{
          height: 1,
          borderRadius: 1,
          background: `linear-gradient(90deg, ${accent.color} 0%, transparent 100%)`,
          opacity: 0.3,
          transformOrigin: "left",
        }}
      />

      {/* ── DESIGNATION ── */}
      <p
        className="endo-desig text-[9px] uppercase tracking-[0.28em] leading-relaxed mb-5"
        style={{
          fontFamily: "var(--font-syne,'Syne',sans-serif)",
          color: "#383852",
        }}
      >
        {item.designation}
      </p>

      {/* ── QUOTE ── */}
      <div className="relative flex-1">
        <span
          className="absolute -top-3 -left-1 select-none leading-none"
          style={{
            fontFamily: "Georgia, serif",
            fontSize: 48,
            color: accent.color,
            opacity: 0.15,
            lineHeight: 0.7,
          }}
        >
          &ldquo;
        </span>
        <p
          className="endo-quote relative pl-3 text-[12.5px] leading-[1.8] text-[#6e6e8a]"
          style={{ fontFamily: "var(--font-dm,'DM Sans',sans-serif)", fontWeight: 300 }}
        >
          {item.quote}
        </p>
      </div>

      {/* bottom accent bar on hover */}
      <div
        className="absolute bottom-0 left-0 right-0 h-0.5 scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left rounded-b-[20px]"
        style={{ background: `linear-gradient(90deg,${accent.color},transparent)` }}
      />
    </div>
  );
}

/* ─── Section ─── */
export default function Endorsements() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const ctx = gsap.context(() => {

        /* Header */
        gsap.timeline({ scrollTrigger: { trigger: ".endo-header", start: "top 88%" } })
          .fromTo(".endo-eyebrow-bar", { scaleX: 0 }, { scaleX: 1, duration: 0.7, ease: "expo.out", transformOrigin: "left" })
          .fromTo(".endo-h2",          { yPercent: 105, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 1.1, ease: "power4.out" }, "-=0.2")
          .fromTo(".endo-sub",         { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.8 }, "-=0.4");

        /* Cards stagger in */
        gsap.fromTo(
          ".endo-card",
          { y: 56, opacity: 0, scale: 0.96 },
          {
            y: 0, opacity: 1, scale: 1,
            duration: 0.9, ease: "power3.out", stagger: 0.15,
            scrollTrigger: { trigger: ".endo-row", start: "top 82%" },
          }
        );

        /* Per-card: avatar pop, sig draw, rule expand, quote fade */
        endorsements.forEach(({ id }) => {
          const card = containerRef.current?.querySelector(`[data-idx="${id}"]`);
          if (!card) return;
          const delay = id * 0.15;

          gsap.fromTo(card.querySelector(".endo-avatar"),
            { scale: 0.5, opacity: 0 },
            { scale: 1, opacity: 1, duration: 0.7, ease: "back.out(2.2)",
              scrollTrigger: { trigger: ".endo-row", start: "top 80%" }, delay });

          const path = card.querySelector<SVGPathElement>(`.sig-path-${id}`);
          if (path) {
            const len = path.getTotalLength?.() ?? 300;
            gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
            gsap.to(path, {
              strokeDashoffset: 0, duration: 2.2, ease: "power2.inOut",
              scrollTrigger: { trigger: ".endo-row", start: "top 76%" },
              delay: 0.4 + delay,
            });
          }

          gsap.fromTo(card.querySelector(".endo-rule"),
            { scaleX: 0, transformOrigin: "left" },
            { scaleX: 1, duration: 1, ease: "expo.out",
              scrollTrigger: { trigger: ".endo-row", start: "top 74%" },
              delay: 0.5 + delay });

          gsap.fromTo(card.querySelector(".endo-quote"),
            { opacity: 0, y: 12 },
            { opacity: 1, y: 0, duration: 0.9, ease: "power3.out",
              scrollTrigger: { trigger: ".endo-row", start: "top 70%" },
              delay: 0.65 + delay });
        });
      }, containerRef);

      return () => ctx.revert();
    },
    { scope: containerRef }
  );

  return (
    <section
      ref={containerRef}
      className="relative w-full bg-[#06060f] text-white overflow-hidden py-24 md:py-36"
    >
      {/* grain */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.032]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
          backgroundSize: "160px", 
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-10 lg:px-20">

     <div className="text-center flex flex-col items-center mb-16 md:mb-24">
  <div className="flex items-center gap-4 mb-6 justify-center">
    <div className="section-divider w-12 h-px bg-indigo-500 origin-left" />
    <span className="text-[10px] font-bold uppercase tracking-[0.5em] text-indigo-400 font-(family-name:--font-syne)">
      Chapter IV · Trusted Voices
    </span>
    <div className="section-divider w-12 h-px bg-indigo-500 origin-right" />
  </div>

  <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-white font-(family-name:--font-syne)">
    Recognition from{" "}
    <span className="text-zinc-500">
      Mentors & Leaders
    </span>
  </h2>

  <p className="mt-6 max-w-2xl text-sm md:text-base text-zinc-400 leading-relaxed font-(family-name:--font-dm)">
    Insights and endorsements from educators, mentors, and professionals who have
    witnessed my journey, leadership, and technical craftsmanship firsthand.
  </p>
</div>
        {/* CARDS ROW */}
        <div className="endo-row grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-6 items-stretch">
          {endorsements.map((item) => (
            <Card key={item.id} item={item} accent={ACCENTS[item.id]} />
          ))}
        </div>

      </div>
    </section>
  );
}