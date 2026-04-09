"use client";

import { FlickeringGrid } from "@/components/ui/flickering-grid";
import { NumberTicker } from "@/components/ui/number-ticker";

import Image from "next/image";
import localFont from "next/font/local";
import { Syne, DM_Sans } from "next/font/google";
import {
  CalendarClock,
  ArrowRight,
  Sparkles,
  Cpu,
  Trophy,
  Download,
  DownloadCloud,
  Mail,
} from "lucide-react";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Lenis from "lenis";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGithub, faLinkedinIn } from "@fortawesome/free-brands-svg-icons";
import ProjectsSection from "@/components/ProjectsSection";
import SkillTreeSection from "@/components/skills";
import Endorsements from "@/components/Endorsements";
import Footer from "@/components/Footer";

// ── FONTS ──
const syne = Syne({
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
  variable: "--font-syne",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-dm",
});

const valonik = localFont({
  src: "../../public/font/valonik.otf",
  variable: "--font-valonik",
});

const velonikRegular = localFont({
  src: "../../public/font/ValonikRegular.otf",
  variable: "--font-velonik-regular",
});

const rockybilly = localFont({
  src: "../../public/font/Rockybilly.ttf",
  variable: "--font-rockybilly",
});

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

const achievements = [
  {
    year: "2026",
    title: "National Finalist – India Innovates",
    desc: "Selected among the top 250 teams nationwide from over 1.4 million registrations to present 'NESTIVA' at the Grand Finale held at Bharat Mandapam, New Delhi. Showcased our deep learning-based real estate prediction platform before national-level judges.",
    image: "/indiaInno.jpeg",
    icon: <Trophy className="w-5 h-5 text-yellow-400" />,
    accent: "#f59e0b",
    tag: "Finalist",
  },
  {
    year: "2026",
    title: "1st Prize – BuildCon Expo",
    desc: "Secured 1st Prize at BuildCon Project Expo & Startup Pitch, UEM Kolkata, for presenting an intelligent property listing and decision-support platform that enhances traditional real-estate experiences.",
    image: "/buildcon.jpeg",
    icon: <Trophy className="w-5 h-5 text-yellow-400" />,
    accent: "#f59e0b",
    tag: "Winner",
  },
  {
    year: "2025",
    title: "SATYAMEBA HPC Contributor",
    desc: "Contributed to the development and maintenance of software infrastructure for SATYAMEBA, a 978 TFLOPS AI supercomputing architecture supporting advanced research in AI, medical imaging, quantum computing, and multi-GPU acceleration.",
    image: "/satyameba.jpeg",
    icon: <Cpu className="w-5 h-5 text-cyan-400" />,
    accent: "#06b6d4",
    tag: "Research",
  },
  {
    year: "2025",
    title: "1st Prize – DriveBlaze Hackathon",
    desc: "Won 1st Prize at the 30-hour DriveBlaze Hackathon by developing an AI-powered real estate platform featuring urban sprawl analytics, predictive growth insights, AQI analysis, and intelligent property pricing support for buyers and brokers.",
    image: "/driveblaze.jpeg",
    icon: <Trophy className="w-5 h-5 text-yellow-400" />,
    accent: "#f59e0b",
    tag: "Winner",
  },
  {
    year: "2025",
    title: "CalcuttaHacks Finalist",
    desc: "Built a data-driven real estate platform inspired by Housing.com, integrating geospatial analytics, urban sprawl prediction, AQI, LST, and infrastructure insights to enhance transparent property valuation and decision-making.",
    image: "/calcuttaHacks.jpeg",
    icon: <Trophy className="w-5 h-5 text-yellow-400" />,
    accent: "#f59e0b",
    tag: "Hackathon",
  },
];

// ── MARQUEE WORDS ──
const marqueeWords = [
  "Developer",
  "Designer",
  "Freelancer",
  "AI Builder",
  "Problem Solver",
  "Creator",
];

