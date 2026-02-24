import { motion } from "motion/react";
import { Filter as FilterIcon } from "lucide-react";
import type { FilterState } from "@/types";

interface FilterPanelProps {
  filters: FilterState;
  setFilters: (filters: FilterState) => void;
  onApply: () => void;
}

const FilterPanel = ({ filters, setFilters, onApply }: FilterPanelProps) => {
  const categories = [
    "All",
    "Processed Foods",
    "Wellness",
    "Grains",
    "Spices",
    "Natural",
  ];
  const regions = [
    "All",
    "Kerala",
    "Andhra",
    "Himachal",
    "Karnataka",
    "Tamil Nadu",
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white dark:bg-stone-900 p-8 rounded-[2.5rem] border border-stone-200/50 dark:border-stone-800/50 shadow-xl mb-8"
    >
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-gradient-to-br from-indigo-50 to-indigo-100 dark:from-indigo-950/30 dark:to-indigo-900/20 rounded-xl">
            <FilterIcon
              size={20}
              className="text-indigo-600 dark:text-indigo-400"
            />
          </div>
          <h3 className="text-lg font-bold dark:text-white">
            Advanced Filters
          </h3>
        </div>
        <button
          onClick={() =>
            setFilters({
              category: "All",
              region: "All",
              organic: false,
              trending: false,
            })
          }
          className="text-sm text-stone-500 hover:text-[#2D5A27] font-bold transition-colors"
        >
          Reset All
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="space-y-2">
          <label className="text-[10px] font-black uppercase text-stone-400 tracking-wider ml-2">
            Category
          </label>
          <select
            value={filters.category}
            onChange={(e) =>
              setFilters({
                ...filters,
                category: e.target.value,
              })
            }
            className="w-full p-4 rounded-2xl bg-stone-50 dark:bg-stone-800 border border-stone-200/50 dark:border-stone-700/50 outline-none focus:ring-2 focus:ring-[#2D5A27] transition-all font-medium"
          >
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-2">
          <label className="text-[10px] font-black uppercase text-stone-400 tracking-wider ml-2">
            Region
          </label>
          <select
            value={filters.region}
            onChange={(e) =>
              setFilters({ ...filters, region: e.target.value })
            }
            className="w-full p-4 rounded-2xl bg-stone-50 dark:bg-stone-800 border border-stone-200/50 dark:border-stone-700/50 outline-none focus:ring-2 focus:ring-[#2D5A27] transition-all font-medium"
          >
            {regions.map((reg) => (
              <option key={reg} value={reg}>
                {reg}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-4">
          <label className="text-[10px] font-black uppercase text-stone-400 tracking-wider ml-2">
            Tags
          </label>
          <label className="flex items-center gap-3 cursor-pointer group">
            <input
              type="checkbox"
              checked={filters.organic}
              onChange={(e) =>
                setFilters({
                  ...filters,
                  organic: e.target.checked,
                })
              }
              className="w-5 h-5 rounded-lg border-2 border-stone-300 dark:border-stone-700 checked:bg-[#2D5A27] checked:border-[#2D5A27] transition-all cursor-pointer"
            />
            <span className="text-sm font-bold text-stone-600 dark:text-stone-400 group-hover:text-[#2D5A27] transition-colors">
              Organic Only
            </span>
          </label>
          <label className="flex items-center gap-3 cursor-pointer group">
            <input
              type="checkbox"
              checked={filters.trending}
              onChange={(e) =>
                setFilters({
                  ...filters,
                  trending: e.target.checked,
                })
              }
              className="w-5 h-5 rounded-lg border-2 border-stone-300 dark:border-stone-700 checked:bg-[#2D5A27] checked:border-[#2D5A27] transition-all cursor-pointer"
            />
            <span className="text-sm font-bold text-stone-600 dark:text-stone-400 group-hover:text-[#2D5A27] transition-colors">
              Trending
            </span>
          </label>
        </div>

        <div className="flex items-end">
          <button
            onClick={onApply}
            className="w-full px-6 py-4 bg-gradient-to-r from-[#2D5A27] to-emerald-600 text-white rounded-2xl font-bold hover:shadow-xl transition-all hover:-translate-y-0.5"
          >
            Apply Filters
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default FilterPanel;
