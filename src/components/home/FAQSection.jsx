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
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">

        {/* Section Header */}

        <div className="mb-14 text-center">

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
            FAQ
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
            Frequently Asked
            <span className="block text-primary">
              Questions
            </span>
          </h2>

          <p
            className="
              mx-auto
              mt-5
              max-w-2xl
              text-lg
              leading-8
              text-gray-600
            "
          >
            Find answers to the most common questions about
            wholesale ordering, delivery, pricing and customer
            support.
          </p>

        </div>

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

      </div>
    </section>
  );
};

export default FAQSection;