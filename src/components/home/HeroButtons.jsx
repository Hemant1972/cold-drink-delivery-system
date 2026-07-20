import { Link } from "react-router-dom";
import { FiArrowRight, FiPhoneCall } from "react-icons/fi";
import { HERO_CONTENT } from "../../constants/hero";

const HeroButtons = () => {
  return (
    <div className="mt-8 flex flex-col gap-4 sm:flex-row">

      {/* Shop Now */}

      <Link
        // to="/products"
        to={HERO_CONTENT.buttons.primary.link}
        className="
          inline-flex
          items-center
          justify-center
          gap-2
          rounded-xl
          bg-primary
          px-7
          py-3.5
          text-base
          font-semibold
          text-white
          shadow-lg
          transition-all
          duration-300
          hover:-translate-y-1
          hover:shadow-xl
        "
      >
        {/* Shop Now */}

        {HERO_CONTENT.buttons.primary.text}

        <FiArrowRight className="text-lg" />
      </Link>

      {/* Contact */}

      <Link
        // to="/contact"
        to={HERO_CONTENT.buttons.secondary.link}
        className="
          inline-flex
          items-center
          justify-center
          gap-2
          rounded-xl
          border
          border-primary
          bg-white
          px-7
          py-3.5
          text-base
          font-semibold
          text-primary
          transition-all
          duration-300
          hover:bg-primary
          hover:text-white
        "
      >
        {/* Contact Us */}
        {HERO_CONTENT.buttons.secondary.text}


        <FiPhoneCall />
      </Link>

    </div>
  );
};

export default HeroButtons;