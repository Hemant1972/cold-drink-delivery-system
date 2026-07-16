import { useEffect, useState } from "react";
import { FiMenu } from "react-icons/fi";

import Logo from "../common/Logo";
import CartButton from "./CartButton";
import DesktopMenu from "./DesktopMenu";
import MobileMenu from "./mobile/MobileMenu";

const Navbar = ({
  isAuthenticated = false,
  user = null,
  cartCount = 0,
  onSearch,
  onLogout,
}) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  /* ==========================================================
      Scroll Shadow
  ========================================================== */

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  /* ==========================================================
      Mobile Menu Controls
  ========================================================== */

  const openMobileMenu = () => {
    setIsMobileMenuOpen(true);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      {/* ==========================================================
          Navbar
      ========================================================== */}

      <header
        className={`
          sticky
          top-0
          left-0
          right-0
          z-50
          bg-white
          transition-all
          duration-300
          ${
            isScrolled
              ? "border-b border-gray-200 shadow-lg"
              : ""
          }
        `}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

          {/* ======================================================
              Desktop Navigation
          ====================================================== */}

          <DesktopMenu
            isAuthenticated={isAuthenticated}
            user={user}
            cartCount={cartCount}
            onSearch={onSearch}
            onLogout={onLogout}
          />

          {/* ======================================================
              Mobile Navigation
          ====================================================== */}

          <div className="flex h-20 items-center justify-between lg:hidden">

            {/* Logo */}

            <div className="flex items-center">
              <Logo />
            </div>

            {/* Right Side */}

            <div className="flex items-center gap-3">

              <CartButton cartCount={cartCount} />

              <button
                type="button"
                aria-label="Open Navigation Menu"
                onClick={openMobileMenu}
                className="
                  flex
                  h-11
                  w-11
                  items-center
                  justify-center
                  rounded-full
                  border
                  border-gray-300
                  bg-white
                  text-gray-700
                  shadow-sm
                  transition-all
                  duration-300
                  hover:border-primary
                  hover:bg-primary
                  hover:text-white
                  focus:outline-none
                  focus:ring-2
                  focus:ring-primary/30
                "
              >
                <FiMenu className="text-2xl" />
              </button>

            </div>

          </div>

        </div>
      </header>

      {/* ==========================================================
          Mobile Drawer
      ========================================================== */}

      <MobileMenu
        isOpen={isMobileMenuOpen}
        onClose={closeMobileMenu}
        isAuthenticated={isAuthenticated}
        user={user}
        cartCount={cartCount}
        onSearch={onSearch}
        onLogout={onLogout}
      />
    </>
  );
};

export default Navbar;