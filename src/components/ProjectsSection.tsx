"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { ExternalLink, ArrowUpRight, CheckCircle2 } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGithub } from "@fortawesome/free-brands-svg-icons";
import { FlickeringGrid } from "./ui/flickering-grid";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

const projects = [
  {
    title: "Nestiva",
    subtitle: "AI + Blockchain",
    description:
      "Next-Gen AI & Blockchain Real Estate Platform. Automating complex processes and making property valuation transparent.",
    techStack: ["Next.js", "Solidity", "Ethereum", "Google Earth Engine"],
    problem: "Transactions are plagued by slow manual processes and high fees.",
    solution:
      "An AI-driven valuation model combined with a smart contract registry.",
    impact: "Reduced processing time by 80%.",
    github: "https://github.com/SumanMishra2004/delhiAi",
    live: "https://delhi-ai.vercel.app/",
    image: "/project/nestiva.png",
    color: "from-indigo-500/20 to-transparent",
    accent: "text-indigo-400",
    bgAccent: "bg-indigo-500",
  },
  {
    title: "GeoAI Analytics API",
    subtitle: "Geospatial Intelligence",
    description:
      "FastAPI-powered geospatial analytics API delivering 15-year urban sprawl, AQI, rainfall, and predictive growth insights using Google Earth Engine.",
    techStack: ["FastAPI", "Google Earth Engine", "Python", "Vercel"],
    problem:
      "Property platforms lack environmental and geospatial intelligence for informed decision-making.",
    solution:
      "Built a scalable API endpoint that processes latitude/longitude inputs to fetch historical geospatial metrics and predictive analytics in real time.",
    impact:
      "Enabled automated location-based environmental and urban growth analysis for smart real estate applications.",
    github: "https://github.com/SumanMishra2004/spectron-backend-gee",
    live: "https://www.spectron-backend-gee.vercel.app",
    image: "/project/building.png",
    color: "from-emerald-500/20 to-transparent",
    accent: "text-emerald-400",
    bgAccent: "bg-emerald-500",
  },
  {
    title: "Academic Research Management",
    subtitle: "Institutional Management",
    description:
      "Full-stack academic tracking platform for managing research publications, intellectual property, grants, and professional development records with role-based analytics.",
    techStack: ["Next.js", "Prisma", "PostgreSQL", "Chart.js"],
    problem:
      "Educational institutions struggle to efficiently manage and visualize academic and research achievements across departments.",
    solution:
      "Developed a centralized dashboard with role-based access for students, faculty, and admins to manage publications, patents, grants, certifications, and institutional records.",
    impact:
      "Streamlined academic record management and enabled real-time analytics for institutional research and performance tracking.",
    live: "https://www.iedc.uem.edu.in",
    image: "/project/iedc.png",
    color: "from-violet-500/20 to-transparent",
    accent: "text-violet-400",
    bgAccent: "bg-violet-500",
  },
  {
    title: "SATYAMEBA Platform",
    subtitle: "HPC Management System",
    description:
      "Developed the complete software platform and official web infrastructure for SATYAMEBA, a high-performance supercomputing and AI acceleration research center.",
    techStack: ["Next.js", "TypeScript", "Prisma", "PostgreSQL"],
    problem:
      "Research labs require centralized digital infrastructure to showcase HPC capabilities, manage configurations, and streamline service accessibility.",
    solution:
      "Built a full-stack institutional platform to manage SATYAMEBA’s services, configurations, research information, and computing infrastructure through a scalable modern web architecture.",
    impact:
      "Established the digital presence and operational software ecosystem for one of UEM’s pioneering AI and supercomputing research initiatives.",
    live: "https://www.satyameba.uem.edu.in",
    image: "/project/satyameba.png",
    color: "from-cyan-500/20 to-transparent",
    accent: "text-cyan-400",
    bgAccent: "bg-cyan-500",
  },
  {
    title: "JEDSD Platform",
    subtitle: "Research Publication Portal",
    description:
      "Developed the complete digital platform for JEDSD, an open-access academic journal supporting global research publication in embedded and digital system design.",
    techStack: ["Next.js", "TypeScript", "Prisma", "PostgreSQL"],
    problem:
      "Academic institutions require modern digital platforms to streamline journal publication, peer review, and global research accessibility.",
    solution:
      "Built a scalable full-stack journal management platform enabling manuscript publication, research showcasing, and open-access academic dissemination.",
    impact:
      "Established the official online presence and publication ecosystem for JEDSD, empowering researchers worldwide to share innovative digital system research.",
    github: "#",
    live: "https://jedsd.com",
    image: "/project/jedsd.png",
    color: "from-blue-500/20 to-transparent",
    accent: "text-blue-400",
    bgAccent: "bg-blue-500",
  },
];

