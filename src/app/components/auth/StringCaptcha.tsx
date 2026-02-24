import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { CheckCircle2 } from "lucide-react";
import { toast } from "sonner";

interface StringCaptchaProps {
  onVerify: (verified: boolean) => void;
}

const StringCaptcha = ({ onVerify }: StringCaptchaProps) => {
  const words = [
    "harvest",
    "nature",
    "organic",
    "farmer",
    "growth",
    "earth",
    "rural",
    "seed",
  ];
  const [targetWord] = useState(
    words[Math.floor(Math.random() * words.length)],
  );
  const [userInput, setUserInput] = useState("");
  const [isVerified, setIsVerified] = useState(false);

  const handleChange = (val: string) => {
    setUserInput(val);
    if (val.toLowerCase() === targetWord.toLowerCase()) {
      setIsVerified(true);
      onVerify(true);
      toast.success("Captcha verified successfully!");
    } else {
      setIsVerified(false);
      onVerify(false);
    }
  };

  return (
    <div className="p-6 bg-gradient-to-br from-stone-50 to-stone-100/50 dark:from-stone-800 dark:to-stone-900/50 rounded-[2rem] border border-stone-200/50 dark:border-stone-700/50 flex flex-col gap-4 shadow-inner relative overflow-hidden">
      {isVerified && (
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="absolute inset-0 bg-gradient-to-r from-emerald-500/10 to-green-500/10 pointer-events-none"
        />
      )}

      <div className="flex items-center justify-between relative z-10">
        <div className="p-4 bg-white dark:bg-stone-900 rounded-xl font-mono font-bold text-[#2D5A27] tracking-[0.3em] italic select-none border border-stone-200/50 dark:border-stone-800/50 shadow-lg">
          {targetWord}
        </div>
        {isVerified && (
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            className="text-emerald-500 font-bold text-xs flex items-center gap-1.5 bg-emerald-50 dark:bg-emerald-950/30 px-3 py-1.5 rounded-full border border-emerald-200 dark:border-emerald-800/50"
          >
            <CheckCircle2 size={16} /> Verified
          </motion.div>
        )}
      </div>

      <input
        type="text"
        value={userInput}
        onChange={(e) => handleChange(e.target.value)}
        className="relative z-10 w-full p-5 rounded-2xl border-none bg-white dark:bg-stone-900 text-center font-bold outline-none focus:ring-2 focus:ring-[#2D5A27] shadow-lg transition-all"
        placeholder="Type the word above..."
      />
    </div>
  );
};

export default StringCaptcha;
