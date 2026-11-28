"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionStyle } from "motion/react";

// Foto do hero descendo mais devagar que a página. Só no computador: no celular, a foto é parte do fluxo.
export function Parallax({ children, className }: { children: ReactNode; className?: string }) {
  const reduced = useReducedMotion();
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 900], ["0px", "90px"]);
  return (
    <motion.div style={reduced ? undefined : ({ "--parallax": y } as MotionStyle)} className={`xl:translate-y-(--parallax) ${className ?? ""}`}>
      {children}
    </motion.div>
  );
}
