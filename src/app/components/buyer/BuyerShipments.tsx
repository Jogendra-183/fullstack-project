import { motion } from "motion/react";
import { Truck } from "lucide-react";
import SubPageHeader from "@/app/components/shared/SubPageHeader";
import Badge from "@/app/components/shared/Badge";

const BuyerShipments = () => (
  <div className="space-y-8">
    <SubPageHeader
      title="Active Tracking"
      subtitle="Real-time logistics monitoring."
    />
    <div className="space-y-6 max-w-4xl">
      {[
        {
          id: "EH-SH-1021",
          product: "Mango Pickle (x50)",
          progress: 65,
          status: "In Transit",
          eta: "2 days",
        },
        {
          id: "EH-SH-1019",
          product: "Wild Honey (x25)",
          progress: 90,
          status: "Out for Delivery",
          eta: "Today",
        },
        {
          id: "EH-SH-1015",
          product: "Turmeric Powder (x100)",
          progress: 35,
          status: "Processing",
          eta: "5 days",
        },
      ].map((shipment, i) => (
        <motion.div
          key={shipment.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.1 }}
          whileHover={{ scale: 1.01, y: -2 }}
          className="bg-gradient-to-br from-white to-stone-50/50 dark:from-stone-900 dark:to-stone-950/50 p-10 rounded-[3.5rem] border border-stone-200/50 dark:border-stone-800/50 shadow-xl hover:shadow-2xl transition-all backdrop-blur-sm"
        >
          <div className="flex justify-between items-start mb-6">
            <div className="flex items-center gap-5">
              <div className="w-16 h-16 bg-gradient-to-br from-stone-50 to-white dark:from-stone-800 dark:to-stone-900 text-[#2D5A27] rounded-3xl flex items-center justify-center shadow-lg border border-stone-200/50 dark:border-stone-700/50">
                <Truck size={30} />
              </div>
              <div>
                <p className="text-[10px] font-black text-stone-400 uppercase tracking-[0.2em]">
                  {shipment.id}
                </p>
                <h4 className="text-xl font-bold dark:text-white">
                  {shipment.product}
                </h4>
                <p className="text-sm text-stone-500 mt-1">
                  ETA: {shipment.eta}
                </p>
              </div>
            </div>
            <Badge
              variant={
                shipment.progress > 80 ? "success" : "info"
              }
            >
              {shipment.status}
            </Badge>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="font-bold text-stone-600 dark:text-stone-400">
                Progress
              </span>
              <span className="font-black text-[#2D5A27]">
                {shipment.progress}%
              </span>
            </div>
            <div className="h-3 w-full bg-gradient-to-r from-stone-100 to-stone-50 dark:from-stone-800 dark:to-stone-900 rounded-full overflow-hidden shadow-inner">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${shipment.progress}%` }}
                transition={{
                  duration: 1,
                  delay: i * 0.2,
                  ease: "easeOut",
                }}
                className="h-full bg-gradient-to-r from-[#2D5A27] via-emerald-600 to-emerald-500 shadow-lg relative overflow-hidden"
              >
                <motion.div
                  animate={{ x: ["0%", "100%"] }}
                  transition={{
                    duration: 1.5,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                />
              </motion.div>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  </div>
);

export default BuyerShipments;
