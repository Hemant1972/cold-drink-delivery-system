import SectionContainer from "../common/SectionContainer";
import SectionHeader from "../common/SectionHeader";

import CategoryCard from "./CategoryCard";
import { CATEGORIES } from "../../constants/categories";

const CategoriesSection = () => {
  return (
    <section className="bg-gray-50 py-20">
      <SectionContainer>

        {/* Section Header */}
        <SectionHeader
  align="center"
  badge="CATEGORIES"
  title="Browse Products By"
  highlight="Category"
  description="
    Explore our wide range of wholesale beverages including soft drinks,
    juices, energy drinks and packaged drinking water.
  "
/>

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

     </SectionContainer>
    </section>
  );
};

export default CategoriesSection;