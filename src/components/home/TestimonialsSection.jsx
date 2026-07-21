import { Link } from "react-router-dom";
import { FiArrowRight } from "react-icons/fi";

import TestimonialCard from "./TestimonialCard";
import { TESTIMONIALS } from "../../constants/testimonials";

const TestimonialsSection = () => {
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
              TESTIMONIALS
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
              Trusted By
              <span className="block text-primary">
                Local Retailers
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
              Hundreds of retailers trust our wholesale supply,
              genuine products and timely delivery. Here's what
              some of our customers say.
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
            View All Reviews

            <FiArrowRight className="text-lg" />
          </Link>

        </div>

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

      </div>
    </section>
  );
};

export default TestimonialsSection;