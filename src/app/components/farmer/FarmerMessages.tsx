import { motion } from "motion/react";
import { MessageCircle, Send } from "lucide-react";
import { toast } from "sonner";
import SubPageHeader from "@/app/components/shared/SubPageHeader";
import Badge from "@/app/components/shared/Badge";
import Button from "@/app/components/shared/Button";
import LiveIndicator from "@/app/components/shared/LiveIndicator";

interface FarmerMessagesProps {
  onAction: (title: string, message: string) => void;
}

const FarmerMessages = ({ onAction }: FarmerMessagesProps) => (
  <div className="space-y-8 h-full">
    <SubPageHeader
      title="Interaction Hub"
      subtitle="Negotiate bulk orders and answer buyer questions."
    />
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 h-[600px]">
      <div className="bg-gradient-to-br from-white to-stone-50/50 dark:from-stone-900 dark:to-stone-950/50 rounded-[2.5rem] border border-stone-200/50 dark:border-stone-800/50 overflow-hidden shadow-xl flex flex-col backdrop-blur-sm">
        <div className="p-6 border-b border-stone-200 dark:border-stone-800 font-bold dark:text-white flex items-center justify-between bg-stone-50/50 dark:bg-stone-900/50">
          <div className="flex items-center gap-2">
            <MessageCircle size={18} /> Recent Inquiries
          </div>
          <Badge variant="info" pulse>
            3 New
          </Badge>
        </div>
        <div className="flex-1 overflow-y-auto">
          {[1, 2, 3, 4, 5].map((i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ x: 4 }}
              className={`p-6 border-b border-stone-100 dark:border-stone-800 cursor-pointer transition-all relative ${
                i === 1
                  ? "bg-gradient-to-r from-emerald-50 to-transparent dark:from-emerald-950/20"
                  : "hover:bg-stone-50/50 dark:hover:bg-stone-800/50"
              }`}
            >
              {i <= 3 && (
                <div className="absolute top-4 right-4 w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
              )}
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-violet-100 to-purple-100 dark:from-violet-900/30 dark:to-purple-900/30 flex items-center justify-center font-bold text-violet-600">
                  GB
                </div>
                <div className="flex-1">
                  <p className="font-bold text-sm dark:text-white text-emerald-600">
                    Global Buyer #{i * 115}
                  </p>
                  <p className="text-xs text-stone-400 truncate mt-1">
                    Bulk request for Mango Pickle...
                  </p>
                  <p className="text-[10px] text-stone-400 mt-2">
                    2 hours ago
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="lg:col-span-2 bg-gradient-to-br from-white to-stone-50/50 dark:from-stone-900 dark:to-stone-950/50 rounded-[2.5rem] border border-stone-200/50 dark:border-stone-800/50 overflow-hidden flex flex-col shadow-xl backdrop-blur-sm">
        <div className="p-6 border-b border-stone-200 dark:border-stone-800 bg-stone-50/50 dark:bg-stone-900/50 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-violet-100 to-purple-100 dark:from-violet-900/30 dark:to-purple-900/30 flex items-center justify-center font-bold text-violet-600">
              GB
            </div>
            <div>
              <p className="font-bold dark:text-white">
                Global Buyer #115
              </p>
              <div className="flex items-center gap-2 text-xs text-emerald-600">
                <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                Active now
              </div>
            </div>
          </div>
          <LiveIndicator />
        </div>

        <div className="flex-1 p-8 space-y-6 overflow-y-auto bg-gradient-to-br from-stone-50/50 to-transparent dark:from-stone-950/50">
          <motion.div
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            className="max-w-md p-5 bg-gradient-to-br from-stone-100 to-stone-50 dark:from-stone-800 dark:to-stone-900 rounded-3xl rounded-tl-none text-sm leading-relaxed shadow-lg border border-stone-200/50 dark:border-stone-700/50"
          >
            Interested in distributions. Batch certs?
          </motion.div>
          <motion.div
            initial={{ x: 20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="max-w-md p-5 bg-gradient-to-br from-[#2D5A27] to-emerald-700 text-white rounded-3xl rounded-tr-none text-sm leading-relaxed ml-auto shadow-lg"
          >
            Verified by EH audit team. Docs upon confirm.
          </motion.div>
          <motion.div
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="max-w-md p-5 bg-gradient-to-br from-stone-100 to-stone-50 dark:from-stone-800 dark:to-stone-900 rounded-3xl rounded-tl-none text-sm leading-relaxed shadow-lg border border-stone-200/50 dark:border-stone-700/50"
          >
            Perfect! What's your minimum order quantity?
          </motion.div>
        </div>

        <div className="p-6 border-t border-stone-200 dark:border-stone-800 flex gap-4 bg-stone-50/30 dark:bg-stone-900/30">
          <input
            type="text"
            placeholder="Type your response..."
            className="flex-1 bg-white dark:bg-stone-900 rounded-2xl px-6 py-4 outline-none shadow-inner border border-stone-200/50 dark:border-stone-700/50 focus:ring-2 focus:ring-[#2D5A27] transition-all"
          />
          <Button
            onClick={() => {
              onAction(
                "Message Delivered",
                "Your reply has been sent.",
              );
              toast.success("Message sent successfully!");
            }}
          >
            <Send size={18} />
          </Button>
        </div>
      </div>
    </div>
  </div>
);

export default FarmerMessages;
