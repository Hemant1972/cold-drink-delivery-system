import { FiChevronDown } from "react-icons/fi";

const FAQItem = ({
  faq,
  isOpen,
  onToggle,
}) => {
  return (
    <article
      className="
        overflow-hidden
        rounded-2xl
        border
        border-gray-200
        bg-white
        shadow-sm
        transition-all
        duration-300
      "
    >
      {/* Question */}

      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        className="
          flex
          w-full
          items-center
          justify-between
          gap-6
          p-6
          text-left
          transition-colors
          duration-300
          hover:bg-gray-50
        "
      >
        <span
          className="
            text-lg
            font-semibold
            text-heading
          "
        >
          {faq.question}
        </span>

        <FiChevronDown
          className={`
            text-2xl
            text-primary
            transition-transform
            duration-300
            ${isOpen ? "rotate-180" : ""}
          `}
        />
      </button>

      {/* Answer */}

      <div
        className={`
          grid
          transition-all
          duration-300
          ease-in-out
          ${
            isOpen
              ? "grid-rows-[1fr]"
              : "grid-rows-[0fr]"
          }
        `}
      >
        <div className="overflow-hidden">
          <p
            className="
              px-6
              pb-6
              leading-8
              text-gray-600
            "
          >
            {faq.answer}
          </p>
        </div>
      </div>
    </article>
  );
};

export default FAQItem;