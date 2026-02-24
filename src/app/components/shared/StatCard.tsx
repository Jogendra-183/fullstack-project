import React from "react";
import { motion } from "motion/react";
import { TrendingUp, TrendingDown } from "lucide-react";

interface StatCardProps {
  icon: React.ReactNode;
  label: string;
  value: string;
  change: string;
  trend: "up" | "down";
  delay?: number;
}

const StatCard = ({
  icon,
  label,
  value,
  change,
  trend,
  delay = 0,
}: StatCardProps) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay }}
    whileHover={{ y: -6, scale: 1.02 }}
    className="relative group"
  >
    <div className="absolute inset-0 bg-gradient-to-r from-[#2D5A27]/20 to-emerald-500/20 rounded-[2.5rem] blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
    <div className="relative bg-gradient-to-br from-white via-white to-stone-50/50 dark:from-stone-900 dark:via-stone-900 dark:to-stone-950/50 p-8 rounded-[2.5rem] border border-stone-200/50 dark:border-stone-800/50 shadow-lg hover:shadow-2xl transition-all duration-500 backdrop-blur-sm overflow-hidden">
      <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-[#2D5A27]/5 to-emerald-500/5 rounded-full blur-3xl" />

      <div className="relative flex justify-between items-start mb-6">
        <div className="p-4 bg-gradient-to-br from-[#2D5A27]/10 to-emerald-500/10 rounded-2xl shadow-lg border border-[#2D5A27]/20">
          {icon}
        </div>
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-gradient-to-r from-emerald-50 to-green-50 dark:from-emerald-950/30 dark:to-green-950/20 border border-emerald-200/50 dark:border-emerald-800/30">
          {trend === "up" ? (
            <TrendingUp size={14} className="text-emerald-600" />
          ) : (
            <TrendingDown size={14} className="text-rose-600" />
          )}
          <span
            className={`text-[10px] font-black ${trend === "up" ? "text-emerald-600" : "text-rose-600"}`}
          >
            {change}
          </span>
        </div>
      </div>

      <div className="relative">
        <p className="text-[10px] font-black uppercase tracking-[0.2em] text-stone-400 mb-2">
          {label}
        </p>
        <p className="text-4xl font-serif font-bold bg-gradient-to-br from-stone-900 to-stone-700 dark:from-white dark:to-stone-300 bg-clip-text text-transparent">
          {value}
        </p>
      </div>
    </div>
  </motion.div>
);

export default StatCard;
