import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

import {
  FiUser,
  FiShoppingBag,
  FiMapPin,
  FiSettings,
  FiLogOut,
  FiChevronDown,
} from "react-icons/fi";

const UserMenu = ({ user, onLogout }) => {
  const [isOpen, setIsOpen] = useState(false);

  const menuRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        menuRef.current &&
        !menuRef.current.contains(event.target)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener(
        "mousedown",
        handleClickOutside
      );
    };
  }, []);

  const menuItems = [
    {
      label: "My Profile",
      icon: <FiUser size={18} />,
      path: "/profile",
    },
    {
      label: "My Orders",
      icon: <FiShoppingBag size={18} />,
      path: "/orders",
    },
    {
      label: "Addresses",
      icon: <FiMapPin size={18} />,
      path: "/addresses",
    },
    {
      label: "Settings",
      icon: <FiSettings size={18} />,
      path: "/settings",
    },
  ];

  return (
    <div
      ref={menuRef}
      className="relative hidden lg:block"
    >
      {/* Button */}

      <button
        onClick={() => setIsOpen(!isOpen)}
        className="
          flex
          items-center
          gap-3
          rounded-xl
          border
          border-gray-200
          bg-white
          px-4
          py-2
          shadow-sm
          transition-all
          duration-300
          hover:border-primary
        "
      >
        <div
          className="
            flex
            h-10
            w-10
            items-center
            justify-center
            rounded-full
            bg-primary
            text-white
            font-semibold
          "
        >
          {user?.name?.charAt(0)?.toUpperCase() || "U"}
        </div>

        <div className="text-left">
          <p className="text-sm font-semibold text-heading">
            {user?.name || "Buyer"}
          </p>

          <p className="text-xs text-gray-500">
            Wholesale Customer
          </p>
        </div>

        <FiChevronDown
          className={`transition-transform duration-300 ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>

      {/* Dropdown */}

      {isOpen && (
        <div
          className="
            absolute
            right-0
            mt-3
            w-64
            overflow-hidden
            rounded-2xl
            border
            border-gray-200
            bg-white
            shadow-xl
            z-50
          "
        >
          {/* Header */}

          <div className="border-b p-5">
            <h3 className="font-semibold text-heading">
              {user?.name || "Buyer"}
            </h3>

            <p className="text-sm text-gray-500">
              {user?.email || "buyer@email.com"}
            </p>
          </div>

          {/* Menu */}

          <div className="py-2">
            {menuItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className="
                  flex
                  items-center
                  gap-3
                  px-5
                  py-3
                  text-sm
                  text-gray-700
                  transition
                  hover:bg-red-50
                  hover:text-primary
                "
                onClick={() => setIsOpen(false)}
              >
                {item.icon}

                {item.label}
              </Link>
            ))}
          </div>

          {/* Logout */}

          <div className="border-t p-2">
            <button
              onClick={() => {
                setIsOpen(false);

                if (onLogout) {
                  onLogout();
                }
              }}
              className="
                flex
                w-full
                items-center
                gap-3
                rounded-lg
                px-4
                py-3
                text-red-600
                transition
                hover:bg-red-50
              "
            >
              <FiLogOut size={18} />

              Logout
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default UserMenu;