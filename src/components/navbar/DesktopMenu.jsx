// import Logo from "./Logo";
import Logo from "../common/Logo";
import NavLinks from "./NavLinks";
import SearchBar from "./SearchBar";
import CartButton from "./CartButton";
import AuthButtons from "./AuthButtons";
import UserMenu from "./UserMenu";

const DesktopMenu = ({
  isAuthenticated = false,
  user = null,
  cartCount = 0,
  onSearch,
  onLogout,
}) => {
  return (
    <div className="hidden lg:flex items-center justify-between h-20">
      
      {/* Left Section */}
      <div className="flex items-center gap-10">
        <Logo />
        <NavLinks />
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-5">
        <SearchBar onSearch={onSearch} />

        <CartButton cartCount={cartCount} />

        {isAuthenticated ? (
          <UserMenu
            user={user}
            onLogout={onLogout}
          />
        ) : (
          <AuthButtons />
        )}
      </div>

    </div>
  );
};

export default DesktopMenu;