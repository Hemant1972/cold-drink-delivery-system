import { Link } from "react-router-dom";

import { CTA_CONTENT } from "../../constants/cta";

const CTASection = () => {
  return (
    <section
      className="
        relative
        overflow-hidden
        bg-gradient-to-r
        from-red-600
        via-red-500
        to-orange-500
        py-20
        text-white
      "
    >
      {/* Background Blobs */}

      <div
        className="
          absolute
          -top-24
          -left-24
          h-72
          w-72
          rounded-full
          bg-white/10
          blur-3xl
        "
      />

      <div
        className="
          absolute
          -bottom-24
          -right-24
          h-72
          w-72
          rounded-full
          bg-white/10
          blur-3xl
        "
      />

      <div
        className="
          relative
          mx-auto
          grid
          max-w-7xl
          gap-14
          px-4
          sm:px-6
          lg:grid-cols-2
          lg:px-8
        "
      >
        {/* Left */}

        <div>

          <span
            className="
              inline-block
              rounded-full
              bg-white/20
              px-4
              py-2
              text-sm
              font-semibold
              backdrop-blur
            "
          >
            {CTA_CONTENT.badge}
          </span>

          <h2
            className="
              mt-6
              text-4xl
              font-extrabold
              leading-tight
              sm:text-5xl
            "
          >
            {CTA_CONTENT.heading.line1}

            <span className="block">
              {CTA_CONTENT.heading.highlight}
            </span>
          </h2>

          <p
            className="
              mt-6
              max-w-xl
              text-lg
              leading-8
              text-red-100
            "
          >
            {CTA_CONTENT.description}
          </p>

          {/* Highlights */}

          <div
            className="
              mt-8
              flex
              flex-wrap
              gap-3
            "
          >
            {CTA_CONTENT.highlights.map((item) => (
              <span
                key={item}
                className="
                  rounded-full
                  border
                  border-white/20
                  bg-white/10
                  px-4
                  py-2
                  text-sm
                  backdrop-blur
                "
              >
                ✔ {item}
              </span>
            ))}
          </div>

        </div>

        {/* Right */}

        <div
          className="
            rounded-3xl
            border
            border-white/20
            bg-white/10
            p-8
            backdrop-blur-xl
          "
        >
          <h3
            className="
              text-2xl
              font-bold
            "
          >
            Contact Our Wholesale Team
          </h3>

          <p
            className="
              mt-3
              text-red-100
            "
          >
            Choose your preferred way to connect with us.
          </p>

          <div
            className="
              mt-8
              grid
              gap-4
            "
          >
            {CTA_CONTENT.actions.map((action) => {
              const Icon = action.icon;

              const classes = `
                flex
                items-center
                justify-center
                gap-3
                rounded-xl
                px-6
                py-4
                font-semibold
                transition-all
                duration-300
                hover:scale-[1.02]
              `;

              if (
                action.link.startsWith("http") ||
                action.link.startsWith("tel:") ||
                action.link.startsWith("mailto:")
              ) {
                return (
                  <a
                    key={action.id}
                    href={action.link}
                    target={
                      action.link.startsWith("http")
                        ? "_blank"
                        : undefined
                    }
                    rel="noopener noreferrer"
                    className={`${classes}
                      ${
                        action.variant === "primary"
                          ? "bg-white text-primary hover:bg-gray-100"
                          : action.variant === "secondary"
                          ? "bg-green-500 text-white hover:bg-green-600"
                          : "border border-white bg-transparent text-white hover:bg-white hover:text-primary"
                      }
                    `}
                  >
                    <Icon className="text-xl" />
                    {action.title}
                  </a>
                );
              }

              return (
                <Link
                  key={action.id}
                  to={action.link}
                  className={`${classes}
                    border
                    border-white
                    text-white
                    hover:bg-white
                    hover:text-primary
                  `}
                >
                  <Icon className="text-xl" />
                  {action.title}
                </Link>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
};

export default CTASection;