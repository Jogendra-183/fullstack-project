import { useState } from "react";
import { motion } from "motion/react";
import { Package } from "lucide-react";
import { toast } from "sonner";
import FilterPanel from "@/app/components/marketplace/FilterPanel";
import ProductCard from "@/app/components/marketplace/ProductCard";
import LiveIndicator from "@/app/components/shared/LiveIndicator";
import { PRODUCTS } from "@/data/products";
import type { FilterState } from "@/types";

interface BuyerOverviewProps {
  triggerSuccess: (title: string, message: string) => void;
}

const BuyerOverview = ({ triggerSuccess }: BuyerOverviewProps) => {
  const [filters, setFilters] = useState<FilterState>({
    category: "All",
    region: "All",
    organic: false,
    trending: false,
  });
  const [filteredProducts, setFilteredProducts] = useState(PRODUCTS);

  const applyFilters = () => {
    let filtered = PRODUCTS;

    if (filters.category !== "All") {
      filtered = filtered.filter(
        (p) => p.category === filters.category,
      );
    }
    if (filters.region !== "All") {
      filtered = filtered.filter(
        (p) => p.region === filters.region,
      );
    }
    if (filters.organic) {
      filtered = filtered.filter((p) => p.organic);
    }
    if (filters.trending) {
      filtered = filtered.filter((p) => p.trending);
    }

    setFilteredProducts(filtered);
    toast.success(`Showing ${filtered.length} products`);
  };

  return (
    <div className="space-y-12">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-5xl font-serif font-bold bg-gradient-to-br from-stone-900 via-stone-800 to-stone-700 dark:from-white dark:via-stone-100 dark:to-stone-300 bg-clip-text text-transparent tracking-tight">
            Global Marketplace
          </h1>
          <p className="text-stone-500 mt-2 text-lg">
            Verified artisanal goods from rural entrepreneurs
          </p>
        </div>
        <LiveIndicator />
      </div>

      <FilterPanel
        filters={filters}
        setFilters={setFilters}
        onApply={applyFilters}
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
        {filteredProducts.map((p, i) => (
          <ProductCard
            key={p.id}
            product={p}
            onAction={triggerSuccess}
            delay={i * 0.1}
          />
        ))}
      </div>

      {filteredProducts.length === 0 && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center py-20"
        >
          <div className="w-24 h-24 bg-stone-100 dark:bg-stone-800 rounded-full flex items-center justify-center mx-auto mb-6">
            <Package size={40} className="text-stone-400" />
          </div>
          <h3 className="text-2xl font-bold text-stone-700 dark:text-stone-300 mb-2">
            No products found
          </h3>
          <p className="text-stone-500">
            Try adjusting your filters
          </p>
        </motion.div>
      )}
    </div>
  );
};

export default BuyerOverview;
