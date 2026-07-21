import SectionContainer from "../common/SectionContainer";
import SectionHeader from "../common/SectionHeader";

import { useState } from "react";
import { Link } from "react-router-dom";
import { FiArrowRight } from "react-icons/fi";

import FAQItem from "./FAQItem";
import { FAQS } from "../../constants/faq";

const FAQSection = () => {
  const [activeId, setActiveId] = useState(1);

  const handleToggle = (id) => {
    setActiveId((prev) => (prev === id ? null : id));
  };

  return (
    <section className="bg-white py-20">
      <SectionContainer className="max-w-5xl">

        {/* Section Header */}

        <SectionHeader
  align="center"
  badge="FAQ"
  title="Frequently Asked"
  highlight="Questions"
  description="
    Find answers to the most common questions about wholesale
    ordering, delivery, pricing and customer support.
  "
/>

        {/* FAQ List */}

        <div className="space-y-5">
          {FAQS.map((faq) => (
            <FAQItem
              key={faq.id}
              faq={faq}
              isOpen={activeId === faq.id}
              onToggle={() => handleToggle(faq.id)}
            />
          ))}
        </div>

        {/* Bottom CTA */}

        <div
          className="
            mt-14
            rounded-3xl
            bg-gray-50
            p-8
            text-center
          "
        >
          <h3
            className="
              text-2xl
              font-bold
              text-heading
            "
          >
            Still Have Questions?
          </h3>

          <p
            className="
              mt-3
              text-gray-600
            "
          >
            Our team is ready to help you with wholesale
            orders, pricing and delivery information.
          </p>

          <Link
            to="/contact"
            className="
              mt-6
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
            Contact Us

            <FiArrowRight />
          </Link>

        </div>

      </SectionContainer>
    </section>
  );
};

export default FAQSection;