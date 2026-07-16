import { Link } from "react-router-dom";

const AuthButtons = () => {
  return (
    <div className="hidden lg:flex items-center gap-3">
      {/* Login Button */}
      <Link
        to="/login"
        className="
          px-5
          py-2
          rounded-lg
          border
          border-primary
          text-primary
          font-medium
          transition-all
          duration-300
          hover:bg-primary
          hover:text-white
          hover:shadow-md
        "
      >
        Login
      </Link>

      {/* Register Button */}
      <Link
        to="/register"
        className="
          px-5
          py-2
          rounded-lg
          bg-primary
          text-white
          font-medium
          transition-all
          duration-300
          hover:bg-red-700
          hover:shadow-lg
        "
      >
        Register
      </Link>
    </div>
  );
};

export default AuthButtons;