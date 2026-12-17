"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

/**
 * Wraps a server-rendered CTA (often a next/link) with a subtle hover/tap
 * scale, for pages that can't become "use client" themselves (e.g. ones
 * exporting `metadata`).
 */
export function TapScale({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <motion.span
      className={className}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
    >
      {children}
    </motion.span>
  );
}