export default function Home() {
  const mainRef = useRef<HTMLElement>(null);
  const loaderRef = useRef<HTMLDivElement>(null);
  const loaderBgRef = useRef<HTMLDivElement>(null);
  const loaderTextRef = useRef<HTMLDivElement>(null);
  const loaderLineRef = useRef<HTMLDivElement>(null);

  const imageRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLButtonElement>(null);
  const heroContentRef = useRef<HTMLDivElement>(null);

  const aboutSectionRef = useRef<HTMLElement>(null);
  const aboutTextRef = useRef<HTMLDivElement>(null);
  const sliderRef = useRef<HTMLDivElement>(null);
  const marqueeRef = useRef<HTMLDivElement>(null);

  // ── LENIS SMOOTH SCROLLING ──
  useEffect(() => {
    const lenis = new Lenis();

    lenis.on("scroll", ScrollTrigger.update);

    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });

    gsap.ticker.lagSmoothing(0);

    const refreshId = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 1000);

    return () => {
      clearTimeout(refreshId);
      lenis.destroy();
    };
  }, []);

  // ── SEAMLESS LOADER → HERO TRANSITION ──
  useEffect(() => {
    const ctx = gsap.context(() => {
      // Hide main content initially
      gsap.set(heroContentRef.current, { opacity: 0 });
      gsap.set(imageRef.current, { opacity: 0, x: 80 });

      // Loader entrance
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      // 1. Loader bar swipe reveal
      tl.set(loaderTextRef.current, { opacity: 0, y: 20 })
        .to(loaderTextRef.current, {
          opacity: 1,
          y: 0,
          duration: 0.5,
          delay: 0.1,
        })
        .to(
          loaderLineRef.current,
          { scaleX: 1, duration: 1.2, ease: "power2.inOut" },
          "<0.3",
        )
        // Hold briefly
        .to({}, { duration: 0.15 })
        // 2. Loader wipe up — bg and text exit simultaneously
        .to(loaderBgRef.current, {
          yPercent: -100,
          duration: 0.9,
          ease: "power4.inOut",
        })
        .to(
          loaderTextRef.current,
          {
            yPercent: -120,
            opacity: 0,
            duration: 0.55,
            ease: "power3.in",
          },
          "<",
        )
        // 3. Immediately as loader exits, hero content pours in
        .set(loaderRef.current, { display: "none" }, ">")
        // Hero content reveal — starts while loader is still moving
        .to(heroContentRef.current, { opacity: 1, duration: 0.01 }, "<-0.45")
        .fromTo(
          headlineRef.current?.querySelectorAll(".hl") ?? [],
          { opacity: 0, y: 60, skewY: 4 },
          {
            opacity: 1,
            y: 0,
            skewY: 0,
            duration: 0.7,
            stagger: 0.1,
            ease: "power3.out",
          },
          "<0.05",
        )
        .fromTo(
          subRef.current,
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.5 },
          "-=0.4",
        )
        .fromTo(
          statsRef.current?.querySelectorAll(".stat-item") ?? [],
          { opacity: 0, y: 30, scale: 0.92 },
          { opacity: 1, y: 0, scale: 1, duration: 0.5, stagger: 0.08 },
          "-=0.3",
        )
        .fromTo(
          ctaRef.current,
          { opacity: 0, scale: 0.8 },
          { opacity: 1, scale: 1, duration: 0.45, ease: "back.out(2)" },
          "-=0.3",
        )
        .to(
          imageRef.current,
          { opacity: 1, x: 0, duration: 1.0, ease: "power4.out" },
          "<-0.6",
        );

      // Parallax on scroll
      gsap.to(imageRef.current, {
        y: 60,
        scrollTrigger: {
          trigger: mainRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 1.5,
        },
      });
      gsap.to(headlineRef.current, {
        y: -50,
        opacity: 0,
        scrollTrigger: {
          trigger: mainRef.current,
          start: "20% top",
          end: "70% top",
          scrub: 1,
        },
      });
    }, mainRef);
    return () => ctx.revert();
  }, []);

  // ── MARQUEE LOOP ──
  useGSAP(() => {
    if (!marqueeRef.current) return;

    const tl = gsap.to(marqueeRef.current, {
      xPercent: -50,
      duration: 25,
      ease: "none",
      repeat: -1,
    });

    ScrollTrigger.create({
      trigger: document.documentElement,
      start: 0,
      end: "max",
      onUpdate: (self) => {
        const velocity = self.getVelocity();
        const baseSpeed = 1;
        const scrollSpeed = baseSpeed + Math.abs(velocity / 150);
        const direction = velocity > 0 ? 1 : -1;

        gsap.to(tl, {
          timeScale: scrollSpeed * direction,
          duration: 0.2,
          overwrite: true,
          onComplete: () => {
            gsap.to(tl, { timeScale: 1, duration: 0.4, overwrite: true });
          },
        });
      },
    });
  }, []);

  // ── ABOUT + MILESTONES ANIMATIONS ──
  useGSAP(
    () => {
      // Char-by-char text reveal
      const chars = aboutTextRef.current?.querySelectorAll(".char");
      if (chars) {
        gsap.fromTo(
          chars,
          { color: "#1c1c28", opacity: 0.3 },
          {
            color: "#f4f4f5",
            opacity: 1,
            stagger: 0.2, // increased stagger for more distinct effect
            ease: "none",
            scrollTrigger: {
              trigger: aboutTextRef.current,
              start: "top 80%",
              end: "bottom 40%",
              scrub: true,
            },
          },
        );
      }

      // Stats reveal
      gsap.fromTo(
        ".about-stat",
        { opacity: 0, scale: 0.75, y: 40 },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          stagger: 0.12,
          duration: 0.9,
          ease: "back.out(1.6)",
          scrollTrigger: { trigger: ".stats-container", start: "top 85%" },
        },
      );

      // Divider lines
      gsap.fromTo(
        ".section-divider",
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 1.2,
          ease: "power3.out",
          scrollTrigger: { trigger: ".section-divider", start: "top 90%" },
        },
      );
    },
    { scope: aboutSectionRef },
  );

  // ── HORIZONTAL ACHIEVEMENTS SLIDER ──
  useGSAP(
    () => {
      const slider = sliderRef.current;
      if (!slider) return;
      const panels = gsap.utils.toArray<HTMLElement>(".achievement-panel");
      const horizontalTween = gsap.to(panels, {
        xPercent: -100 * (panels.length - 1),
        ease: "none",
        scrollTrigger: {
          trigger: slider,
          pin: true,
          scrub: 1,
          snap: 1 / (panels.length - 1),
          // Reverted to match the exact spacing of the panels so the 5th isn't cut off or out of sync
          end: () => "+=" + slider.offsetWidth * (panels.length - 1),
        },
      });

      // Per-panel content reveal on scroll progress
      panels.forEach((panel) => {
        gsap.fromTo(
          panel.querySelector(".panel-content"),
          { opacity: 0, y: 10 },
          {
            opacity: 1,
            y: 0,
            duration: 0.2,
            ease: "power3.out",
            scrollTrigger: {
              trigger: panel,
              containerAnimation: horizontalTween,
              start: "left center",
            },
          },
        );
      });
    },
    { scope: sliderRef },
  );

  const handleCtaEnter = () =>
    gsap.to(ctaRef.current, {
      scale: 1.05,
      duration: 0.2,
      ease: "back.out(2)",
    });
  const handleCtaLeave = () =>
    gsap.to(ctaRef.current, { scale: 1, duration: 0.25, ease: "power2.out" });

  const proText =
    "Hi, I'm a passionate developer building amazing experiences. I love crafting interfaces that feel great and function perfectly. Let's create something awesome together.";

  return (
    <div
      className={`${velonikRegular.variable} ${valonik.variable} ${syne.variable} ${dmSans.variable} ${rockybilly.variable}`}
    >
      {/* ════ LOADER ════ */}
      <div
        ref={loaderRef}
        className="fixed inset-0 z-200 pointer-events-none overflow-hidden"
      >
        <div
          ref={loaderBgRef}
          className="absolute inset-0 bg-[#080810] flex flex-col items-center justify-center gap-6"
        >
          {/* Decorative corner marks */}
          <div className="absolute top-8 left-8 w-8 h-8 border-t-2 border-l-2 border-indigo-500/40" />
          <div className="absolute top-8 right-8 w-8 h-8 border-t-2 border-r-2 border-indigo-500/40" />
          <div className="absolute bottom-8 left-8 w-8 h-8 border-b-2 border-l-2 border-indigo-500/40" />
          <div className="absolute bottom-8 right-8 w-8 h-8 border-b-2 border-r-2 border-indigo-500/40" />

          <div ref={loaderTextRef} className="flex flex-col items-center gap-5">
            <div className="text-[10px] uppercase tracking-[0.5em] text-indigo-400/60 font-(family-name:--font-syne)">
              Portfolio
            </div>
            <div className="text-6xl  text-white tracking-wide font-(family-name:--font-rockybilly) leading-none">
              Suman.
            </div>
            {/* Progress line */}
            <div className="w-48 sm:w-64 h-px bg-white/10 overflow-hidden mt-4">
              <div
                ref={loaderLineRef}
                className="h-full bg-linear-to-r from-indigo-500 to-purple-500 origin-left"
                style={{ transform: "scaleX(0)" }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* ════ HERO ════ */}
      <main
        ref={mainRef}
        className={`relative w-full h-screen overflow-hidden bg-[#080810] text-white ${velonikRegular.variable} ${valonik.variable} ${syne.variable}`}
      >
        {/* Grid bg */}
        <div className="absolute inset-0 z-0">
          <FlickeringGrid
            className="w-full h-full md:hidden"
            squareSize={3}
            gridGap={5}
            color="#6366f1"
            maxOpacity={0.2}
            flickerChance={0.12}
          />
        </div>

        {/* Desktop grid clusters */}
        <div className="hidden md:block absolute top-[-5%] left-[-4%] w-md h-112 z-0 opacity-80">
          <FlickeringGrid
            className="w-full h-full mask-[radial-gradient(circle,white,transparent_70%)]"
            squareSize={3}
            gridGap={5}
            color="#6366f1"
            maxOpacity={0.28}
          />
        </div>
        <div className="hidden md:block absolute top-[-5%] right-[-4%] w-md h-112 z-0 opacity-80">
          <FlickeringGrid
            className="w-full h-full mask-[radial-gradient(circle,white,transparent_70%)]"
            squareSize={3}
            gridGap={5}
            color="#6066f1"
            maxOpacity={0.28}
          />
        </div>
        <div className="hidden md:block absolute top-[10%] left-[28%] w-104 h-128 z-0">
          <FlickeringGrid
            className="w-full h-full mask-[radial-gradient(circle,white,transparent_80%)]"
            squareSize={4}
            gridGap={6}
            color="#818cf8"
            maxOpacity={0.35}
            flickerChance={0.18}
          />
        </div>
        <div className="hidden md:block absolute bottom-[-25%] left-[2%] w-104 h-104 z-0">
          <FlickeringGrid
            className="w-full h-full mask-[radial-gradient(circle,white,transparent_90%)]"
            squareSize={3}
            gridGap={6}
            color="#e8b015"
            maxOpacity={0.25}
          />
        </div>

        {/* Right ambient glow */}
        <div
          className="hidden md:block absolute -right-10 top-0 h-full pointer-events-none z-3"
          style={{
            width: "50vw",
            background: `radial-gradient(ellipse 55% 75% at 88% 50%, rgba(99,102,241,0.28) 0%, rgba(99,102,241,0.1) 40%, transparent 100%)`,
          }}
        />

        {/* Hero image */}
        <div
          ref={imageRef}
          className="hidden md:block absolute bottom-0 right-0 z-10 pointer-events-none"
        >
          <Image
            src="/myp.png"
            alt="Suman Mishra"
            width={5000}
            height={5000}
            className="h-[88vh] lg:h-[95vh] w-auto object-cover object-top mix-blend-screen"
            priority
          />
          {/* Bottom-to-top gradient over the image */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#080810] to-transparent pointer-events-none w-full" />
        </div>

        {/* ── Hero Content ── */}
        <div
          ref={heroContentRef}
          className="relative z-20 flex flex-col h-full px-5 sm:px-8 md:px-14 lg:px-20 justify-center select-none"
        >
          {/* Eyebrow */}
          <div className="flex items-center gap-3 mb-6 md:mb-8">
            <div className="w-6 h-[1px] bg-indigo-500" />
            <span className="text-[10px] md:text-xs uppercase tracking-[0.4em] text-indigo-400 font-(family-name:--font-syne)">
              Full Stack Developer
            </span>
          </div>

          <h1
            ref={headlineRef}
            className="font-bold uppercase leading-[0.92] tracking-tight"
            style={{
              fontFamily: "var(--font-velonik-regular)",
              fontSize: "clamp(3rem, 8.5vw, 7.5rem)",
            }}
          >
            <span className="hl block overflow-hidden">
              <span className="block">It&apos;s Me</span>
            </span>
            <span className="hl block overflow-hidden">
              <span className="block text-indigo-400">Suman</span>
            </span>
            <span className="hl block overflow-hidden">
              <span className="block text-indigo-400">Mishra</span>
            </span>
          </h1>

          <p
            ref={subRef}
            className="mt-5 md:mt-7 max-w-[90%] sm:max-w-xs md:max-w-sm lg:max-w-lg text-white/50 text-sm sm:text-base leading-relaxed font-(family-name:--font-syne) font-light"
          >
            Artificial Intelligence · Software Development · Full Stack ·
            Freelancing
          </p>

          {/* Social Icons Right Side Vertical */}
          <div className="hidden md:flex absolute right-10 top-1/2 -translate-y-1/2 flex-col gap-6 z-30">
            <a
              href="https://github.com/SumanMishra2004"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-white/5 border border-white/10 rounded-full hover:bg-white/10 hover:border-white/20 transition-all duration-300 hover:scale-110 group text-white/70 hover:text-white"
            >
              <FontAwesomeIcon
                icon={faGithub}
                className="w-5 h-5 group-hover:text-indigo-400 transition-colors"
              />
            </a>
            <a
              href="https://www.linkedin.com/in/sumanmishra2004"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-white/5 border border-white/10 rounded-full hover:bg-white/10 hover:border-white/20 transition-all duration-300 hover:scale-110 group text-white/70 hover:text-white"
            >
              <FontAwesomeIcon
                icon={faLinkedinIn}
                className="w-5 h-5 group-hover:text-indigo-400 transition-colors"
              />
            </a>
            <a
              href="mailto:suman132j@gmail.com"
              className="p-3 bg-white/5 border border-white/10 rounded-full hover:bg-white/10 hover:border-white/20 transition-all duration-300 hover:scale-110 group text-white/70 hover:text-white"
            >
              <Mail className="w-5 h-5 group-hover:text-indigo-400 transition-colors" />
            </a>
          </div>

          {/* Bottom bar */}
          <div className="absolute bottom-2 sm:bottom-10 left-5 sm:left-8 md:left-14 lg:left-20 right-4 flex flex-col sm:flex-row items-start sm:items-end justify-between gap-5 sm:gap-0 pointer-events-auto">
            <div
              ref={statsRef}
              className="flex items-end gap-8 sm:gap-12 lg:gap-16 flex-wrap"
            >
              {[
                { value: 15, label: "Projects Done" },
                { value: 5, label: "Deployed Sites" },
                { value: 7, label: "Competitions Won" },
              ].map(({ value, label }) => (
                <div key={label} className="stat-item flex flex-col">
                  <span
                    className="font-bold text-white flex items-baseline gap-0.5 font-(family-name:--font-syne) tracking-tight"
                    style={{ fontSize: "clamp(1.6rem, 3vw, 2.6rem)" }}
                  >
                    <NumberTicker
                      delay={1.5}
                      value={value}
                      className="text-white"
                    />
                    <span className="text-indigo-400">+</span>
                  </span>
                  <span className="text-white/35 text-[10px] sm:text-[11px] tracking-[0.2em] mt-1 uppercase font-(family-name:--font-syne)">
                    {label}
                  </span>
                </div>
              ))}
            </div>
            <a href="/myresume.pdf" target="_blank" rel="noopener noreferrer">
              <button
                ref={ctaRef}
                onMouseEnter={handleCtaEnter}
                onMouseLeave={handleCtaLeave}
                className="group flex items-center gap-3 bg-indigo-600 hover:bg-indigo-500 transition-colors rounded-full px-5 sm:px-7 py-3.5 sm:py-4 text-white text-sm font-medium shadow-[0_0_30px_rgba(99,102,241,0.4)] hover:shadow-[0_0_40px_rgba(99,102,241,0.6)] md:mr-36 lg:mr-52 xl:mr-64 cursor-pointer"
              >
                <DownloadCloud className="w-4 h-4 shrink-0" />
                <span className="whitespace-nowrap font-(family-name:--font-syne)">
                  My Resume
                </span>
                <ArrowRight className="w-3.5 h-3.5 opacity-0 -ml-1 group-hover:opacity-100 group-hover:ml-0 transition-all duration-200" />
              </button>
            </a>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 hidden md:flex flex-col items-center gap-2 opacity-30">
          <div className="w-px h-8 bg-white/40 animate-pulse" />
          <span className="text-[9px] tracking-[0.3em] text-white/50 uppercase">
            Scroll
          </span>
        </div>
      </main>

      {/* ════ STORY SECTIONS ════ */}
      <div
        className={`relative text-white overflow-clip ${syne.variable} ${dmSans.variable}`}
        style={{ background: "#080810" }}
      >
        {/* Ambient grids */}
        <div className="hidden md:block absolute top-0 left-0 w-md h-112 pointer-events-none">
          <FlickeringGrid
            className="w-full h-full mask-[radial-gradient(circle,white,transparent_70%)]"
            squareSize={3}
            gridGap={6}
            color="#e8b015"
            maxOpacity={0.22}
          />
        </div>
        <div className="hidden md:block absolute top-20 right-0 w-md h-112 pointer-events-none">
          <FlickeringGrid
            className="w-full h-full mask-[radial-gradient(circle,white,transparent_70%)]"
            squareSize={3}
            gridGap={6}
            color="#6366f1"
            maxOpacity={0.22}
          />
        </div>

        {/* ── MARQUEE TRANSITION BAND ── */}
        <div className="relative z-10 overflow-hidden border-y border-white/5 py-4 bg-white/2 backdrop-blur-sm flex">
          <div
            ref={marqueeRef}
            className="flex w-max whitespace-nowrap will-change-transform"
          >
            {[...Array(2)].map((_, arrIdx) => (
              <div key={arrIdx} className="flex shrink-0 gap-10 px-5">
                {[
                  ...marqueeWords,
                  ...marqueeWords,
                  ...marqueeWords,
                  ...marqueeWords,
                ].map((word, i) => (
                  <span
                    key={i}
                    className="marquee-item inline-flex items-center gap-4 text-sm tracking-[0.3em] uppercase text-white/20 font-(family-name:--font-syne) pl-5"
                  >
                    {word}
                    <span className="w-1 h-1 rounded-full bg-indigo-500/60" />
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* ── CHAPTER I: PROLOGUE ── */}
        <section
          id="about"
          ref={aboutSectionRef}
          className="min-h-screen py-20 flex flex-col items-center justify-center relative z-10"
        >
          <div className="container mx-auto px-5 sm:px-8 flex flex-col items-center text-center max-w-5xl">
            {/* Chapter label */}
            <div className="flex items-center gap-4 mb-10 md:mb-16">
              <div className="section-divider w-12 h-px bg-indigo-500 origin-left" />
              <span className="text-[10px] font-bold uppercase tracking-[0.5em] text-indigo-400 font-(family-name:--font-syne)">
                Chapter I · The Prologue
              </span>
              <div className="section-divider w-12 h-px bg-indigo-500 origin-right" />
            </div>

            {/* Large animated text */}
            <div
              ref={aboutTextRef}
              className="text-3xl sm:text-5xl md:text-6xl font-semibold leading-[1.18] tracking-tight font-(family-name:--font-syne) max-w-4xl"
            >
              {proText.split(" ").map((word, wIdx) => (
                <span key={wIdx} className="inline-block mr-[0.25em]">
                  {word.split("").map((char, cIdx) => (
                    <span key={cIdx} className="char text-[#1c1c28]/30">
                      {char}
                    </span>
                  ))}
                </span>
              ))}
            </div>
          </div>
        </section>
        <div className="flex items-center gap-4 mb-10 md:mb-16 justify-center">
          <div className="section-divider w-12 h-px bg-indigo-500 origin-left" />
          <span className="text-[10px] font-bold uppercase tracking-[0.5em] text-indigo-400 font-(family-name:--font-syne)">
            Chapter I · Milestones
          </span>
          <div className="section-divider w-12 h-px bg-indigo-500 origin-right" />
        </div>

        {/* ── CHAPTER I: HORIZONTAL MILESTONES ── */}
        <section
          ref={sliderRef}
          className="h-screen flex items-center overflow-hidden relative"
          style={{ background: "#080810" }}
        >
          {/* Progress dots */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30 flex gap-2">
            {achievements.map((_, i) => (
              <div key={i} className="w-1 h-1 rounded-full bg-white/20" />
            ))}
          </div>

          <div
            className="flex h-full"
            style={{ width: `${achievements.length * 100}vw` }}
          >
            {achievements.map((item, idx) => (
              <div
                key={idx}
                className="achievement-panel w-screen shrink-0 h-full flex items-center justify-center px-5 md:px-20 relative overflow-hidden"
              >
                <div className="hidden md:block absolute top-[15%] left-[-4%] w-md h-112 z-0 opacity-80">
                  <FlickeringGrid
                    className="w-full h-full mask-[radial-gradient(circle,white,transparent_70%)]"
                    squareSize={3}
                    gridGap={5}
                    color={item.accent}
                    maxOpacity={0.28}
                  />
                </div>
                {/* Giant year watermark */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none">
                  <span
                    className="font-black text-white/2.5 font-(family-name:--font-syne) leading-none"
                    style={{
                      fontSize:
                        item.year === "Ongoing"
                          ? "clamp(5rem,16vw,11rem)"
                          : "clamp(9rem,22vw,22rem)",
                    }}
                  >
                    {item.year}
                  </span>
                </div>

                {/* Subtle accent glow */}
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background: `radial-gradient(ellipse 50% 60% at 65% 50%, ${item.accent}12 0%, transparent 70%)`,
                  }}
                />

                <div className="panel-content relative z-10 max-w-6xl w-full grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 items-center mt-14 md:mt-0">
                  {/* LEFT: Text */}
                  <div className="flex flex-col items-center text-center md:items-start md:text-left gap-5 md:gap-7 order-2 md:order-1">
                    {/* Tag pill */}
                    <div className="flex items-center gap-3">
                      <span
                        className="px-3 py-1 rounded-full text-[10px] uppercase tracking-[0.4em] border font-[family-name:var(--font-syne)]"
                        style={{
                          borderColor: `${item.accent}40`,
                          color: item.accent,
                          background: `${item.accent}10`,
                        }}
                      >
                        {item.tag}
                      </span>
                    </div>

                    <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight font-[family-name:var(--font-syne)]">
                      {item.title}
                    </h2>

                    <p className="text-zinc-500 text-base md:text-lg leading-relaxed max-w-md font-[family-name:var(--font-dm)]">
                      {item.desc}
                    </p>

                    <div className="flex items-center gap-4 pt-1">
                      <div
                        className="w-8 h-[1px]"
                        style={{ background: item.accent }}
                      />
                      <span className="text-zinc-600 uppercase tracking-[0.35em] text-xs font-[family-name:var(--font-syne)]">
                        {item.year}
                      </span>
                    </div>
                  </div>

                  {/* RIGHT: Image card */}
                  <div className="relative flex justify-center order-1 md:order-2 w-full">
                    <div
                      className="relative w-full max-w-[320px] sm:max-w-sm md:max-w-none h-[400px] sm:h-[450px] md:h-[85vh] rounded-2xl md:rounded-3xl overflow-hidden group"
                      style={{ boxShadow: `0 0 60px ${item.accent}20` }}
                    >
                      {/* Border */}
                      <div className="absolute inset-0 rounded-2xl md:rounded-3xl border border-white/8 z-10 pointer-events-none" />

                      <Image
                        src={item.image}
                        alt={item.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-700"
                      />

                      {/* Gradient overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-[#080810]/60 via-transparent to-transparent" />

                      {/* Icon badge */}
                      <div
                        className="absolute top-4 right-4 md:top-5 md:right-5 p-3 rounded-xl backdrop-blur-xl border z-20"
                        style={{
                          background: `${item.accent}15`,
                          borderColor: `${item.accent}30`,
                        }}
                      >
                        {item.icon}
                      </div>

                      {/* Bottom label */}
                      <div className="absolute bottom-4 left-4 right-4 z-20 flex items-end justify-between">
                        <span className="text-xs text-white/40 font-[family-name:var(--font-syne)] tracking-widest uppercase">
                          {item.year}
                        </span>
                        <span
                          className="text-xs font-bold tracking-wider uppercase font-[family-name:var(--font-syne)]"
                          style={{ color: item.accent }}
                        >
                          {idx + 1} / {achievements.length}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── CTA BAND ── */}
        {/* <section className="relative z-20 py-20 flex items-center justify-center border-t border-white/5">
          <a
            href="/achievement"
            className="group px-8 py-5 bg-indigo-600 hover:bg-indigo-500 transition-all font-bold text-white rounded-full font-[family-name:var(--font-syne)] shadow-[0_0_30px_rgba(99,102,241,0.35)] hover:shadow-[0_0_50px_rgba(99,102,241,0.55)] flex items-center gap-3 text-base md:text-lg transform hover:-translate-y-1"
          >
            <Sparkles className="w-4 h-4 opacity-70" />
            <span>View All Achievements</span>
            <ArrowRight className="w-4 h-4 translate-x-0 group-hover:translate-x-1 transition-transform duration-200" />
          </a>
        </section> */}

        <ProjectsSection />
      </div>

      {/* ── SKILLS SECTION ── */}
      <section
        className={`relative w-full py-24 text-white overflow-clip flex flex-col items-center border-t border-white/5 ${syne.variable} ${dmSans.variable}`}
        style={{ background: "#080810" }}
      >
        <div className="text-center z-10 mb-14 flex flex-col items-center px-4">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-6 h-[1px] bg-cyan-500/60" />
            <span className="text-[10px] font-bold tracking-[0.5em] text-cyan-400 uppercase font-[family-name:var(--font-syne)]">
              CHAPTER III : Technical Arsenal
            </span>
            <div className="w-6 h-[1px] bg-cyan-500/60" />
          </div>
          <h2 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-5 font-[family-name:var(--font-syne)]">
            My{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-indigo-400">
              Skill Graph
            </span>
          </h2>
          <p className="text-zinc-500 max-w-lg mx-auto text-base md:text-lg leading-relaxed font-[family-name:var(--font-dm)]">
            A visual map of languages, frameworks, tools, and architectural
            concepts — the full picture of what I bring to every project.
          </p>
        </div>

        <div className="w-full relative max-w-7xl mx-auto">
          <SkillTreeSection />
        </div>
      </section>

      {/* ── PROFESSIONAL ENDORSEMENTS ── */}
      <Endorsements />

      {/* ── FOOTER ── */}
      <Footer />
    </div>
  );
}
