import Logo from "./Logo";
import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import {
  FaUser,
  FaSearch,
  FaHeart,
  FaShoppingCart,
  FaBars,
  FaTimes,
} from "react-icons/fa";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";

const navItems = [
  { label: "Home", path: "/" },
  { label: "Shop", path: "/shop" },
  { label: "About", path: "/about" },
  { label: "Contact", path: "/contact" },
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [searching, setSearching] = useState(false);

  const { totalItems, setIsCartOpen } = useCart();
  const { totalWishlist, setIsWishlistOpen } = useWishlist();

  // Live product search from DummyJSON API
  useEffect(() => {
    const trimmed = searchQuery.trim();
    if (!trimmed) {
      setSearchResults([]);
      return;
    }

    const timer = setTimeout(async () => {
      try {
        setSearching(true);
        const res = await fetch(
          `https://dummyjson.com/products/search?q=${encodeURIComponent(
            trimmed
          )}&limit=6`
        );
        const data = await res.json();
        setSearchResults(data.products || []);
      } catch {
        setSearchResults([]);
      } finally {
        setSearching(false);
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [searchQuery]);

  const closeSearch = () => {
    setSearchOpen(false);
    setSearchQuery("");
    setSearchResults([]);
  };

  return (
    <nav className="sticky top-0 z-50 w-full bg-white border-b border-gray-100">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-10 py-5 flex items-center justify-between">
        {/* Logo */}
        {/* Logo */}
        <Link
          to="/"
          className="flex items-center gap-2 text-2xl sm:text-3xl font-bold text-black"
        >
          <Logo className="w-9 h-6 sm:w-11 sm:h-7" />
          <span>Furniro</span>
        </Link>

        {/* Desktop Links */}
        <ul className="hidden md:flex items-center gap-10 lg:gap-14 font-medium text-black">
          {navItems.map((item) => (
            <li key={item.path}>
              <NavLink
                to={item.path}
                className={({ isActive }) =>
                  `hover:text-primary transition-colors ${isActive ? "text-primary font-semibold" : "text-black"
                  }`
                }
              >
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>

        {/* Icons + Mobile Menu Button */}
        <div className="flex items-center gap-5 sm:gap-7 text-xl text-black">
          <Link to="/contact" aria-label="Account / Contact">
            <FaUser className="cursor-pointer hover:text-primary transition-colors" />
          </Link>

          {/* Search Toggle Button */}
          <button
            onClick={() => {
              setSearchOpen(!searchOpen);
              setMenuOpen(false);
            }}
            aria-label="Search Products"
            className={`cursor-pointer hover:text-primary transition-colors ${searchOpen ? "text-primary" : "text-black"
              }`}
          >
            <FaSearch />
          </button>

          {/* Wishlist Button with Badge */}
          <button
            onClick={() => setIsWishlistOpen(true)}
            aria-label="Open Wishlist"
            className="relative cursor-pointer hover:text-primary transition-colors"
          >
            <FaHeart />
            {totalWishlist > 0 && (
              <span className="absolute -top-2 -right-2.5 bg-badge-sale text-white text-[11px] font-semibold w-5 h-5 rounded-full flex items-center justify-center">
                {totalWishlist}
              </span>
            )}
          </button>

          {/* Cart Button with Live Badge */}
          <button
            onClick={() => setIsCartOpen(true)}
            aria-label="Open Cart"
            className="relative cursor-pointer hover:text-primary transition-colors"
          >
            <FaShoppingCart />
            {totalItems > 0 && (
              <span className="absolute -top-2 -right-2.5 bg-primary text-white text-[11px] font-semibold w-5 h-5 rounded-full flex items-center justify-center">
                {totalItems}
              </span>
            )}
          </button>

          {/* Mobile Hamburger */}
          <button
            onClick={() => {
              setMenuOpen(!menuOpen);
              setSearchOpen(false);
            }}
            aria-label="Toggle Menu"
            className="md:hidden cursor-pointer"
          >
            {menuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>

      {/* Expandable Live Search Bar */}
      {searchOpen && (
        <div className="border-t border-gray-100 bg-white px-5 sm:px-10 py-4">
          <div className="max-w-[700px] mx-auto relative">
            <input
              type="text"
              autoFocus
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search sofa, bed, chair, decor..."
              className="w-full h-12 border border-[#9F9F9F] rounded-[10px] pl-4 pr-12 text-sm sm:text-base text-black focus:outline-none focus:border-primary"
            />
            <button
              onClick={closeSearch}
              aria-label="Close Search"
              className="absolute right-4 top-1/2 -translate-y-1/2 text-[#9F9F9F] hover:text-black cursor-pointer"
            >
              <FaTimes />
            </button>

            {/* Results Dropdown */}
            {searchQuery.trim() && (
              <div className="mt-3 bg-white border border-gray-200 rounded-[10px] shadow-lg max-h-[320px] overflow-y-auto">
                {searching ? (
                  <p className="text-muted text-sm text-center py-4">
                    Searching...
                  </p>
                ) : searchResults.length === 0 ? (
                  <p className="text-muted text-sm text-center py-4">
                    No products found for &ldquo;{searchQuery}&rdquo;
                  </p>
                ) : (
                  searchResults.map((item) => (
                    <Link
                      key={item.id}
                      to={`/product/${item.id}`}
                      onClick={closeSearch}
                      className="flex items-center gap-4 px-4 py-3 hover:bg-cream-light transition-colors border-b border-gray-50 last:border-b-0"
                    >
                      <img
                        src={item.thumbnail}
                        alt={item.title}
                        className="w-12 h-12 rounded bg-surface object-contain shrink-0"
                      />
                      <div className="min-w-0">
                        <p className="text-black text-sm font-medium truncate">
                          {item.title}
                        </p>
                        <p className="text-primary text-xs font-semibold">
                          ${item.price.toFixed(2)}
                        </p>
                      </div>
                    </Link>
                  ))
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Mobile Dropdown Menu */}
      {menuOpen && (
        <ul className="md:hidden bg-white border-t border-gray-100 px-6 py-4 space-y-4 font-medium">
          {navItems.map((item) => (
            <li key={item.path}>
              <NavLink
                to={item.path}
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  `block hover:text-primary ${isActive ? "text-primary font-semibold" : "text-black"
                  }`
                }
              >
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>
      )}
    </nav>
  );
}

export default Navbar;