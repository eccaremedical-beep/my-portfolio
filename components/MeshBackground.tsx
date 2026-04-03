"use client";

import { motion, useReducedMotion } from "framer-motion";

export function MeshBackground() {
  const reducedMotion = useReducedMotion();

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <motion.div
        className="absolute -left-28 top-0 h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle_at_center,rgba(45,125,255,0.55),transparent_60%)] blur-3xl"
        animate={
          reducedMotion
            ? {}
            : {
                x: [0, 40, 0],
                y: [0, 30, 0],
              }
        }
        transition={{
          duration: 26,
          repeat: reducedMotion ? 0 : Infinity,
          ease: "easeInOut",
        }}
      />

      <motion.div
        className="absolute right-[-140px] top-10 h-[560px] w-[560px] rounded-full bg-[radial-gradient(circle_at_center,rgba(255,61,154,0.45),transparent_60%)] blur-3xl"
        animate={
          reducedMotion
            ? {}
            : {
                x: [0, -55, 0],
                y: [0, 20, 0],
              }
        }
        transition={{
          duration: 32,
          repeat: reducedMotion ? 0 : Infinity,
          ease: "easeInOut",
        }}
      />

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_10%,rgba(124,58,237,0.22),transparent_40%),radial-gradient(circle_at_80%_30%,rgba(45,125,255,0.20),transparent_38%)]" />

      <motion.div
        className="absolute inset-0 opacity-[0.06]"
        animate={
          reducedMotion
            ? {}
            : {
                backgroundPosition: ["0% 0%", "100% 50%", "0% 0%"],
              }
        }
        transition={{
          duration: 70,
          repeat: reducedMotion ? 0 : Infinity,
          ease: "linear",
        }}
        style={{
          backgroundImage:
            "radial-gradient(circle at 10% 10%, rgba(45,125,255,0.8), transparent 20%), radial-gradient(circle at 80% 30%, rgba(255,61,154,0.7), transparent 18%)",
          backgroundSize: "120% 120%",
        }}
      />
    </div>
  );
}