export default function ProjectsSection() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      // Reveal animation for each project block tied to scroll position
      const projectBlocks = gsap.utils.toArray(
        ".project-block",
      ) as HTMLElement[];

      projectBlocks.forEach((block) => {
        gsap.fromTo(
          block,
          {
            y: 200,
            opacity: 0,
          },
          {
            scrollTrigger: {
              trigger: block,
              start: "top 95%", // Animation starts when element top hits bottom of screen
              end: "top 50%", // Finishes when top hits middle
              scrub: 1, // Smooth 1s delay on tracking
            },
            y: 0,
            opacity: 1,
            ease: "power2.out",
          },
        );
      });
    },
    { scope: containerRef },
  );

  return (
    <section
      id="projects"
      ref={containerRef}
      className="relative w-full text-white py-16 overflow-clip"
    >
      <div className="hidden md:block absolute top-[-5%] left-[-4%] w-md h-112 z-0 opacity-80">
        <FlickeringGrid
          className="w-full h-full mask-[radial-gradient(circle,white,transparent_70%)]"
          squareSize={3}
          gridGap={5}
          color="#654587"
          maxOpacity={0.28}
        />
      </div>

      <div className="container mx-auto px-6 md:px-12 xl:px-20 relative z-10">
        {/* Header */}
        <div className="flex items-center gap-4 mb-10 md:mb-16 justify-center">
          <div className="section-divider w-12 h-px bg-indigo-500 origin-left" />
          <span className="text-[10px] font-bold uppercase tracking-[0.5em] text-indigo-400 font-(family-name:--font-syne)">
            Chapter II · Project Showcase
          </span>
          <div className="section-divider w-12 h-px bg-indigo-500 origin-right" />
        </div>

        {/* Alternating Projects Layout */}
        <div className="space-y-32 md:space-y-48">
          {projects.map((project, idx) => {
            const isEven = idx % 2 === 0;

            return (
              <div
                key={idx}
                className="project-block grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center"
              >
                <div className={`hidden md:block absolute ${isEven ? "-top-[25%] -left-[4%]" : "-bottom-[25%] -right-[4%]"} w-md h-112 z-0 `}>
                  <FlickeringGrid
                    className="w-full h-full mask-[radial-gradient(circle,white,transparent_70%)]"
                    squareSize={3}
                    gridGap={5}
                    color= "#655732"
                    maxOpacity={0.75}
                  />
                </div>
                {/* Text Content */}
                <div
                  className={`flex flex-col justify-center ${!isEven ? "lg:order-2" : ""}`}
                >
                  <div className="flex items-center gap-4 mb-6">
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center bg-white/5 border border-white/10 ${project.accent}`}
                    >
                      <span className="font-mono text-xs font-bold">
                        {idx + 1}
                      </span>
                    </div>
                    <div className="h-[1px] w-12 bg-white/10" />
                    <span
                      className={`${project.accent} text-xs font-bold tracking-widest uppercase`}
                    >
                      {project.subtitle}
                    </span>
                  </div>

                  <h3 className="text-3xl md:text-5xl font-bold tracking-tight font-[family-name:var(--font-syne)] mb-6">
                    {project.title}
                  </h3>

                  <p className="text-zinc-400 text-lg font-light leading-relaxed mb-8">
                    {project.description}
                  </p>

                  {/* Problem & Solution Mini-blocks */}
                  <div className="space-y-5 mb-10 pb-8 border-b border-white/5">
                    <div>
                      <h4 className="text-sm font-semibold text-white mb-2">
                        The Challenge
                      </h4>
                      <p className="text-sm text-zinc-500 leading-relaxed">
                        {project.problem}
                      </p>
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-white mb-2">
                        The Solution & Impact
                      </h4>
                      <p className="text-sm text-zinc-500 leading-relaxed">
                        {project.solution} <br />
                        <span className="text-emerald-400/90 font-medium  mt-1 flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4" /> {project.impact}
                        </span>
                      </p>
                    </div>
                  </div>

                  {/* Interaction & Tech */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                    <div className="flex items-center gap-4">
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noreferrer"
                        className="group flex items-center justify-center w-12 h-12 rounded-full bg-white text-black hover:scale-110 transition-transform"
                      >
                        <ArrowUpRight className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                      </a>
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noreferrer"
                        className="group flex items-center gap-2 text-sm font-semibold text-zinc-300 hover:text-white transition-colors"
                      >
                        <FontAwesomeIcon
                          icon={faGithub}
                          className="w-5 h-5 group-hover:scale-110 transition-transform"
                        />
                        View Code
                      </a>
                    </div>

                    <div className="flex gap-2 flex-wrap">
                      {project.techStack.map((tech) => (
                        <span
                          key={tech}
                          className={`text-[10px] uppercase font-bold tracking-wider px-3 py-1.5 rounded-full bg-white/5 text-zinc-300 border border-white/5 group-hover:border-white/20 transition-colors`}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Project Image */}
                <div className={`relative ${!isEven ? "lg:order-1" : ""}`}>
                  <div className="group relative w-full aspect-[4/3] rounded-2xl overflow-hidden border border-white/10 bg-zinc-900 shadow-2xl">
                    <div
                      className={`absolute inset-0 bg-gradient-to-tr ${project.color} opacity-40 mix-blend-screen pointer-events-none transition-opacity duration-700 group-hover:opacity-20 z-10`}
                    />
                    <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-700 z-10" />
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      className="object-cover object-center group-hover:scale-105 transition-transform duration-[1.5s] ease-[cubic-bezier(0.25,0.46,0.45,0.94)]"
                    />
                  </div>

                  {/* Subtle connection line to timeline */}
                  <div
                    className={`hidden lg:block absolute top-1/2 -translate-y-1/2 w-12 h-[1px] bg-white/10 ${!isEven ? "-right-12" : "-left-12"}`}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
