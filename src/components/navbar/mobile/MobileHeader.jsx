import { Link } from "react-router-dom";
import { FiX } from "react-icons/fi";
import { FaWineBottle } from "react-icons/fa6";


const MobileHeader = ({ onClose }) => {
  return (
    <div
      className="
        sticky
        top-0
        z-10
        flex
        items-center
        justify-between
        border-b
        border-gray-200
        bg-white
        px-5
        py-4
      "
    >
      {/* Logo */}

      <Link
        to="/"
        onClick={onClose}
        className="flex items-center gap-3 group"
        aria-label="Go to Home"
      >
        {/* Logo Icon */}

        <div
          className="
            flex
            h-11
            w-11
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
          <FaWineBottle className="text-xl" />
        </div>

        {/* Logo Text */}

        <div>
          <h1
            className="
              text-lg
              font-bold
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
              text-[11px]
              uppercase
              tracking-widest
              text-gray-500
            "
          >
            Wholesale Delivery
          </p>
        </div>
      </Link>

      {/* Close Button */}

      <button
        type="button"
        aria-label="Close Menu"
        onClick={onClose}
        className="
          flex
          h-11
          w-11
          items-center
          justify-center
          rounded-full
          border
          border-gray-200
          bg-white
          text-gray-700
          transition-all
          duration-300
          hover:border-primary
          hover:bg-primary
          hover:text-white
        "
      >
        <FiX className="text-2xl" />
      </button>
    </div>
  );
};

export default MobileHeader;