import {
  FiMapPin,
  FiStar,
  FiUser,
} from "react-icons/fi";

const TestimonialCard = ({ testimonial }) => {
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
      {/* Top */}

      <div className="flex items-center gap-4">

        {/* Avatar */}

        <div
          className="
            flex
            h-16
            w-16
            items-center
            justify-center
            rounded-full
            bg-gray-100
            transition-transform
            duration-300
            group-hover:scale-110
          "
        >
          {testimonial.image ? (
            <img
              src={testimonial.image}
              alt={testimonial.name}
              loading="lazy"
              className="
                h-full
                w-full
                rounded-full
                object-cover
              "
            />
          ) : (
            <FiUser className="text-3xl text-gray-400" />
          )}
        </div>

        {/* User Info */}

        <div className="flex-1">

          <h3
            className="
              text-lg
              font-bold
              text-heading
            "
          >
            {testimonial.name}
          </h3>

          <p
            className="
              text-sm
              text-gray-500
            "
          >
            {testimonial.business}
          </p>

        </div>

      </div>

      {/* Rating */}

      <div
        className="
          mt-6
          flex
          items-center
          gap-1
        "
      >
        {Array.from({ length: testimonial.rating }).map((_, index) => (
          <FiStar
            key={index}
            className="
              fill-yellow-400
              text-yellow-400
            "
          />
        ))}
      </div>

      {/* Review */}

      <p
        className="
          mt-5
          leading-8
          text-gray-600
        "
      >
        "{testimonial.review}"
      </p>

      {/* Footer */}

      <div
        className="
          mt-6
          flex
          items-center
          gap-2
          text-sm
          text-gray-500
        "
      >
        <FiMapPin className="text-primary" />

        <span>{testimonial.location}</span>
      </div>
    </article>
  );
};

export default TestimonialCard;