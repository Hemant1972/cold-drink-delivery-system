import SectionContainer from "../common/SectionContainer";
import SectionHeader from "../common/SectionHeader";

// import { Link } from "react-router-dom";
// import { FiArrowRight } from "react-icons/fi";

import ProductCard from "./ProductCard";
import { FEATURED_PRODUCTS } from "../../constants/featuredProducts";

const FeaturedProductsSection = () => {
  return (
    <section className="bg-white py-20">
      <SectionContainer>

        {/* Section Header */}      

        <SectionHeader
        align="center"
  badge="FEATURED PRODUCTS"
  title="Popular Wholesale"
  highlight="Cold Drinks"
  description="
    Discover our best-selling beverages available at wholesale prices.
    Order in bulk with genuine products and fast delivery.
  "
/>

        {/* Products Grid */}

        <div
          className="
            grid
            gap-6
            sm:grid-cols-2
            lg:grid-cols-3
            xl:grid-cols-4
          "
        >
          {FEATURED_PRODUCTS.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
            />
          ))}
        </div>

      </SectionContainer>
    </section>
  );
};

export default FeaturedProductsSection;