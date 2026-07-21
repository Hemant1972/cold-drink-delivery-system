import { Link } from "react-router-dom";
import {
  FiArrowRight,
  FiCheckCircle,
} from "react-icons/fi";

const DeliveryAreaCard = ({ area }) => {
  const Icon = area.icon;

  return (
    <article
      className="
        group
        overflow-hidden
        rounded-3xl
        border
        border-gray-200
        bg-white
        p-6
        shadow-sm
        transition-all
        duration-300
        hover:-translate-y-2
        hover:border-primary/20
        hover:shadow-2xl
      "
    >
      {/* Top */}

      <div className="flex items-start justify-between">

        {/* Icon */}

        <div
          className={`
            ${area.bg}
            flex
            h-16
            w-16
            items-center
            justify-center
            rounded-2xl
            transition-all
            duration-300
            group-hover:scale-110
            group-hover:rotate-6
          `}
        >
          <Icon
            className={`
              ${area.color}
              text-3xl
            `}
          />
        </div>

        {/* Availability */}

        <span
          className={`
            rounded-full
            px-3
            py-1
            text-xs
            font-semibold
            ${
              area.available
                ? "bg-green-100 text-green-700"
                : "bg-red-100 text-red-700"
            }
          `}
        >
          {area.available ? "Available" : "Coming Soon"}
        </span>

      </div>

      {/* Area Name */}

      <h3
        className="
          mt-6
          text-2xl
          font-bold
          text-heading
        "
      >
        {area.name}
      </h3>

      {/* Description */}

      <p
        className="
          mt-3
          min-h-[72px]
          leading-7
          text-gray-600
        "
      >
        {area.description}
      </p>

      {/* Delivery Time */}

      <div
        className="
          mt-5
          flex
          items-center
          gap-2
          rounded-xl
          bg-gray-50
          p-3
        "
      >
        <FiCheckCircle
          className="
            text-lg
            text-green-600
          "
        />

        <span
          className="
            text-sm
            font-medium
            text-gray-700
          "
        >
          Delivery: {area.deliveryTime}
        </span>
      </div>

      {/* Button */}

      <Link
        to="/contact"
        className="
          mt-6
          inline-flex
          items-center
          gap-2
          font-semibold
          text-primary
          transition-all
          duration-300
          group-hover:gap-3
        "
      >
        Check Delivery

        <FiArrowRight />
      </Link>
    </article>
  );
};

export default DeliveryAreaCard;