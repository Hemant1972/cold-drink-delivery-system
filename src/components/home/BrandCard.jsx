import { Link } from "react-router-dom";
import {
  FiArrowRight,
  FiPackage,
} from "react-icons/fi";

const BrandCard = ({ brand }) => {
  return (
    <article
      className="
        group
        overflow-hidden
        rounded-3xl
        border
        border-gray-200
        bg-white
        p-8
        shadow-sm
        transition-all
        duration-300
        hover:-translate-y-2
        hover:border-primary/20
        hover:shadow-2xl
      "
    >
      {/* Logo */}

      <div
        className="
          flex
          h-24
          items-center
          justify-center
          rounded-2xl
          bg-gray-100
          transition-all
          duration-300
          group-hover:bg-red-50
        "
      >
        {brand.logo ? (
          <img
            src={brand.logo}
            alt={brand.name}
            loading="lazy"
            className="
              h-14
              object-contain
              transition-transform
              duration-300
              group-hover:scale-110
            "
          />
        ) : (
          <FiPackage
            className="
              text-5xl
              text-gray-300
              transition-transform
              duration-300
              group-hover:scale-110
            "
          />
        )}
      </div>

      {/* Brand Name */}

      <h3
        className="
          mt-6
          text-xl
          font-bold
          text-heading
        "
      >
        {brand.name}
      </h3>

      {/* Description */}

      <p
        className="
          mt-3
          min-h-[56px]
          text-gray-600
          leading-7
        "
      >
        {brand.description}
      </p>

      {/* Button */}

      <Link
        to={`/brands/${brand.slug}`}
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
        View Products

        <FiArrowRight />
      </Link>
    </article>
  );
};

export default BrandCard;