import { Link } from "react-router-dom";

import {
  FiMapPin,
  FiPhone,
  FiMail,
  FiClock,
} from "react-icons/fi";

// import Logo from "../common/Logo";
import Logo from "../common/Logo";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-gray-200 bg-white">

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">

        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">

          {/* ======================================================
              Company
          ====================================================== */}

          <div>

            <Logo />

            <p className="mt-5 text-sm leading-7 text-gray-600">
              Wholesale Cold Drink Delivery platform serving retailers
              across Mathura and nearby areas with fast delivery,
              genuine products and competitive wholesale pricing.
            </p>

          </div>

          {/* ======================================================
              Quick Links
          ====================================================== */}

          <div>

            <h3 className="mb-5 text-lg font-semibold text-heading">
              Quick Links
            </h3>

            <ul className="space-y-3">

              <li>
                <Link
                  to="/"
                  className="text-gray-600 transition hover:text-primary"
                >
                  Home
                </Link>
              </li>

              <li>
                <Link
                  to="/products"
                  className="text-gray-600 transition hover:text-primary"
                >
                  Products
                </Link>
              </li>

              <li>
                <Link
                  to="/categories"
                  className="text-gray-600 transition hover:text-primary"
                >
                  Categories
                </Link>
              </li>

              <li>
                <Link
                  to="/brands"
                  className="text-gray-600 transition hover:text-primary"
                >
                  Brands
                </Link>
              </li>

              <li>
                <Link
                  to="/contact"
                  className="text-gray-600 transition hover:text-primary"
                >
                  Contact
                </Link>
              </li>

            </ul>

          </div>

          {/* ======================================================
              Delivery Areas
          ====================================================== */}

          <div>

            <h3 className="mb-5 text-lg font-semibold text-heading">
              Delivery Areas
            </h3>

            <ul className="space-y-3 text-gray-600">

              <li>Mathura</li>

              <li>Vrindavan</li>

              <li>Govardhan</li>

              <li>Raya</li>

              <li>Baldeo</li>

              <li>Kosi Kalan</li>

              <li>Chhata</li>

            </ul>

          </div>

          {/* ======================================================
              Contact
          ====================================================== */}

          <div>

            <h3 className="mb-5 text-lg font-semibold text-heading">
              Contact
            </h3>

            <div className="space-y-4">

              <div className="flex items-start gap-3">

                <FiMapPin className="mt-1 text-primary" />

                <p className="text-gray-600">
                  Mathura, Uttar Pradesh
                </p>

              </div>

              <div className="flex items-start gap-3">

                <FiPhone className="mt-1 text-primary" />

                <p className="text-gray-600">
                  +91 XXXXX XXXXX
                </p>

              </div>

              <div className="flex items-start gap-3">

                <FiMail className="mt-1 text-primary" />

                <p className="text-gray-600">
                  info@colddrinkdelivery.com
                </p>

              </div>

              <div className="flex items-start gap-3">

                <FiClock className="mt-1 text-primary" />

                <p className="text-gray-600">
                  Mon - Sat
                  <br />
                  8:00 AM - 8:00 PM
                </p>

              </div>

            </div>

          </div>

        </div>

      </div>

      {/* ==========================================================
          Bottom Bar
      ========================================================== */}

      <div className="border-t border-gray-200">

        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-6 text-sm text-gray-500 md:flex-row">

          <p>
            © {currentYear} ColdDrink Wholesale Delivery.
            All Rights Reserved.
          </p>

          <p>
            Designed & Developed using React, PHP & MySQL.
          </p>

        </div>

      </div>

    </footer>
  );
};

export default Footer;