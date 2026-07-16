import { Outlet } from "react-router-dom";

import Navbar from "../components/navbar/Navbar";

// Future Imports
import Footer from "../components/footer/Footer";
// import ScrollToTop from "../components/common/ScrollToTop";
// import AnnouncementBar from "../components/common/AnnouncementBar";

const BuyerLayout = () => {
  return (
    <div className="flex min-h-screen flex-col bg-gray-50">

      {/* ==========================================================
          Announcement Bar (Future)
      ========================================================== */}

      {/* <AnnouncementBar /> */}

      {/* ==========================================================
          Navigation
      ========================================================== */}

      <Navbar />

      {/* ==========================================================
          Main Content
      ========================================================== */}

      <main
        className="
          flex-1
          min-h-[calc(100vh-80px)]
        "
      >
        <Outlet />
      </main>

      {/* ==========================================================
          Footer (Future)
      ========================================================== */}

      <Footer />

      {/* ==========================================================
          Scroll To Top (Future)
      ========================================================== */}

      {/* <ScrollToTop /> */}

    </div>
  );
};

export default BuyerLayout;