"use client";

import { motion } from "framer-motion";

/**
 * Ambient, GPU-cheap animated background: faint grid + two drifting
 * radial auras. Sits fixed behind all page content.
 */
export function GlowBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {/* faint grid */}
      <div
        className="absolute inset-0 bg-grid-faint [background-size:56px_56px] [mask-image:radial-gradient(80%_60%_at_50%_0%,black,transparent)]"
      />
      {/* drifting auras */}
      <motion.div
        className="absolute -left-40 -top-40 h-[520px] w-[520px] rounded-full bg-azure-500/20 blur-[120px]"
        animate={{ x: [0, 60, 0], y: [0, 40, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute right-[-10%] top-[10%] h-[440px] w-[440px] rounded-full bg-cyan-400/15 blur-[120px]"
        animate={{ x: [0, -50, 0], y: [0, 60, 0] }}
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-[-15%] left-[30%] h-[400px] w-[400px] rounded-full bg-azure-600/10 blur-[120px]"
        animate={{ x: [0, 40, 0], y: [0, -30, 0] }}
        transition={{ duration: 26, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
}
