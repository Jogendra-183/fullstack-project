import React from "react";
import { motion } from "motion/react";
import { RefreshCw } from "lucide-react";

type ButtonVariant = "primary" | "secondary" | "ghost" | "white" | "gradient";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  loading?: boolean;
  children?: React.ReactNode;
}

const Button = ({
  children,
  variant = "primary",
  className = "",
  disabled,
  loading,
  ...props
}: ButtonProps) => {
  const variants: Record<ButtonVariant, string> = {
    primary:
      "bg-gradient-to-br from-[#2D5A27] via-[#23461e] to-[#1e3d19] text-white hover:from-[#23461e] hover:to-[#152b11] shadow-lg shadow-[#2d5a27]/25 hover:shadow-xl hover:shadow-[#2d5a27]/40 border border-[#2d5a27]/20",
    secondary:
      "bg-white/90 text-[#2D5A27] border border-stone-200/80 hover:border-[#2D5A27]/40 dark:bg-stone-900/90 dark:text-emerald-400 dark:border-stone-700/50 shadow-lg shadow-stone-200/50 hover:shadow-xl dark:shadow-stone-900/50",
    ghost:
      "text-stone-500 hover:bg-stone-100/80 dark:hover:bg-stone-800/80 hover:text-stone-900 dark:hover:text-white",
    white:
      "bg-white/95 text-stone-900 hover:bg-white shadow-2xl shadow-stone-900/10 border border-white/20",
    gradient:
      "bg-gradient-to-r from-violet-600 via-purple-600 to-fuchsia-600 text-white hover:from-violet-700 hover:to-fuchsia-700 shadow-lg shadow-purple-500/30 hover:shadow-xl hover:shadow-purple-500/50",
  };

  return (
    <motion.button
      whileHover={{
        scale: disabled || loading ? 1 : 1.02,
        y: disabled || loading ? 0 : -2,
      }}
      whileTap={{ scale: disabled || loading ? 1 : 0.98 }}
      disabled={disabled || loading}
      className={`px-6 py-3 rounded-2xl font-bold transition-all duration-300 flex items-center justify-center gap-2.5 text-sm ${variants[variant]} ${disabled || loading ? "opacity-50 cursor-not-allowed" : ""} ${className} backdrop-blur-sm relative overflow-hidden group`}
      {...(props as React.ComponentPropsWithoutRef<typeof motion.button>)}
    >
      {loading && (
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-[shimmer_2s_infinite]" />
      )}
      {loading ? (
        <RefreshCw className="animate-spin" size={18} />
      ) : (
        children
      )}
    </motion.button>
  );
};

export default Button;
