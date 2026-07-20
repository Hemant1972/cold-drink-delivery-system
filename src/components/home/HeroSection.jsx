import HeroContent from "./HeroContent";
import HeroImage from "./HeroImage";

const HeroSection = () => {
  return (
    <section
      className="
        relative
        overflow-hidden
        bg-gradient-to-br
        from-white
        via-red-50
        to-blue-50
      "
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        <div
          className="
            grid
            min-h-[85vh]
            items-center
            gap-14
            py-16
            lg:grid-cols-2
          "
        >
          {/* Left */}

          <HeroContent />

          {/* Right */}

          <HeroImage />

        </div>

      </div>
    </section>
  );
};

export default HeroSection;