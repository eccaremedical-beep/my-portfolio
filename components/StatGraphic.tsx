"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";

import { cn } from "@/lib/cn";

export function StatGraphic({
  icon,
  main,
  label,
  className,
}: {
  icon: ReactNode;
  main: string;
  label: string;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className={cn(
        "relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] p-5",
        className,
      )}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_10%,rgba(45,125,255,0.35),transparent_55%),radial-gradient(circle_at_90%_30%,rgba(255,61,154,0.30),transparent_45%)] opacity-90" />
      <div className="relative flex items-start gap-4">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-black/20">
          <span className="text-neonBlue">{icon}</span>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-white/60">
            Impact
          </p>
          <p className="mt-0.5 bg-gradient-to-r from-neonBlue via-neonPurple to-neonPink bg-clip-text text-3xl font-extrabold tracking-tight text-transparent sm:text-4xl">
            {main}
          </p>
          <p className="mt-1 text-sm leading-relaxed text-white/70">{label}</p>
        </div>
      </div>
    </motion.div>
  );
}

