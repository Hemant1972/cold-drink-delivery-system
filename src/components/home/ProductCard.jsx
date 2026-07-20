import { Link } from "react-router-dom";
import {
  FiArrowRight,
  FiShoppingCart,
  FiStar,
  FiPackage,
} from "react-icons/fi";

const ProductCard = ({ product }) => {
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
        hover:border-primary/20
        hover:shadow-2xl
      "
    >
      {/* Product Image */}

      <div
        className="
          relative
          flex
          h-60
          items-center
          justify-center
          overflow-hidden
          bg-gray-100
        "
      >
        {product.image ? (
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            className="
              h-full
              w-full
              object-contain
              p-6
              transition-transform
              duration-500
              group-hover:scale-105
            "
          />
        ) : (
          <FiPackage
            className="
              text-7xl
              text-gray-300
            "
          />
        )}

        {/* Brand Badge */}

        <span
          className="
            absolute
            left-4
            top-4
            rounded-full
            bg-white
            px-3
            py-1
            text-xs
            font-semibold
            shadow
          "
        >
          {product.brand}
        </span>

        {/* Stock Badge */}

        <span
          className={`
            absolute
            right-4
            top-4
            rounded-full
            px-3
            py-1
            text-xs
            font-semibold
            ${
              product.stock
                ? "bg-green-100 text-green-700"
                : "bg-red-100 text-red-700"
            }
          `}
        >
          {product.stock ? "In Stock" : "Out of Stock"}
        </span>
      </div>

      {/* Content */}

      <div className="p-6">

        {/* Product Name */}

        <h3
          className="
            text-xl
            font-bold
            text-heading
          "
        >
          {product.name}
        </h3>

        {/* Category */}

        <p className="mt-2 text-sm text-gray-500">
          {product.category}
        </p>

        {/* Pack Size */}

        <p className="mt-1 text-sm text-gray-500">
          Pack Size: {product.packSize}
        </p>

        {/* Rating */}

        <div className="mt-4 flex items-center gap-2">

          <FiStar className="fill-yellow-400 text-yellow-400" />

          <span className="font-medium">
            {product.rating}
          </span>

          <span className="text-gray-500">
            ({product.reviews})
          </span>

        </div>

        {/* Price */}

        <div className="mt-5 flex items-center gap-3">

          <span
            className="
              text-2xl
              font-bold
              text-primary
            "
          >
            ₹{product.wholesalePrice}
          </span>

          <span
            className="
              text-gray-400
              line-through
            "
          >
            ₹{product.originalPrice}
          </span>

        </div>

        {/* Buttons */}

        <div className="mt-6 flex gap-3">

          <button
            className="
              flex-1
              rounded-xl
              bg-primary
              px-4
              py-3
              font-semibold
              text-white
              transition-all
              duration-300
              hover:scale-105
            "
          >
            <span className="flex items-center justify-center gap-2">
              <FiShoppingCart />
              Add
            </span>
          </button>

          <Link
            to={`/products/${product.slug}`}
            className="
              flex
              items-center
              justify-center
              rounded-xl
              border
              border-gray-300
              px-4
              transition-all
              duration-300
              hover:border-primary
              hover:text-primary
            "
          >
            <FiArrowRight />
          </Link>

        </div>

      </div>

    </article>
  );
};

export default ProductCard;