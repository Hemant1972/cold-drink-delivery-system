import { Link } from "react-router-dom";
import { FiShoppingCart } from "react-icons/fi";

const CartButton = ({ cartCount = 0 }) => {
  return (
    <Link
      to="/cart"
      className="
        relative
        flex
        items-center
        justify-center
        h-11
        w-11
        rounded-full
        border
        border-gray-200
        bg-white
        text-gray-700
        shadow-sm
        transition-all
        duration-300
        hover:border-primary
        hover:bg-primary
        hover:text-white
        hover:shadow-md
      "
      aria-label="Shopping Cart"
    >
      <FiShoppingCart className="text-xl" />

      {cartCount > 0 && (
        <span
          className="
            absolute
            -right-1
            -top-1
            flex
            h-5
            min-w-[20px]
            items-center
            justify-center
            rounded-full
            bg-primary
            px-1
            text-[11px]
            font-bold
            text-white
          "
        >
          {cartCount > 99 ? "99+" : cartCount}
        </span>
      )}
    </Link>
  );
};

export default CartButton;