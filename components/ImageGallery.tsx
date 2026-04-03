"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

import type { SystemImage } from "@/data/systems";

function encodedSrc(path: string) {
  // next/image ultimately builds a URL; encode spaces and special chars.
  return encodeURI(path);
}

export function ImageGallery({
  images,
  className,
}: {
  images: SystemImage[];
  className?: string;
}) {
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);

  const current = images[index];

  const total = images.length;
  const safeTotal = Math.max(total, 1);

  const thumbs = useMemo(() => images.slice(), [images]);

  function openAt(i: number) {
    setIndex(i);
    setOpen(true);
  }

  function goNext() {
    setIndex((i) => (i + 1) % safeTotal);
  }

  function goPrev() {
    setIndex((i) => (i - 1 + safeTotal) % safeTotal);
  }

  useEffect(() => {
    if (!open) return;

    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
      if (e.key === "ArrowRight") goNext();
      if (e.key === "ArrowLeft") goPrev();
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, safeTotal]);

  if (thumbs.length === 0) return null;

  return (
    <>
      <div
        className={
          className ??
          "grid grid-cols-2 gap-3 sm:grid-cols-3 md:gap-4 lg:grid-cols-3"
        }
      >
        {thumbs.map((img, i) => (
          <button
            key={img.src}
            type="button"
            onClick={() => openAt(i)}
            className="group relative overflow-hidden rounded-xl border border-neutral-200 bg-white text-left shadow-sm transition hover:shadow-md focus:outline-none focus:ring-2 focus:ring-navy-700/30"
            aria-label={`Open image ${i + 1} of ${safeTotal}`}
          >
            <div className="relative aspect-[4/3] w-full">
              <Image
                src={encodedSrc(img.src)}
                alt={img.alt}
                fill
                className="object-cover object-top transition duration-300 group-hover:scale-[1.02]"
                sizes="(max-width: 640px) 46vw, (max-width: 1024px) 30vw, 22vw"
              />
            </div>
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/25 to-transparent opacity-0 transition group-hover:opacity-100" />
          </button>
        ))}
      </div>

      {open ? (
        <div
          className="fixed inset-0 z-50 bg-black/80"
          role="dialog"
          aria-modal="true"
        >
          <div className="absolute inset-0" onClick={() => setOpen(false)} />

          <div className="relative mx-auto flex h-full max-w-6xl flex-col px-5 py-6">
            <div className="flex items-start justify-between gap-4">
              <div className="text-sm font-medium text-white/90">
                {index + 1} / {safeTotal}
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20 focus:outline-none focus:ring-2 focus:ring-white/30"
                aria-label="Close"
              >
                <X size={18} />
              </button>
            </div>

            <div className="relative mt-5 flex-1">
              <div className="relative h-[70vh] w-full overflow-hidden rounded-2xl border border-white/10 bg-black">
                <Image
                  src={encodedSrc(current.src)}
                  alt={current.alt}
                  fill
                  className="object-contain p-4"
                  sizes="(max-width: 1024px) 96vw, 70vw"
                  priority
                />
              </div>

              <button
                type="button"
                onClick={goPrev}
                title="Previous"
                className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full bg-white/10 p-2 text-white transition hover:bg-white/20 focus:outline-none focus:ring-2 focus:ring-white/30"
                aria-label="Previous"
              >
                <ChevronLeft size={20} />
              </button>

              <button
                type="button"
                onClick={goNext}
                title="Next"
                className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-white/10 p-2 text-white transition hover:bg-white/20 focus:outline-none focus:ring-2 focus:ring-white/30"
                aria-label="Next"
              >
                <ChevronRight size={20} />
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}

