"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

import type { SystemImage } from "@/data/systems";

function encodedSrc(path: string) {
  return encodeURI(path);
}

export function Lightbox({
  open,
  images,
  initialIndex,
  onClose,
}: {
  open: boolean;
  images: SystemImage[];
  initialIndex: number;
  onClose: () => void;
}) {
  const [index, setIndex] = useState(initialIndex);

  const total = images.length;
  const safeTotal = Math.max(total, 1);

  const current = useMemo(() => images[index] ?? images[0], [images, index]);

  useEffect(() => {
    if (!open) return;
    setIndex(initialIndex);
  }, [initialIndex, open]);

  useEffect(() => {
    if (!open) return;

    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") setIndex((i) => (i + 1) % safeTotal);
      if (e.key === "ArrowLeft") setIndex((i) => (i - 1 + safeTotal) % safeTotal);
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose, safeTotal]);

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
        >
          <button
            type="button"
            onClick={onClose}
            className="absolute right-4 top-4 z-[101] inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-neonBlue/50"
            aria-label="Close"
          >
            <X size={18} />
          </button>

          <div
            className="absolute inset-0"
            onClick={onClose}
            aria-hidden
          />

          <div className="relative z-[102] mx-auto flex h-full max-w-6xl flex-col px-5 pb-6 pt-14">
            <div className="mb-4 flex items-center justify-between">
              <div className="text-sm font-medium text-white/70">
                {index + 1} / {safeTotal}
              </div>
              <div className="text-sm text-white/60">
                Use ← / → keys to navigate
              </div>
            </div>

            <div className="relative flex-1 overflow-hidden rounded-2xl border border-white/10 bg-black">
              <Image
                src={encodedSrc(current.src)}
                alt={current.alt}
                fill
                className="object-contain p-6"
                sizes="(max-width: 768px) 92vw, 70vw"
                priority
              />

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setIndex((i) => (i - 1 + safeTotal) % safeTotal);
                }}
                className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full border border-white/15 bg-white/5 p-2 text-white transition hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-white/30"
                aria-label="Previous image"
              >
                <ChevronLeft size={20} />
              </button>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setIndex((i) => (i + 1) % safeTotal);
                }}
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full border border-white/15 bg-white/5 p-2 text-white transition hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-white/30"
                aria-label="Next image"
              >
                <ChevronRight size={20} />
              </button>
            </div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

