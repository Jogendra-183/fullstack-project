import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { Eye, Edit3 } from "lucide-react";
import { toast } from "sonner";
import SubPageHeader from "@/app/components/shared/SubPageHeader";
import SkeletonLoader from "@/app/components/shared/SkeletonLoader";
import Badge from "@/app/components/shared/Badge";
import type { Product } from "@/types";

interface FarmerInventoryProps {
  products: Product[];
}

const FarmerInventory = ({ products }: FarmerInventoryProps) => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => setLoading(false), 1000);
  }, []);

  return (
    <div className="space-y-8">
      <SubPageHeader
        title="Stock & Inventory"
        subtitle="Live tracking of your value-added warehouse."
      />

      {loading ? (
        <div className="space-y-4">
          <SkeletonLoader />
          <SkeletonLoader />
          <SkeletonLoader />
        </div>
      ) : (
        <div className="bg-gradient-to-br from-white to-stone-50/30 dark:from-stone-900 dark:to-stone-950/30 rounded-[3rem] border border-stone-200/50 dark:border-stone-800/50 overflow-hidden shadow-xl backdrop-blur-sm">
          <table className="w-full text-left">
            <thead className="text-stone-400 text-[10px] font-black uppercase tracking-[0.2em] border-b border-stone-200 dark:border-stone-800 bg-stone-50/50 dark:bg-stone-900/50">
              <tr>
                <th className="p-8">Product</th>
                <th className="p-8">Category</th>
                <th className="p-8">Stock</th>
                <th className="p-8">Status</th>
                <th className="p-8 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100 dark:divide-stone-800">
              {products.map((p, i) => (
                <motion.tr
                  key={p.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  whileHover={{
                    backgroundColor: "rgba(0,0,0,0.02)",
                  }}
                  className="hover:bg-stone-50/50 dark:hover:bg-stone-800/30 transition-colors group"
                >
                  <td className="p-8">
                    <div className="flex items-center gap-4">
                      <div className="relative">
                        <img
                          src={p.image}
                          className="w-14 h-14 rounded-2xl object-cover shadow-md border border-stone-200/50 group-hover:scale-110 transition-transform"
                          alt=""
                        />
                        {p.organic && (
                          <div className="absolute -top-1 -right-1 w-4 h-4 bg-emerald-500 rounded-full border-2 border-white dark:border-stone-900" />
                        )}
                      </div>
                      <div>
                        <p className="font-bold dark:text-white">
                          {p.name}
                        </p>
                        <p className="text-xs text-stone-500">
                          {p.seller}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="p-8">
                    <Badge variant="neutral">
                      {p.category}
                    </Badge>
                  </td>
                  <td className="p-8">
                    <div>
                      <p className="font-bold dark:text-white">
                        {p.stock} units
                      </p>
                      <div className="w-32 h-1.5 bg-stone-200 dark:bg-stone-700 rounded-full mt-2 overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{
                            width: `${(p.stock / 250) * 100}%`,
                          }}
                          transition={{
                            duration: 1,
                            delay: i * 0.1,
                          }}
                          className={`h-full rounded-full ${p.stock < 50 ? "bg-rose-500" : p.stock < 100 ? "bg-amber-500" : "bg-emerald-500"}`}
                        />
                      </div>
                    </div>
                  </td>
                  <td className="p-8">
                    <Badge
                      variant={
                        p.stock < 50 ? "warning" : "success"
                      }
                    >
                      {p.stock < 50 ? "Low Stock" : "In Stock"}
                    </Badge>
                  </td>
                  <td className="p-8 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <motion.button
                        whileHover={{ scale: 1.1, rotate: 5 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() =>
                          toast.info(`Viewing ${p.name}`)
                        }
                        className="p-3 text-stone-400 hover:text-blue-600 rounded-xl hover:bg-blue-50 dark:hover:bg-blue-950/20 transition-all"
                      >
                        <Eye size={18} />
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.1, rotate: -5 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() =>
                          toast.success(`Editing ${p.name}`)
                        }
                        className="p-3 text-stone-400 hover:text-[#2D5A27] rounded-xl hover:bg-emerald-50 dark:hover:bg-emerald-950/20 transition-all"
                      >
                        <Edit3 size={18} />
                      </motion.button>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default FarmerInventory;
