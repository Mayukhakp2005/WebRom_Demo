"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { PropsWithChildren } from "react";
import { fadeUp } from "@/animations/motion-presets";
import { cn } from "@/utilities/cn";

type MotionSectionProps = PropsWithChildren<{
  id?: string;
  className?: string;
}>;

export function MotionSection({ id, className, children }: MotionSectionProps) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.section
      id={id}
      className={cn("mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 md:py-24", className)}
      initial={reduceMotion ? false : "hidden"}
      whileInView="visible"
      viewport={{ once: true, margin: "-12% 0px" }}
      variants={fadeUp}
    >
      {children}
    </motion.section>
  );
}
