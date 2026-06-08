"use client";

import { motion, useMotionValue, useTransform } from "framer-motion";
import { useState } from "react";
import { siteContent } from "@/data/site-content";

export function DraggablePromise() {
  const [complete, setComplete] = useState(false);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const glowOpacity = useTransform(x, [-90, 0, 90], [0.35, 0.7, 1]);

  return (
    <div className="relative overflow-hidden rounded-[1.6rem] border border-[#fff8f3]/10 bg-[#fff8f3]/7 p-5 shadow-2xl shadow-black/20 backdrop-blur-xl">
      <div className="mb-6">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#d79ca1]">
          Mini-game
        </p>
        <h2 className="mt-3 font-serif text-4xl leading-none text-[#fff8f3]">
          {siteContent.miniGame.title}
        </h2>
        <p className="mt-3 text-sm leading-6 text-[#fff8f3]/66">
          {siteContent.miniGame.instruction}
        </p>
      </div>

      <div className="relative grid min-h-[19rem] place-items-center rounded-[1.25rem] bg-[#141118] p-4">
        <motion.div
          className="absolute h-28 w-28 rounded-full bg-[#f8d8b9] blur-3xl"
          style={{ opacity: glowOpacity }}
        />
        <div className="grid h-32 w-32 place-items-center rounded-full border border-[#fff8f3]/18 bg-[#fff8f3]/8 text-center text-xs uppercase tracking-[0.2em] text-[#fff8f3]/64">
          Light
        </div>
        <motion.button
          type="button"
          aria-label="Drag the keepsake"
          drag
          dragMomentum={false}
          dragElastic={0.08}
          style={{ x, y, touchAction: "none" }}
          whileTap={{ scale: 0.96 }}
          onDragEnd={(_, info) => {
            const intentionalDrag = Math.hypot(info.offset.x, info.offset.y) > 48;
            if (intentionalDrag) {
              setComplete(true);
              x.set(0);
              y.set(0);
            }
          }}
          className="absolute grid h-20 w-20 cursor-grab touch-none place-items-center rounded-3xl bg-[#fff8f3] text-center text-[0.65rem] font-bold uppercase tracking-[0.18em] text-[#2b1720] shadow-xl shadow-[#f8d8b9]/20 active:cursor-grabbing"
        >
          Note
        </motion.button>
      </div>

      <p className="mt-4 min-h-12 text-sm leading-6 text-[#fff8f3]/72" aria-live="polite">
        {complete ? siteContent.miniGame.success : "A placeholder interaction for touch-first personalization."}
      </p>
    </div>
  );
}
