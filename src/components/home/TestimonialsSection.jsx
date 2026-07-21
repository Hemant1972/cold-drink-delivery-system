import SectionContainer from "../common/SectionContainer";
import SectionHeader from "../common/SectionHeader";

// import { Link } from "react-router-dom";
// import { FiArrowRight } from "react-icons/fi";

import TestimonialCard from "./TestimonialCard";
import { TESTIMONIALS } from "../../constants/testimonials";

const TestimonialsSection = () => {
  return (
    <section className="bg-gray-50 py-20">
      <SectionContainer>

        {/* Section Header */}

        <SectionHeader
        align="center"
  badge="TESTIMONIALS"
  title="Trusted By"
  highlight="Local Retailers"
  description="
    Hundreds of retailers trust our wholesale supply,
    genuine products and timely delivery. Here's what
    our customers say about working with us.
  "
/>

        {/* Testimonials Grid */}

        <div
          className="
            grid
            gap-6
            md:grid-cols-2
            xl:grid-cols-3
          "
        >
          {TESTIMONIALS.map((testimonial) => (
            <TestimonialCard
              key={testimonial.id}
              testimonial={testimonial}
            />
          ))}
        </div>

      </SectionContainer>
    </section>
  );
};

export default TestimonialsSection;