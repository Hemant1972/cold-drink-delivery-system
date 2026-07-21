import SectionContainer from "../common/SectionContainer";
import SectionHeader from "../common/SectionHeader";

// import { Link } from "react-router-dom";
// import { FiArrowRight } from "react-icons/fi";

import DeliveryAreaCard from "./DeliveryAreaCard";
import { DELIVERY_AREAS } from "../../constants/deliveryAreas";

const DeliveryAreasSection = () => {
  return (
    <section className="bg-white py-20">
      <SectionContainer>

        {/* Section Header */}

        <SectionHeader
        align="center"
  badge="DELIVERY AREAS"
  title="Fast Delivery Across"
  highlight="Mathura Region"
  description="
    We provide reliable wholesale cold drink delivery to retailers
    across Mathura and nearby towns with timely service and genuine
    products.
  "
/>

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

      </SectionContainer>
    </section>
  );
};

export default DeliveryAreasSection;