import { Link } from "react-router-dom";
import { FiArrowRight } from "react-icons/fi";

import BrandCard from "./BrandCard";
import { BRANDS } from "../../constants/brands";

const BrandsSection = () => {
  return (
    <section className="bg-gray-50 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Section Header */}

        <div className="mb-14 flex flex-col items-center justify-between gap-6 lg:flex-row">

          <div className="max-w-2xl">

            <span
              className="
                inline-block
                rounded-full
                bg-red-100
                px-4
                py-2
                text-sm
                font-semibold
                text-primary
              "
            >
              TOP BRANDS
            </span>

            <h2
              className="
                mt-5
                text-3xl
                font-extrabold
                text-heading
                sm:text-4xl
              "
            >
              Trusted Beverage
              <span className="block text-primary">
                Brands We Deliver
              </span>
            </h2>

            <p
              className="
                mt-5
                max-w-2xl
                text-lg
                leading-8
                text-gray-600
              "
            >
              We supply original products from India's most trusted
              beverage brands with reliable wholesale pricing and
              fast delivery.
            </p>

          </div>

          <Link
            to="/brands"
            className="
              inline-flex
              items-center
              gap-2
              rounded-xl
              bg-primary
              px-6
              py-3
              font-semibold
              text-white
              transition-all
              duration-300
              hover:scale-105
              hover:shadow-lg
            "
          >
            View All Brands

            <FiArrowRight className="text-lg" />
          </Link>

        </div>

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

      </div>
    </section>
  );
};

export default BrandsSection;