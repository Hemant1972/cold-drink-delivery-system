import SectionContainer from "../common/SectionContainer";
import SectionHeader from "../common/SectionHeader";

// import { Link } from "react-router-dom";
// import { FiArrowRight } from "react-icons/fi";

import BrandCard from "./BrandCard";
import { BRANDS } from "../../constants/brands";

const BrandsSection = () => {
  return (
    <section className="bg-gray-50 py-20">
      <SectionContainer>

        {/* Section Header */}

        <SectionHeader
  align="center"
  badge="TOP BRANDS"
  title="Trusted Beverage"
  highlight="Brands"
  description="
    We supply genuine products from India's most trusted beverage
    brands at competitive wholesale prices.
  "
/>

        {/* Brands Grid */}

        <div
          className="
            grid
            gap-6
            sm:grid-cols-2
            lg:grid-cols-4
          "
        >
          {BRANDS.map((brand) => (
            <BrandCard
              key={brand.id}
              brand={brand}
            />
          ))}
        </div>

      </SectionContainer>
    </section>
  );
};

export default BrandsSection;