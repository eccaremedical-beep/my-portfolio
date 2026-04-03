import Image from "next/image";

import { ContactForm } from "@/components/ContactForm";
import { ProjectsShowcase } from "@/components/ProjectsShowcase";
import { SYSTEM_OPTIONS, PROJECTS } from "@/data/systems";

export default function Home() {
  return (
    <main className="relative">
      {/* Section 1: Hero / About Me */}
      <section className="relative min-h-screen flex items-center">
        <div className="mx-auto w-full max-w-6xl px-6 py-16">
          <div className="grid items-center gap-10 md:grid-cols-[440px_1fr]">
            <div className="relative">
              <div className="pointer-events-none absolute inset-0 -translate-y-1 rounded-[34px] bg-gradient-to-r from-neonBlue/45 via-neonPurple/35 to-neonPink/40 blur-2xl" />
              <div className="relative rounded-[34px] border border-white/10 bg-white/[0.03] p-2 shadow-[0_0_0_1px_rgba(45,125,255,0.15)]">
                <div className="relative overflow-hidden rounded-[30px] aspect-square">
                  <Image
                    src="/emman.jpg"
                    alt="Emmanuel headshot"
                    fill
                    priority
                    className="object-cover"
                    sizes="(max-width: 768px) 70vw, 420px"
                  />
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-sm font-semibold text-white/80">
                <span className="h-2.5 w-2.5 rounded-full bg-neonPink" />
                AI-leveraged Systems Architect
              </div>

              <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-[3rem]">
                Web Systems Builder &amp; AI-Leveraged Problem Solver.
              </h1>

              <p className="max-w-2xl text-base leading-relaxed text-white/75 sm:text-lg">
                I am not a traditional programmer. I am a business owner who
                saw real-world bottlenecks and used AI to build real-world
                solutions. I leverage LLMs to multiply productivity and create
                systems that simplify everyday life. The systems below aren&apos;t
                just theories-they are the actual tools running daily operations
                at my own medical laboratory and businesses. I built them to
                work in the real world, and I can build the same highly
                practical, usable solutions for your company.
              </p>

              <p className="max-w-2xl text-sm leading-relaxed text-white/60 sm:text-base">
                This portfolio is built with the T3 Stack (Next.js &amp; Tailwind),
                but my core operational stack focuses on rapid, high-ROI
                deployment.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Interactive Projects Showcase */}
      <section className="border-t border-white/10">
        <ProjectsShowcase projects={PROJECTS} />
      </section>

      {/* Section 3: Hire Me / Contact */}
      <section className="relative min-h-screen border-t border-white/10 flex items-center">
        <div className="mx-auto w-full max-w-6xl px-6 py-16">
          <div className="grid gap-10 md:grid-cols-[380px_1fr] md:items-start">
            <div className="space-y-6">
              <div className="space-y-3">
                <h2 className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                  Hire me to build systems that ship.
                </h2>
                <p className="text-white/70 leading-relaxed">
                  I use Make.com automations plus a practical data workflow so
                  requests get logged, tracked, and routed quickly, without
                  getting stuck in slow manual steps.
                </p>
              </div>

              <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-5">
                <h3 className="text-sm font-semibold uppercase tracking-widest text-neonBlue">
                  What happens after submit
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-white/70">
                  When you hit submit, a webhook triggers an automation that logs
                  your request in my Supabase database and sends me an SMS alert.
                </p>
              </div>

              <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-5">
                <h3 className="text-sm font-semibold uppercase tracking-widest text-neonPink">
                  Quick fit check
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-white/70">
                  Share the system you&apos;re interested in. I&apos;ll respond with an
                  architecture-first plan and a timeline focused on measurable ROI.
                </p>
              </div>
            </div>

            <ContactForm systemChoices={SYSTEM_OPTIONS} />
          </div>
        </div>
      </section>
    </main>
  );
}

