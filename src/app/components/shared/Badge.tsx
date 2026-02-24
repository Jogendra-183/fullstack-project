import React from "react";
import { motion } from "motion/react";

type BadgeVariant = "success" | "warning" | "info" | "neutral" | "premium";

interface BadgeProps {
  children: React.ReactNode;
  variant?: BadgeVariant;
  pulse?: boolean;
}

const Badge = ({
  children,
  variant = "success",
  pulse = false,
}: BadgeProps) => {
  const styles: Record<BadgeVariant, string> = {
    success:
      "bg-gradient-to-br from-emerald-50 to-emerald-100/50 text-emerald-700 dark:from-emerald-950/40 dark:to-emerald-900/20 border-emerald-200/60 dark:border-emerald-800/40 shadow-sm shadow-emerald-200/50",
    warning:
      "bg-gradient-to-br from-amber-50 to-amber-100/50 text-amber-700 dark:from-amber-950/40 dark:to-amber-900/20 border-amber-200/60 dark:border-amber-800/40 shadow-sm shadow-amber-200/50",
    info: "bg-gradient-to-br from-blue-50 to-blue-100/50 text-blue-700 dark:from-blue-950/40 dark:to-blue-900/20 border-blue-200/60 dark:border-blue-800/40 shadow-sm shadow-blue-200/50",
    neutral:
      "bg-gradient-to-br from-stone-100 to-stone-50 text-stone-600 dark:from-stone-800 dark:to-stone-900 border-stone-200/60 dark:border-stone-700/40",
    premium:
      "bg-gradient-to-r from-violet-50 via-purple-50 to-fuchsia-50 text-purple-700 dark:from-violet-950/40 dark:to-fuchsia-950/40 border-purple-200/60 dark:border-purple-800/40 shadow-sm shadow-purple-200/50",
  };

  return (
    <span
      className={`px-3.5 py-1.5 rounded-full text-[9px] font-black border uppercase tracking-[0.2em] ${styles[variant]} flex items-center gap-2 w-fit backdrop-blur-sm`}
    >
      <motion.span
        className="w-1.5 h-1.5 rounded-full bg-current"
        animate={
          pulse
            ? { scale: [1, 1.3, 1], opacity: [1, 0.7, 1] }
            : {}
        }
        transition={{ duration: 2, repeat: Infinity }}
      />
      {children}
    </span>
  );
};

export default Badge;
