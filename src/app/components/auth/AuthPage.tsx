import { useState } from "react";
import { motion } from "motion/react";
import { Leaf } from "lucide-react";
import { toast } from "sonner";
import StringCaptcha from "@/app/components/auth/StringCaptcha";
import Button from "@/app/components/shared/Button";
import type { ViewType, UserRole } from "@/types";

interface AuthPageProps {
  type: "login" | "signup";
  setView: (view: ViewType) => void;
  onAuthSuccess: (role: UserRole) => void;
}

const AuthPage = ({ type, setView, onAuthSuccess }: AuthPageProps) => {
  const [role, setRole] = useState<UserRole>("Farmer");
  const [captchaVerified, setCaptchaVerified] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!captchaVerified) {
      toast.error("Please verify the captcha first");
      return;
    }
    setLoading(true);
    toast.loading("Authenticating...");
    setTimeout(() => {
      toast.dismiss();
      toast.success(`Welcome! Logging in as ${role}`);
      onAuthSuccess(role);
      setLoading(false);
    }, 1500);
  };

  return (
    <div className="max-w-md mx-auto py-20 px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-10"
      >
        <motion.div
          whileHover={{ rotate: 360 }}
          transition={{ duration: 0.6 }}
          className="w-20 h-20 bg-gradient-to-br from-[#2D5A27] via-emerald-600 to-[#1e3d19] rounded-3xl flex items-center justify-center text-white mx-auto mb-6 shadow-2xl shadow-[#2d5a27]/30 border border-[#2d5a27]/20 relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-tr from-white/20 to-transparent" />
          <Leaf size={36} className="relative z-10" />
        </motion.div>
        <h2 className="text-5xl font-serif font-bold bg-gradient-to-br from-stone-900 via-stone-800 to-stone-700 dark:from-white dark:via-stone-100 dark:to-stone-300 bg-clip-text text-transparent">
          {type === "login"
            ? "Welcome Back"
            : "Join the Movement"}
        </h2>
        <p className="text-stone-500 mt-3 text-lg">
          {type === "login"
            ? "Access your rural hub."
            : "Build your agricultural empire."}
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-white dark:bg-stone-900 p-10 rounded-[3rem] border border-stone-200/50 dark:border-stone-800/50 shadow-2xl backdrop-blur-xl relative overflow-hidden"
      >
        <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-[#2D5A27]/5 to-emerald-500/5 rounded-full blur-3xl" />

        <div className="relative flex p-1.5 bg-gradient-to-br from-stone-100 to-stone-50 dark:from-stone-800 dark:to-stone-900 rounded-2xl mb-8 shadow-inner">
          {(["Farmer", "Buyer", "Admin"] as UserRole[]).map((r) => (
            <motion.button
              key={r}
              onClick={() => setRole(r)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`flex-1 py-3 rounded-xl text-xs font-black transition-all duration-300 ${
                role === r
                  ? "bg-gradient-to-r from-[#2D5A27] to-emerald-600 text-white shadow-lg scale-105"
                  : "text-stone-400 hover:text-stone-600"
              }`}
            >
              {r}
            </motion.button>
          ))}
        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-6 relative"
        >
          {type === "signup" && (
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-2"
            >
              <label className="text-[10px] font-black uppercase text-stone-400 ml-2 tracking-widest">
                Full Name
              </label>
              <input
                required
                type="text"
                placeholder="Aarav Sharma"
                className="w-full p-5 rounded-2xl bg-stone-50 dark:bg-stone-800 border border-stone-200/50 dark:border-stone-700/50 outline-none focus:ring-2 focus:ring-[#2D5A27] focus:border-transparent transition-all shadow-sm hover:shadow-md"
              />
            </motion.div>
          )}

          <div className="space-y-2">
            <label className="text-[10px] font-black uppercase text-stone-400 ml-2 tracking-widest">
              Email Address
            </label>
            <input
              required
              type="email"
              placeholder="aarav@rural.com"
              className="w-full p-5 rounded-2xl bg-stone-50 dark:bg-stone-800 border border-stone-200/50 dark:border-stone-700/50 outline-none focus:ring-2 focus:ring-[#2D5A27] focus:border-transparent transition-all shadow-sm hover:shadow-md"
            />
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-black uppercase text-stone-400 ml-2 tracking-widest">
              Password
            </label>
            <input
              required
              type="password"
              placeholder="••••••••"
              className="w-full p-5 rounded-2xl bg-stone-50 dark:bg-stone-800 border border-stone-200/50 dark:border-stone-700/50 outline-none focus:ring-2 focus:ring-[#2D5A27] focus:border-transparent transition-all shadow-sm hover:shadow-md"
            />
          </div>

          <StringCaptcha onVerify={setCaptchaVerified} />

          <Button
            disabled={!captchaVerified || loading}
            loading={loading}
            className="w-full py-6 text-lg mt-4"
          >
            {type === "login"
              ? "Secure Login"
              : "Create Account"}
          </Button>
        </form>

        <div className="mt-8 text-center relative">
          <p className="text-sm text-stone-400">
            {type === "login"
              ? "Don't have an account?"
              : "Already have an account?"}{" "}
            <button
              onClick={() =>
                setView(type === "login" ? "signup" : "login")
              }
              className="text-[#2D5A27] font-bold hover:underline transition-all"
            >
              {type === "login" ? "Sign Up" : "Log In"}
            </button>
          </p>
        </div>
      </motion.div>
    </div>
  );
};

export default AuthPage;
