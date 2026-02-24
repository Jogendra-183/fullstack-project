import { motion } from "motion/react";

interface LiveIndicatorProps {
  isLive?: boolean;
}

const LiveIndicator = ({ isLive = true }: LiveIndicatorProps) => (
  <motion.div
    className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-gradient-to-r from-red-50 to-rose-50 dark:from-red-950/20 dark:to-rose-950/20 border border-red-200/50 dark:border-red-800/30"
    animate={{ opacity: [1, 0.7, 1] }}
    transition={{ duration: 2, repeat: Infinity }}
  >
    <motion.div
      className="w-2 h-2 rounded-full bg-red-500"
      animate={{ scale: [1, 1.2, 1] }}
      transition={{ duration: 1.5, repeat: Infinity }}
    />
    <span className="text-[9px] font-black uppercase tracking-wider text-red-600 dark:text-red-400">
      Live
    </span>
  </motion.div>
);

export default LiveIndicator;
