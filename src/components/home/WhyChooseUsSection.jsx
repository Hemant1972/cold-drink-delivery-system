import SectionContainer from "../common/SectionContainer";
import SectionHeader from "../common/SectionHeader";

// import { Link } from "react-router-dom";
// import { FiArrowRight } from "react-icons/fi";

import WhyChooseCard from "./WhyChooseCard";
import { WHY_CHOOSE_US } from "../../constants/whyChooseUs";

const WhyChooseUsSection = () => {
  return (
    <section className="bg-gray-50 py-20">
      <SectionContainer>

        {/* Section Header */}

        <SectionHeader
        align="center"
  badge="WHY CHOOSE US"
  title="Built For"
  highlight="Wholesale Businesses"
  description="
    We focus on delivering genuine products, competitive wholesale
    pricing and reliable service so retailers can restock with confidence.
  "
/>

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

      </SectionContainer>
    </section>
  );
};

export default WhyChooseUsSection;