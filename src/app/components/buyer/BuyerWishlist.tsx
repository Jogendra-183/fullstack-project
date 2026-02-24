import SubPageHeader from "@/app/components/shared/SubPageHeader";
import ProductCard from "@/app/components/marketplace/ProductCard";
import { PRODUCTS } from "@/data/products";

const BuyerWishlist = () => (
  <div className="space-y-8">
    <SubPageHeader
      title="My Collections"
      subtitle="Artisanal products you've saved."
    />
    <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
      {PRODUCTS.slice(0, 3).map((p, i) => (
        <ProductCard
          key={p.id}
          product={p}
          onAction={() => {}}
          delay={i * 0.1}
        />
      ))}
    </div>
  </div>
);

export default BuyerWishlist;
