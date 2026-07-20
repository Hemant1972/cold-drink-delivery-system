import { Link } from "react-router-dom";
import { FiArrowRight } from "react-icons/fi";

const CategoryCard = ({ category }) => {
  const Icon = category.icon;

  return (
    <article
      className="
        group
        overflow-hidden
        rounded-3xl
        border
        border-gray-200
        bg-white
        shadow-sm
        transition-all
        duration-300
        hover:-translate-y-2
        hover:shadow-2xl
        hover:border-primary/20
      "
    >
      {/* Image Placeholder */}

      <div
        className="
          flex
          h-48
          items-center
          justify-center
          overflow-hidden
          bg-gray-100
        "
      >
        {category.image ? (
          <img
            src={category.image}
            alt={category.title}
            loading="lazy"
            className="
              h-full
              w-full
              object-cover
              transition-transform
              duration-500
              group-hover:scale-110
            "
          />
        ) : (
          <div
            className={`
              ${category.bg}
              flex
              h-20
              w-20
              items-center
              justify-center
              rounded-2xl
            `}
          >
            <Icon
              className={`
                ${category.color}
                text-4xl
              `}
            />
          </div>
        )}
      </div>

      {/* Content */}

      <div className="p-6">

        <div
          className={`
            ${category.bg}
            mb-4
            inline-flex
            h-14
            w-14
            items-center
            justify-center
            rounded-xl
          `}
        >
          <Icon
            className={`
              ${category.color}
              text-2xl
            `}
          />
        </div>

        <h3
          className="
            text-xl
            font-bold
            text-heading
          "
        >
          {category.title}
        </h3>

        <p
          className="
            mt-3
            text-gray-600
            leading-7
          "
        >
          {category.description}
        </p>

        <Link
          to={`/categories/${category.slug}`}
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
          Explore Category

          <FiArrowRight />
        </Link>

      </div>
    </article>
  );
};

export default CategoryCard;