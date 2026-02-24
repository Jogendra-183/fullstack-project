import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Search, TrendingUp } from "lucide-react";
import { PRODUCTS } from "@/data/products";
import type { Product } from "@/types";

interface SearchOverlayProps {
  isOpen: boolean;
  onClose: () => void;
}

const SearchOverlay = ({ isOpen, onClose }: SearchOverlayProps) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [results, setResults] = useState<Product[]>([]);

  useEffect(() => {
    if (searchTerm) {
      const filtered = PRODUCTS.filter(
        (p) =>
          p.name
            .toLowerCase()
            .includes(searchTerm.toLowerCase()) ||
          p.category
            .toLowerCase()
            .includes(searchTerm.toLowerCase()),
      );
      setResults(filtered);
    } else {
      setResults([]);
    }
  }, [searchTerm]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-[110] bg-white/98 dark:bg-stone-950/98 backdrop-blur-2xl p-10 flex flex-col items-center overflow-y-auto"
        >
          <motion.button
            onClick={onClose}
            whileHover={{ rotate: 90, scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="absolute top-10 right-10 p-5 rounded-full bg-gradient-to-br from-stone-100 to-stone-50 dark:from-stone-800 dark:to-stone-900 hover:from-stone-200 hover:to-stone-100 transition-all shadow-lg hover:shadow-xl border border-stone-200/50 dark:border-stone-700/50 z-10"
          >
            <X className="w-5 h-5" />
          </motion.button>

          <div className="w-full max-w-4xl mt-20 space-y-12">
            <motion.div
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.1 }}
              className="relative"
            >
              <Search
                className="absolute left-6 top-1/2 -translate-y-1/2 text-stone-400"
                size={32}
              />
              <input
                autoFocus
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search products, categories, collectives..."
                className="w-full bg-transparent border-b-[3px] border-stone-200 dark:border-stone-800 focus:border-[#2D5A27] transition-colors duration-300 py-8 pl-20 text-5xl font-serif outline-none placeholder:text-stone-300 dark:placeholder:text-stone-700"
              />
            </motion.div>

            {searchTerm && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-4"
              >
                <p className="text-sm text-stone-500 font-bold">
                  Found {results.length} results
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {results.map((product, i) => (
                    <motion.div
                      key={product.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.1 }}
                      className="bg-white dark:bg-stone-900 p-6 rounded-3xl border border-stone-200/50 dark:border-stone-800/50 flex gap-4 hover:shadow-xl transition-all cursor-pointer group"
                    >
                      <img
                        src={product.image}
                        className="w-20 h-20 rounded-2xl object-cover"
                        alt=""
                      />
                      <div className="flex-1">
                        <h4 className="font-bold text-lg dark:text-white group-hover:text-[#2D5A27] transition-colors">
                          {product.name}
                        </h4>
                        <p className="text-sm text-stone-500">
                          {product.category} • ₹{product.price}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}

            {!searchTerm && (
              <motion.div
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="grid grid-cols-1 md:grid-cols-2 gap-10"
              >
                <div>
                  <h4 className="text-[10px] font-black uppercase text-stone-400 tracking-[0.3em] mb-6">
                    Trending Searches
                  </h4>
                  <div className="space-y-4">
                    {[
                      "Organic Chili Oil",
                      "Heritage Grains",
                      "Wild Honey",
                    ].map((s, i) => (
                      <motion.div
                        key={s}
                        initial={{ x: -20, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ delay: 0.3 + i * 0.1 }}
                        onClick={() => setSearchTerm(s)}
                        className="flex items-center gap-4 text-2xl font-serif font-bold hover:text-[#2D5A27] cursor-pointer group transition-all duration-300 p-4 rounded-2xl hover:bg-stone-50/80 dark:hover:bg-stone-900/50"
                      >
                        <TrendingUp
                          className="text-stone-300 group-hover:translate-x-2 group-hover:text-[#2D5A27] transition-all duration-300"
                          size={20}
                        />
                        {s}
                      </motion.div>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="text-[10px] font-black uppercase text-stone-400 tracking-[0.3em] mb-6">
                    Popular Categories
                  </h4>
                  <div className="space-y-3">
                    {[
                      "Processed Foods",
                      "Wellness",
                      "Grains",
                      "Spices",
                    ].map((cat, i) => (
                      <motion.div
                        key={cat}
                        initial={{ x: -20, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ delay: 0.4 + i * 0.1 }}
                        onClick={() => setSearchTerm(cat)}
                        className="p-4 bg-gradient-to-r from-stone-50 to-transparent dark:from-stone-900/50 dark:to-transparent rounded-2xl hover:from-emerald-50 dark:hover:from-emerald-950/20 transition-all cursor-pointer border border-stone-200/50 dark:border-stone-800/50 font-bold text-stone-700 dark:text-stone-300 hover:text-[#2D5A27]"
                      >
                        {cat}
                      </motion.div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default SearchOverlay;
