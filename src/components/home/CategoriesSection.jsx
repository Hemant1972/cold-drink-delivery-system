import CategoryCard from "./CategoryCard";
import { CATEGORIES } from "../../constants/categories";

const CategoriesSection = () => {
  return (
    <section className="bg-gray-50 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Section Header */}

        <div className="mx-auto mb-14 max-w-3xl text-center">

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
            OUR CATEGORIES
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
            Explore Our
            <span className="block text-primary">
              Product Categories
            </span>
          </h2>

          <p
            className="
              mt-5
              text-lg
              leading-8
              text-gray-600
            "
          >
            Browse wholesale cold drinks by category and find the right
            products for your retail store or business.
          </p>

        </div>

        {/* Categories Grid */}

        <div
          className="
            grid
            gap-6
            sm:grid-cols-2
            lg:grid-cols-3
          "
        >
          {CATEGORIES.map((category) => (
            <CategoryCard
              key={category.id}
              category={category}
            />
          ))}
        </div>

      </div>
    </section>
  );
};

export default CategoriesSection;