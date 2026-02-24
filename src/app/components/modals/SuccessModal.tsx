import { motion, AnimatePresence } from "motion/react";
import { CheckCircle2 } from "lucide-react";
import Button from "@/app/components/shared/Button";

interface SuccessModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  message: string;
}

const SuccessModal = ({ isOpen, onClose, title, message }: SuccessModalProps) => (
  <AnimatePresence>
    {isOpen && (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-stone-900/70 backdrop-blur-2xl"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          transition={{
            type: "spring",
            damping: 25,
            stiffness: 300,
          }}
          className="bg-gradient-to-br from-white to-stone-50/90 dark:from-stone-900 dark:to-stone-950 rounded-[3rem] p-12 max-w-md w-full text-center shadow-2xl border border-stone-200/50 dark:border-stone-800/50 backdrop-blur-xl relative overflow-hidden"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-emerald-500/10 to-green-500/10 rounded-full blur-3xl" />

          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{
              delay: 0.1,
              type: "spring",
              damping: 15,
            }}
            className="relative w-24 h-24 bg-gradient-to-br from-emerald-100 to-emerald-50 dark:from-emerald-950/30 dark:to-emerald-900/20 rounded-full flex items-center justify-center mx-auto mb-8 shadow-lg shadow-emerald-200/50"
          >
            <motion.div
              animate={{ rotate: [0, 360] }}
              transition={{
                duration: 20,
                repeat: Infinity,
                ease: "linear",
              }}
              className="absolute inset-0 rounded-full border-2 border-dashed border-emerald-300/30"
            />
            <CheckCircle2 className="text-emerald-600 w-12 h-12 relative z-10" />
          </motion.div>

          <h3 className="relative text-3xl font-serif font-bold bg-gradient-to-br from-stone-900 to-stone-700 dark:from-white dark:to-stone-300 bg-clip-text text-transparent mb-3">
            {title}
          </h3>
          <p className="relative text-stone-500 dark:text-stone-400 mb-10 leading-relaxed">
            {message}
          </p>
          <Button
            className="relative w-full py-5 text-lg"
            onClick={onClose}
          >
            Continue
          </Button>
        </motion.div>
      </motion.div>
    )}
  </AnimatePresence>
);

export default SuccessModal;
