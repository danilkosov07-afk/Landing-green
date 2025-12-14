"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";
import Link from "next/link";

type MagneticButtonProps = {
  href?: string;
  children: ReactNode;
  className?: string;
  external?: boolean;
};

export function MagneticButton({ href, children, className = "", external }: MagneticButtonProps) {
  const baseClasses =
    "button-primary relative overflow-hidden rounded-full px-6 py-3 text-base shadow-lg transition-transform";

  const buttonContent = (
    <motion.span
      className={`${baseClasses} ${className}`}
      whileHover={{ scale: 1.03, boxShadow: "0 14px 32px rgba(0,0,0,0.28)" }}
      whileTap={{ scale: 0.98 }}
    >
      <span className="pointer-events-none relative z-10 flex items-center gap-2">{children}</span>
      <span className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.12),transparent_45%)]" />
    </motion.span>
  );

  if (href) {
    if (external) {
      return (
        <Link href={href} target="_blank" rel="noreferrer" className="inline-flex">
          {buttonContent}
        </Link>
      );
    }
    return (
      <Link href={href} className="inline-flex">
        {buttonContent}
      </Link>
    );
  }

  return buttonContent;
}
