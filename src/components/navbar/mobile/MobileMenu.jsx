import { useEffect } from "react";

import MobileOverlay from "./MobileOverlay";
import MobileHeader from "./MobileHeader";

// Part 2 Imports
import MobileNavLinks from "./MobileNavLinks";
import MobileFooter from "./MobileFooter";
import SearchBar from "../SearchBar";
import CartButton from "../CartButton";

const MobileMenu = ({
  isOpen = false,
  onClose,
  isAuthenticated = false,
  user = null,
  cartCount = 0,
  onSearch,
  onLogout,
}) => {
  /* ==========================================================
      ESC KEY CLOSE
  ========================================================== */

  useEffect(() => {
    const handleEscKey = (event) => {
      if (event.key === "Escape") {
        onClose?.();
      }
    };

    if (isOpen) {
      document.addEventListener("keydown", handleEscKey);
    }

    return () => {
      document.removeEventListener("keydown", handleEscKey);
    };
  }, [isOpen, onClose]);

  /* ==========================================================
      BODY SCROLL LOCK
  ========================================================== */

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <>
      {/* Overlay */}

      <MobileOverlay
        isOpen={isOpen}
        onClose={onClose}
      />

      {/* Drawer */}

      <aside
        aria-hidden={!isOpen}
        aria-label="Mobile Navigation"
        className={`
          fixed
          top-0
          left-0
          z-50
          flex
          h-screen
          w-[320px]
          max-w-[85vw]
          flex-col
          overflow-y-auto
          bg-white
          shadow-2xl
          transition-transform
          duration-300
          ease-in-out
          lg:hidden

          ${
            isOpen
              ? "translate-x-0"
              : "-translate-x-full"
          }
        `}
      >
        {/* Header */}

        <MobileHeader onClose={onClose} />

        /* ==========================================================
              Part 2 Starts Here
        ========================================================== */
                {/* ==========================================================
              Search Section
        ========================================================== */}

        <div className="border-b border-gray-200 bg-white px-5 py-4">
          <SearchBar onSearch={onSearch} />
        </div>

        {/* ==========================================================
              Quick Actions
        ========================================================== */}

        <div className="border-b border-gray-200 bg-gray-50 px-5 py-4">
          <div className="flex items-center justify-between">

            <div>
              <h2 className="text-sm font-semibold text-heading">
                Quick Actions
              </h2>

              <p className="text-xs text-gray-500">
                Access your shopping cart
              </p>
            </div>

            <CartButton cartCount={cartCount} />

          </div>
        </div>

        {/* ==========================================================
              Navigation
        ========================================================== */}

        <div className="flex-1 overflow-y-auto">

          <MobileNavLinks
            onClose={onClose}
          />

        </div>

        /* ==========================================================
              Part 3 Starts Here
        ========================================================== */
                {/* ==========================================================
              Footer
        ========================================================== */}

        <MobileFooter
          isAuthenticated={isAuthenticated}
          user={user}
          onLogout={onLogout}
          onClose={onClose}
        />

      
        
        
        

      </aside>
    </>
  );
};

export default MobileMenu;