import { NavLink } from "react-router-dom";

const navLinks = [
  {
    name: "Home",
    path: "/",
  },
  {
    name: "Products",
    path: "/products",
  },
  {
    name: "Categories",
    path: "/categories",
  },
  {
    name: "Brands",
    path: "/brands",
  },
  {
    name: "About",
    path: "/about",
  },
  {
    name: "Contact",
    path: "/contact",
  },
];

const NavLinks = () => {
  return (
    <nav className="hidden lg:flex items-center gap-8">
      {navLinks.map((link) => (
        <NavLink
          key={link.path}
          to={link.path}
          className={({ isActive }) =>
            `
              relative
              text-[15px]
              font-medium
              transition-all
              duration-300
              after:absolute
              after:left-0
              after:-bottom-1
              after:h-[2px]
              after:w-0
              after:bg-primary
              after:transition-all
              after:duration-300
              hover:text-primary
              hover:after:w-full
              ${
                isActive
                  ? "text-primary after:w-full"
                  : "text-gray-700"
              }
            `
          }
        >
          {link.name}
        </NavLink>
      ))}
    </nav>
  );
};

export default NavLinks;