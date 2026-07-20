const FeatureCard = ({ feature }) => {
  const Icon = feature.icon;

  return (
    <article
      className="
        group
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
      {/* Icon */}

      <div
        className={`
          ${feature.bg}
          mb-6
          flex
          h-16
          w-16
          items-center
          justify-center
          rounded-2xl
          transition-all
          duration-300
          group-hover:scale-110
          group-hover:rotate-3
        `}
      >
        <Icon
          className={`
            ${feature.color}
            text-3xl
          `}
        />
      </div>

      {/* Title */}

      <h3
        className="
          text-xl
          font-bold
          text-heading
        "
      >
        {feature.title}
      </h3>

      {/* Description */}

      <p
        className="
          mt-4
          leading-7
          text-gray-600
        "
      >
        {feature.description}
      </p>
    </article>
  );
};

export default FeatureCard;