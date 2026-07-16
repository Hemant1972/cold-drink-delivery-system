import { Link } from "react-router-dom";
// import {
//   FiLogIn,
//   FiUserPlus,
//   FiUser,
//   FiLogOut,
//   FiMapPin,
// } from "react-icons/fi";
import {
  FiLogIn,
  FiUserPlus,
  FiLogOut,
  FiMapPin,
} from "react-icons/fi";

const MobileFooter = ({
  isAuthenticated = false,
  user = null,
  onLogout,
  onClose,
}) => {
  return (
    <div className="mt-auto border-t border-gray-200 bg-gray-50 p-5">

      {/* Delivery Area */}

      <div className="mb-5 flex items-center gap-2 text-sm text-gray-600">
        <FiMapPin className="text-primary" />

        <span>
          Delivering in <strong>Mathura, Vrindavan, Govardhan, Raya,
          Baldeo, Kosi & Chhata</strong>
        </span>
      </div>

      {/* Guest */}

      {!isAuthenticated ? (
        <div className="grid grid-cols-2 gap-3">

          <Link
            to="/login"
            onClick={onClose}
            className="
              flex
              items-center
              justify-center
              gap-2
              rounded-xl
              border
              border-primary
              py-3
              font-medium
              text-primary
              transition
              hover:bg-primary
              hover:text-white
            "
          >
            <FiLogIn />

            Login
          </Link>

          <Link
            to="/register"
            onClick={onClose}
            className="
              flex
              items-center
              justify-center
              gap-2
              rounded-xl
              bg-primary
              py-3
              font-medium
              text-white
              transition
              hover:bg-red-700
            "
          >
            <FiUserPlus />

            Register
          </Link>

        </div>
      ) : (
        <div className="space-y-3">

          {/* User */}

          <Link
            to="/profile"
            onClick={onClose}
            className="
              flex
              items-center
              gap-3
              rounded-xl
              border
              border-gray-200
              bg-white
              px-4
              py-3
              transition
              hover:border-primary
            "
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-white font-semibold">
              {user?.name?.charAt(0)?.toUpperCase() || "U"}
            </div>

            <div>
              <p className="font-semibold text-heading">
                {user?.name || "Buyer"}
              </p>

              <p className="text-xs text-gray-500">
                View Profile
              </p>
            </div>
          </Link>

          {/* Logout */}

          <button
            onClick={() => {
              onClose?.();

              onLogout?.();
            }}
            className="
              flex
              w-full
              items-center
              justify-center
              gap-2
              rounded-xl
              border
              border-red-200
              py-3
              font-medium
              text-red-600
              transition
              hover:bg-red-50
            "
          >
            <FiLogOut />

            Logout
          </button>

        </div>
      )}

      {/* Footer */}

      <div className="mt-6 border-t border-gray-200 pt-4 text-center">

        <p className="text-xs text-gray-500">
          ColdDrink Wholesale Delivery
        </p>

        <p className="mt-1 text-[11px] text-gray-400">
          Version 1.0.0
        </p>

      </div>

    </div>
  );
};

export default MobileFooter;