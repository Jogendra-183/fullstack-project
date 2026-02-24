import { motion } from "motion/react";
import { Heart, MapPin as MapPinIcon, Star, ShoppingCart } from "lucide-react";
import { toast } from "sonner";
import Badge from "@/app/components/shared/Badge";
import Button from "@/app/components/shared/Button";
import type { Product } from "@/types";

interface ProductCardProps {
  product: Product;
  onAction: (title: string, message: string) => void;
  delay?: number;
}

const ProductCard = ({ product, onAction, delay = 0 }: ProductCardProps) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay }}
    whileHover={{ y: -8, scale: 1.02 }}
    className="bg-gradient-to-br from-white to-stone-50/50 dark:from-stone-900 dark:to-stone-950/50 rounded-[3rem] overflow-hidden border border-stone-200/50 dark:border-stone-800/50 shadow-lg hover:shadow-2xl p-8 group transition-all duration-500 backdrop-blur-sm relative"
  >
    {product.trending && (
      <div className="absolute top-6 right-6 z-10">
        <Badge variant="warning" pulse>
          Trending
        </Badge>
      </div>
    )}

    <div className="overflow-hidden rounded-2xl mb-6 shadow-lg relative">
      <img
        src={product.image}
        className="h-48 w-full object-cover transition-transform duration-700 group-hover:scale-110"
        alt=""
      />
      <div className="absolute inset-0 bg-gradient-to-t from-stone-900/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
    </div>

    <div className="flex items-start justify-between mb-3">
      <h4 className="text-xl font-serif font-bold dark:text-white flex-1">
        {product.name}
      </h4>
      <motion.button
        whileHover={{ scale: 1.2, rotate: 10 }}
        whileTap={{ scale: 0.9 }}
        className="p-2 rounded-full hover:bg-rose-50 dark:hover:bg-rose-950/20 transition-all"
      >
        <Heart
          size={20}
          className="text-stone-400 hover:text-rose-500 hover:fill-rose-500 transition-all"
        />
      </motion.button>
    </div>

    <div className="flex items-center gap-2 mb-4">
      <Badge variant="success">{product.category}</Badge>
      {product.organic && <Badge variant="info">Organic</Badge>}
    </div>

    <div className="flex items-center gap-2 mb-4 text-sm text-stone-500">
      <MapPinIcon size={16} />
      <span>{product.region}</span>
      <span>•</span>
      <span className="flex items-center gap-1">
        <Star
          size={14}
          className="fill-amber-400 text-amber-400"
        />
        {product.rating}
      </span>
    </div>

    <div className="flex items-end justify-between">
      <div>
        <p className="text-[10px] font-black uppercase text-stone-400 tracking-wider">
          Price
        </p>
        <p className="text-3xl font-bold bg-gradient-to-r from-[#2D5A27] to-emerald-600 bg-clip-text text-transparent">
          ₹{product.price}
        </p>
      </div>
      <Button
        className="px-6"
        onClick={() => {
          onAction(
            "Added to Cart",
            `${product.name} has been added to your procurement pipeline.`,
          );
          toast.success(`${product.name} added to cart!`);
        }}
      >
        <ShoppingCart size={18} />
      </Button>
    </div>
  </motion.div>
);

export default ProductCard;
