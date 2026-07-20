import { HERO_STATS } from "../../constants/hero";

// import {
//   FiPackage,
//   FiBox,
//   FiMapPin,
//   FiShield,
// } from "react-icons/fi";

// const stats = [
//   {
//     id: 1,
//     icon: FiPackage,
//     value: "50+",
//     label: "Brands",
//     color: "text-red-500",
//     bg: "bg-red-50",
//   },
//   {
//     id: 2,
//     icon: FiBox,
//     value: "500+",
//     label: "Products",
//     color: "text-blue-500",
//     bg: "bg-blue-50",
//   },
//   {
//     id: 3,
//     icon: FiMapPin,
//     value: "7",
//     label: "Delivery Areas",
//     color: "text-green-500",
//     bg: "bg-green-50",
//   },
//   {
//     id: 4,
//     icon: FiShield,
//     value: "100%",
//     label: "Genuine Products",
//     color: "text-yellow-500",
//     bg: "bg-yellow-50",
//   },
// ];

const HeroStats = () => {
  return (
    <div
      className="
        mt-10
        grid
        grid-cols-2
        gap-4
        lg:grid-cols-4
      "
    >
      {HERO_STATS.map((item) => {
        const Icon = item.icon;

        return (
          <div
            key={item.id}
            className="
              group
              rounded-2xl
              border
              border-gray-100
              bg-white/80
              p-5
              shadow-md
              backdrop-blur-sm
              transition-all
              duration-300
              hover:-translate-y-2
              hover:shadow-xl
            "
          >
            {/* Icon */}

            <div
              className={`
                ${item.bg}
                mb-4
                flex
                h-12
                w-12
                items-center
                justify-center
                rounded-xl
                transition-transform
                duration-300
                group-hover:scale-110
              `}
            >
              <Icon
                className={`
                  ${item.color}
                  text-2xl
                `}
              />
            </div>

            {/* Value */}

            <h3
              className="
                text-3xl
                font-extrabold
                text-heading
              "
            >
              {item.value}
            </h3>

            {/* Label */}

            <p
              className="
                mt-2
                text-sm
                font-medium
                text-gray-600
              "
            >
              {item.label}
            </p>
          </div>
        );
      })}
    </div>
  );
};

export default HeroStats;