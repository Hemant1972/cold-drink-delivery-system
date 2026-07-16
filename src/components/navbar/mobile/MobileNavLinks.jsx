import { NavLink } from "react-router-dom";
import { NAV_LINKS } from "../../../constants/navbar";

const MobileNavLinks = ({ onClose }) => {
  return (
    <nav className="flex flex-col px-5 py-4">
      {NAV_LINKS.map((item) => {
        const Icon = item.icon;

        return (
          <NavLink
            key={item.path}
            to={item.path}
            onClick={onClose}
            className={({ isActive }) =>
              `
              flex
              items-center
              gap-4
              rounded-xl
              px-4
              py-3
              mb-2
              transition-all
              duration-300

              ${
                isActive
                  ? "bg-primary text-white shadow-md"
                  : "text-gray-700 hover:bg-red-50 hover:text-primary"
              }
            `
            }
          >
            <Icon className="text-xl" />

            <span className="font-medium">
              {item.name}
            </span>
          </NavLink>
        );
      })}
    </nav>
  );
};

export default MobileNavLinks;