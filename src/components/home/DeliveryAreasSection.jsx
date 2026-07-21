import { Link } from "react-router-dom";
import { FiArrowRight } from "react-icons/fi";

import DeliveryAreaCard from "./DeliveryAreaCard";
import { DELIVERY_AREAS } from "../../constants/deliveryAreas";

const DeliveryAreasSection = () => {
  return (
    <section className="bg-white py-20">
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
              DELIVERY AREAS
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
              Fast Delivery Across
              <span className="block text-primary">
                Mathura Region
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
              We provide reliable wholesale cold drink delivery
              to retailers across Mathura and nearby towns with
              timely service and genuine products.
            </p>

          </div>

          <Link
            to="/contact"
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
            Check Availability

            <FiArrowRight className="text-lg" />
          </Link>

        </div>

        {/* Areas Grid */}

        <div
          className="
            grid
            gap-6
            sm:grid-cols-2
            lg:grid-cols-3
            xl:grid-cols-4
          "
        >
          {DELIVERY_AREAS.map((area) => (
            <DeliveryAreaCard
              key={area.id}
              area={area}
            />
          ))}
        </div>

      </div>
    </section>
  );
};

export default DeliveryAreasSection;