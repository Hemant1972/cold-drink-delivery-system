import { useState } from "react";
import { FiSearch } from "react-icons/fi";

const SearchBar = ({
  onSearch,
  className = "",
}) => {
  const [searchTerm, setSearchTerm] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const value = searchTerm.trim();

    if (onSearch) {
      onSearch(value);
    }

    // Future:
    // navigate(`/products?search=${encodeURIComponent(value)}`);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className={`
        flex
        items-center
        w-full
        ${className}
      `}
    >
      <div className="relative w-full">
        <input
          type="text"
          placeholder="Search Coca-Cola, Pepsi, Bisleri..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="
            w-full
            rounded-full
            border
            border-gray-300
            bg-white
            py-2.5
            pl-11
            pr-4
            text-sm
            text-gray-700
            shadow-sm
            transition-all
            duration-300
            focus:border-red-500
            focus:outline-none
            focus:ring-2
            focus:ring-red-200
          "
        />

        <FiSearch
          className="
            absolute
            left-4
            top-1/2
            -translate-y-1/2
            text-gray-400
            text-lg
          "
        />
      </div>
    </form>
  );
};

export default SearchBar;