import { Link } from "react-router-dom";
import { FaWineBottle } from "react-icons/fa6";

const Logo = () => {
  return (
    <Link
      to="/"
      className="flex items-center gap-3 group select-none"
      aria-label="Cold Drink Delivery Home"
    >
      {/* Logo Icon */}
      <div
        className="
          flex
          h-12
          w-12
          items-center
          justify-center
          rounded-xl
          bg-primary
          text-white
          shadow-md
          transition-all
          duration-300
          group-hover:rotate-6
          group-hover:scale-105
        "
      >
        <FaWineBottle className="text-2xl" />
      </div>

      {/* Logo Text */}
      <div className="leading-tight">
        <h1
          className="
            text-xl
            font-bold
            tracking-wide
            text-heading
            transition-colors
            duration-300
            group-hover:text-primary
          "
        >
          ColdDrink
        </h1>

        <p
          className="
            text-xs
            font-medium
            tracking-widest
            uppercase
            text-gray-500
          "
        >
          Wholesale Delivery
        </p>
      </div>
    </Link>
  );
};

export default Logo;