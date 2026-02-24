import { useState } from "react";
import { Sparkles } from "lucide-react";
import { toast } from "sonner";
import SubPageHeader from "@/app/components/shared/SubPageHeader";
import Button from "@/app/components/shared/Button";

interface FarmerAddProductProps {
  onAction: (title: string, message: string) => void;
}

const FarmerAddProduct = ({ onAction }: FarmerAddProductProps) => {
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    toast.loading("Processing submission...");
    setTimeout(() => {
      toast.dismiss();
      toast.success("Product listed successfully!");
      onAction(
        "Product Listed",
        "Your product is now live on the marketplace.",
      );
      setLoading(false);
    }, 2000);
  };

  return (
    <div className="max-w-5xl space-y-10">
      <SubPageHeader
        title="List New Product"
        subtitle="Add artisanal goods to the marketplace."
      />

      <form onSubmit={handleSubmit}>
        <div className="bg-gradient-to-br from-white to-stone-50/30 dark:from-stone-900 dark:to-stone-950/30 p-16 rounded-[4rem] border border-stone-200/50 dark:border-stone-800/50 shadow-2xl grid grid-cols-1 md:grid-cols-2 gap-12 backdrop-blur-sm">
          <div className="space-y-8">
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase text-stone-400 ml-2 tracking-[0.2em]">
                Product Name
              </label>
              <input
                required
                type="text"
                placeholder="Artisanal Mango Pickle"
                className="w-full p-6 rounded-3xl bg-stone-50 dark:bg-stone-800 border border-stone-200/50 dark:border-stone-700/50 outline-none focus:ring-2 focus:ring-[#2D5A27] transition-all shadow-lg hover:shadow-xl"
              />
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase text-stone-400 ml-2 tracking-[0.2em]">
                Category
              </label>
              <select
                required
                className="w-full p-6 rounded-3xl bg-stone-50 dark:bg-stone-800 border border-stone-200/50 dark:border-stone-700/50 outline-none focus:ring-2 focus:ring-[#2D5A27] transition-all shadow-lg font-medium"
              >
                <option>Processed Foods</option>
                <option>Wellness</option>
                <option>Grains</option>
                <option>Spices</option>
                <option>Natural</option>
              </select>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase text-stone-400 ml-2 tracking-[0.2em]">
                  Price (₹)
                </label>
                <input
                  required
                  type="number"
                  placeholder="450"
                  className="w-full p-6 rounded-3xl bg-stone-50 dark:bg-stone-800 border border-stone-200/50 dark:border-stone-700/50 outline-none focus:ring-2 focus:ring-[#2D5A27] transition-all shadow-lg"
                />
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase text-stone-400 ml-2 tracking-[0.2em]">
                  Stock
                </label>
                <input
                  required
                  type="number"
                  placeholder="100"
                  className="w-full p-6 rounded-3xl bg-stone-50 dark:bg-stone-800 border border-stone-200/50 dark:border-stone-700/50 outline-none focus:ring-2 focus:ring-[#2D5A27] transition-all shadow-lg"
                />
              </div>
            </div>

            <div className="space-y-4">
              <label className="flex items-center gap-3 cursor-pointer group">
                <input
                  type="checkbox"
                  className="w-5 h-5 rounded-lg border-2 border-stone-300 dark:border-stone-700 checked:bg-[#2D5A27] checked:border-[#2D5A27] transition-all cursor-pointer"
                />
                <span className="text-sm font-bold text-stone-600 dark:text-stone-400 group-hover:text-[#2D5A27] transition-colors">
                  Certified Organic
                </span>
              </label>

              <label className="flex items-center gap-3 cursor-pointer group">
                <input
                  type="checkbox"
                  className="w-5 h-5 rounded-lg border-2 border-stone-300 dark:border-stone-700 checked:bg-[#2D5A27] checked:border-[#2D5A27] transition-all cursor-pointer"
                />
                <span className="text-sm font-bold text-stone-600 dark:text-stone-400 group-hover:text-[#2D5A27] transition-colors">
                  Mark as Trending
                </span>
              </label>
            </div>
          </div>

          <div className="space-y-8">
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase text-stone-400 ml-2 tracking-[0.2em]">
                Description
              </label>
              <textarea
                required
                placeholder="Describe your product..."
                className="w-full p-6 h-64 rounded-3xl bg-stone-50 dark:bg-stone-800 border border-stone-200/50 dark:border-stone-700/50 outline-none resize-none focus:ring-2 focus:ring-[#2D5A27] transition-all shadow-lg"
              ></textarea>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase text-stone-400 ml-2 tracking-[0.2em]">
                Product Image URL
              </label>
              <input
                type="url"
                placeholder="https://example.com/image.jpg"
                className="w-full p-6 rounded-3xl bg-stone-50 dark:bg-stone-800 border border-stone-200/50 dark:border-stone-700/50 outline-none focus:ring-2 focus:ring-[#2D5A27] transition-all shadow-lg"
              />
            </div>
          </div>

          <div className="md:col-span-2">
            <Button
              type="submit"
              loading={loading}
              variant="gradient"
              className="w-full py-8 text-xl rounded-[2.5rem]"
            >
              <Sparkles size={24} />
              List Product on Marketplace
            </Button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default FarmerAddProduct;
