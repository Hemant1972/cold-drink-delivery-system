import HeroButtons from "./HeroButtons";
import HeroStats from "./HeroStats";


import {
  HERO_CONTENT,
  HERO_FEATURES,
} from "../../constants/hero";




const HeroContent = () => {
  return (
   // <div className="max-w-2xl">
   <div className="max-w-2xl space-y-8">

      {/* Badge */}

      <div
        className="
          inline-flex
          items-center
          rounded-full
          bg-red-100
          px-4
          py-2
          text-sm
          font-medium
          text-primary
        "
      >
        {/* 🚚 Wholesale Cold Drink Delivery in Mathura */}
        {HERO_CONTENT.badge}
      </div>

      {/* Heading */}

      <h1
        className="
          mt-6
          text-4xl
          font-extrabold
          leading-tight
          text-heading
          sm:text-5xl
          lg:text-6xl
        "
      >
        <h1
  className="
    mt-6
    text-4xl
    font-extrabold
    leading-tight
    text-heading
    sm:text-5xl
    lg:text-6xl
  "
>
  {HERO_CONTENT.heading.line1}

  <span className="block text-primary">
    {HERO_CONTENT.heading.highlight}
  </span>
</h1>
      </h1>

      {/* Description */}
     <p
  className="
    mt-6
    max-w-xl
    text-lg
    leading-8
    text-gray-600
  "
>
  {HERO_CONTENT.description}
</p>

      {/* Features */}
<div
  className="
    mt-8
    flex
    flex-wrap
    gap-3
  "
>
  {HERO_FEATURES.map((feature) => (
    <span
      key={feature.id}
      className={`
        rounded-full
        px-4
        py-2
        text-sm
        font-medium
        ${feature.bg}
        ${feature.color}
      `}
    >
      ✔ {feature.text}
    </span>
  ))}
</div>

      <HeroButtons />
      <HeroStats />

    </div>
  );
};

export default HeroContent;