import SectionContainer from "../common/SectionContainer";
import SectionHeader from "../common/SectionHeader";

import FeatureCard from "./FeatureCard";
import { FEATURES } from "../../constants/features";

const FeaturesSection = () => {
  return (
    <section className="bg-white py-20">
      
      <SectionContainer>        

        <SectionHeader
    align="center"
    badge="WHY CHOOSE US"
    title="Why Choose"
    highlight="Our Wholesale Service"
    description="
        We provide genuine products,
        competitive pricing and reliable
        wholesale delivery across Mathura.
    "
/>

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

      
      </SectionContainer>
    </section>
  );
};

export default FeaturesSection;