import SectionBadge from "./SectionBadge";

const SectionHeader = ({
  badge,
  title,
  highlight,
  description,
  align = "left",
  children,
}) => {
  const center = align === "center";

  return (
    <div
      className={`
        ${center ? "text-center mx-auto max-w-3xl" : "max-w-2xl"}
      `}
    >
      {badge && (
        <SectionBadge>
          {badge}
        </SectionBadge>
      )}

      <h2
        className="
          mt-5
          text-3xl
          font-extrabold
          text-heading
          sm:text-4xl
        "
      >
        {title}

        {highlight && (
          <span className="block text-primary">
            {highlight}
          </span>
        )}
      </h2>

      {description && (
        <p
          className="
            mt-5
            text-lg
            leading-8
            text-gray-600
          "
        >
          {description}
        </p>
      )}

      {children}
    </div>
  );
};

export default SectionHeader;