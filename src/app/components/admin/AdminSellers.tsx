import { motion } from "motion/react";
import { Star } from "lucide-react";
import SubPageHeader from "@/app/components/shared/SubPageHeader";
import Badge from "@/app/components/shared/Badge";
import { COLLECTIVES } from "@/data/products";

const AdminSellers = () => (
  <div className="space-y-8">
    <SubPageHeader
      title="Entrepreneur Network"
      subtitle="Global list of rural collectives."
    />
    <div className="bg-gradient-to-br from-white to-stone-50/30 dark:from-stone-900 dark:to-stone-950/30 rounded-[3rem] border border-stone-200/50 dark:border-stone-800/50 overflow-hidden shadow-xl backdrop-blur-sm">
      <table className="w-full text-left">
        <thead>
          <tr className="text-stone-400 text-[10px] font-black uppercase tracking-[0.2em] border-b border-stone-200 dark:border-stone-800 bg-stone-50/50 dark:bg-stone-900/50">
            <th className="p-8">Collective</th>
            <th className="p-8">Region</th>
            <th className="p-8">Members</th>
            <th className="p-8">Rating</th>
            <th className="p-8 text-right">Status</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-stone-100 dark:divide-stone-800">
          {COLLECTIVES.map((s, i) => (
            <motion.tr
              key={i}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              whileHover={{
                backgroundColor: "rgba(0,0,0,0.02)",
              }}
              className="hover:bg-stone-50/50 dark:hover:bg-stone-800/30 transition-colors cursor-pointer"
            >
              <td className="p-8">
                <div className="flex items-center gap-4">
                  <img
                    src={s.image}
                    className="w-12 h-12 rounded-xl object-cover shadow-md"
                    alt=""
                  />
                  <div>
                    <p className="font-bold dark:text-white">
                      {s.name}
                    </p>
                    <p className="text-xs text-stone-500">
                      {s.specialty}
                    </p>
                  </div>
                </div>
              </td>
              <td className="p-8 text-stone-500 font-medium">
                {s.region}
              </td>
              <td className="p-8 font-bold dark:text-white">
                {s.members}
              </td>
              <td className="p-8">
                <div className="flex items-center gap-2">
                  <Star
                    size={16}
                    className="fill-amber-400 text-amber-400"
                  />
                  <span className="font-bold">{s.rating}</span>
                </div>
              </td>
              <td className="p-8 text-right">
                <Badge variant="success">Verified</Badge>
              </td>
            </motion.tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

export default AdminSellers;
