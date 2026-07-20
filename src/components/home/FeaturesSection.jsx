import FeatureCard from "./FeatureCard";
import { FEATURES } from "../../constants/features";

const FeaturesSection = () => {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Section Header */}

        <div className="mx-auto mb-14 max-w-3xl text-center">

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
            Everything You Need For
            <span className="block text-primary">
              Wholesale Cold Drink Delivery
            </span>
          </h2>

          <p
            className="
              mt-5
              text-lg
              leading-8
              text-gray-600
            "
          >
            We help retailers order genuine cold drinks at wholesale prices
            with fast delivery, bulk ordering and reliable service across
            Mathura.
          </p>

        </div>

        {/* Cards Grid */}

        <div
          className="
            grid
            gap-6
            sm:grid-cols-2
            lg:grid-cols-3
          "
        >
          {FEATURES.map((feature) => (
            <FeatureCard
              key={feature.id}
              feature={feature}
            />
          ))}
        </div>

      </div>
    </section>
  );
};

export default FeaturesSection;