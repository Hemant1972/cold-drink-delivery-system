import { Link } from "react-router-dom";
import { FiArrowRight } from "react-icons/fi";

import WhyChooseCard from "./WhyChooseCard";
import { WHY_CHOOSE_US } from "../../constants/whyChooseUs";

const WhyChooseUsSection = () => {
  return (
    <section className="bg-gray-50 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Section Header */}

        <div className="mb-14 flex flex-col items-center justify-between gap-8 lg:flex-row">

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
              WHY CHOOSE US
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
              Built For
              <span className="block text-primary">
                Wholesale Businesses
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
              We focus on delivering genuine products,
              competitive wholesale pricing and reliable
              service so retailers can restock with confidence.
            </p>

          </div>

          <Link
            to="/about"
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
            Learn More

            <FiArrowRight className="text-lg" />
          </Link>

        </div>

        {/* Cards */}

        <div
          className="
            grid
            gap-6
            sm:grid-cols-2
            lg:grid-cols-3
          "
        >
          {WHY_CHOOSE_US.map((item) => (
            <WhyChooseCard
              key={item.id}
              item={item}
            />
          ))}
        </div>

      </div>
    </section>
  );
};

export default WhyChooseUsSection;