"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Bolt,
  Clock,
  FileText,
  Layers,
  Rocket,
  ShieldCheck,
  Sparkles,
  Users,
  Zap,
} from "lucide-react";

import type { PortfolioProject, ImpactIconKey } from "@/data/systems";
import type { SystemImage } from "@/data/systems";
import { Lightbox } from "@/components/Lightbox";
import { StatGraphic } from "@/components/StatGraphic";
import { cn } from "@/lib/cn";

function encodedSrc(path: string) {
  return encodeURI(path);
}

function iconForImpact(key: ImpactIconKey) {
  switch (key) {
    case "timer":
      return <Zap size={18} />;
    case "shield":
      return <ShieldCheck size={18} />;
    case "users":
      return <Users size={18} />;
    case "clock":
      return <Clock size={18} />;
    case "bolt":
      return <Bolt size={18} />;
    case "layers":
      return <Layers size={18} />;
    case "file":
      return <FileText size={18} />;
    case "rocket":
      return <Rocket size={18} />;
    case "sparkles":
      return <Sparkles size={18} />;
    case "repeat":
      return (
        <svg
          viewBox="0 0 24 24"
          width="18"
          height="18"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="text-neonBlue"
          aria-hidden
        >
          <path
            d="M12 6V3L8 7l4 4V8c2.76 0 5 2.24 5 5a5 5 0 1 1-9.33-2.48"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    default:
      return <Zap size={18} />;
  }
}

function ProjectThumb({
  image,
  onClick,
}: {
  image: SystemImage;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="group relative overflow-hidden rounded-xl border border-white/10 bg-white/[0.03] text-left shadow-sm transition hover:border-neonBlue/40"
    >
      <div className="relative aspect-[4/3] w-full">
        <Image
          src={encodedSrc(image.src)}
          alt={image.alt}
          fill
          className="object-cover object-top"
          sizes="(max-width: 768px) 44vw, 220px"
        />
      </div>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/40 via-black/10 to-transparent opacity-0 transition group-hover:opacity-100" />
      <div className="pointer-events-none absolute left-3 top-3 rounded-lg border border-white/10 bg-black/30 px-2 py-1 text-[11px] font-semibold text-white/80">
        View
      </div>
    </button>
  );
}

export function ProjectsShowcase({
  projects,
}: {
  projects: PortfolioProject[];
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeProject = projects[activeIndex] ?? projects[0];

  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const tabs = useMemo(() => projects.map((p) => p.id), [projects]);

  return (
    <section className="relative min-h-screen bg-transparent py-14 md:py-16">
      <div className="mx-auto grid max-w-6xl gap-6 px-6 md:grid-cols-[280px_1fr] md:gap-10">
        {/* Tabs / Selector */}
        <div className="hidden md:block">
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-3">
            <p className="px-2 pb-3 text-xs font-semibold uppercase tracking-widest text-white/60">
              Select a system
            </p>
            <div className="flex flex-col gap-2">
              {projects.map((p, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className={cn(
                      "flex items-start gap-3 rounded-xl border px-3 py-3 text-left transition",
                      isActive
                        ? "border-neonBlue/60 bg-neonBlue/10"
                        : "border-white/10 bg-transparent hover:border-white/20",
                    )}
                  >
                    <span
                      className={cn(
                        "mt-1 h-2.5 w-2.5 rounded-full",
                        isActive ? "bg-neonPink" : "bg-white/20",
                      )}
                    />
                    <span className="text-sm font-semibold text-white/90">
                      {p.title}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="flex flex-col">
          {/* Mobile selector */}
          <div className="md:hidden">
            <div className="flex gap-2 overflow-x-auto pb-2">
              {projects.map((p, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className={cn(
                      "shrink-0 rounded-full border px-4 py-2 text-xs font-semibold transition",
                      isActive
                        ? "border-neonBlue/60 bg-neonBlue/10 text-white"
                        : "border-white/10 bg-white/[0.02] text-white/70 hover:border-white/20",
                    )}
                  >
                    {p.title.split(" ").slice(0, 4).join(" ")}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Main Project Focus */}
          <div className="relative flex-1">
            <AnimatePresence mode="wait">
              {activeProject ? (
                <motion.div
                  key={activeProject.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25, ease: "easeOut" }}
                  className="mt-2 rounded-3xl border border-white/10 bg-black/20 p-5 md:p-7"
                >
                  <header className="flex flex-col gap-4">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="inline-flex items-center rounded-full border border-neonBlue/30 bg-neonBlue/10 px-3 py-1 text-xs font-semibold text-neonBlue">
                        Active System
                      </span>
                      <span className="text-sm font-medium text-white/60">
                        {tabs.indexOf(activeProject.id) + 1} / {tabs.length}
                      </span>
                    </div>

                    <h2 className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl lg:text-4xl">
                      {activeProject.title}
                    </h2>

                    <div className="grid gap-4 md:grid-cols-2">
                      <StatGraphic
                        icon={iconForImpact(
                          activeProject.impact.primary.iconKey,
                        )}
                        main={activeProject.impact.primary.main}
                        label={activeProject.impact.primary.label}
                      />
                      <StatGraphic
                        icon={iconForImpact(
                          activeProject.impact.secondary.iconKey,
                        )}
                        main={activeProject.impact.secondary.main}
                        label={activeProject.impact.secondary.label}
                      />
                    </div>
                  </header>

                  <div className="mt-7 grid gap-6 lg:grid-cols-[1fr_340px]">
                    <div className="space-y-6">
                      <section className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                        <h3 className="text-sm font-semibold uppercase tracking-widest text-neonBlue">
                          Context &amp; Problem
                        </h3>
                        <p className="mt-3 text-sm leading-relaxed text-white/75">
                          {activeProject.contextProblem}
                        </p>
                      </section>

                      <section className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                        <h3 className="text-sm font-semibold uppercase tracking-widest text-neonPink">
                          Solution &amp; Business Result
                        </h3>
                        <p className="mt-3 text-sm leading-relaxed text-white/75">
                          {activeProject.solutionBusinessResult}
                        </p>
                      </section>

                      <section className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                        <h3 className="text-sm font-semibold uppercase tracking-widest text-white/80">
                          Architecture Block
                        </h3>
                        <div className="mt-4 grid gap-3 sm:grid-cols-2">
                          {(
                            [
                              ["Frontend", activeProject.architecture.frontend],
                              ["Backend", activeProject.architecture.backend],
                              ["Automation", activeProject.architecture.automation],
                              ["Reporting", activeProject.architecture.reporting],
                            ] as const
                          ).map(([label, items]) => (
                            <div
                              key={label}
                              className="rounded-xl border border-white/10 bg-black/20 p-4"
                            >
                              <p className="text-xs font-semibold uppercase tracking-widest text-white/60">
                                {label}
                              </p>
                              <ul className="mt-2 space-y-2 text-sm text-white/75">
                                {items.map((x) => (
                                  <li key={x}>{x}</li>
                                ))}
                              </ul>
                            </div>
                          ))}
                        </div>
                      </section>
                    </div>

                    <aside className="space-y-6">
                      <section className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                        <h3 className="text-sm font-semibold uppercase tracking-widest text-white/80">
                          Tech Stack Honesty
                        </h3>
                        <div className="mt-3 flex flex-wrap gap-2">
                          {activeProject.tech.map((t) => (
                            <span
                              key={t}
                              className="rounded-full border border-neonBlue/20 bg-neonBlue/10 px-3 py-1 text-xs font-semibold text-neonBlue"
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                      </section>

                      <section className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                        <h3 className="text-sm font-semibold uppercase tracking-widest text-white/80">
                          Gallery
                        </h3>
                        <div className="mt-4 grid grid-cols-2 gap-3">
                          {activeProject.images.map((img, idx) => (
                            <ProjectThumb
                              key={img.src}
                              image={img}
                              onClick={() => {
                                setLightboxIndex(idx);
                                setLightboxOpen(true);
                              }}
                            />
                          ))}
                        </div>
                      </section>
                    </aside>
                  </div>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>
        </div>
      </div>

      <Lightbox
        open={lightboxOpen}
        images={activeProject.images}
        initialIndex={lightboxIndex}
        onClose={() => setLightboxOpen(false)}
      />
    </section>
  );
}

