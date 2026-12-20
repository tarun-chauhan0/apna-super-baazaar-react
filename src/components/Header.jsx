
import "../assets/css/Header.css";
import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { useSelector } from "react-redux";

function Header() {
  const [search, setSearch] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);

  // Get cart items from Redux
  const cartItems = useSelector((state) => state.cart.items);

  // Calculate total quantity of products
  const cartCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <>
      {/* Delivery Message */}
      <section className="fix-section-container-parent center">
        <div className="fix-section-container center">
          <div className="fix-section-delivery-data center">
            <p className="fix-section-delivery-link">
              <img
                className="fix-section-delivery-img"
                src="/assets/img/delivery-icon.png"
                alt="Delivery van"
              />
              Free delivery on orders above ₹499 | Fresh groceries delivered daily
            </p>
          </div>
        </div>
      </section>

      {/* Header */}
      <section className="header-parent center">
        <header className="header center">
          <div className="first-div">

            {/* Logo */}
            <div className="green-icon-section center">
              <div className="green-icon-div center">
                <Link to="/">
                  <img
                    className="bg-logo rounded-4 img-fluid"
                    src="/assets/img/logo-004.png"
                    alt="Apna Super Baazaar"
                  />
                </Link>
              </div>
            </div>

            {/* Search */}
            <div className="search-container">
              <div className="search-container-part">
                <img
                  className="search-container-part-img"
                  src="/assets/img/search icon.png"
                  alt="Search"
                />

                <input
                  type="text"
                  placeholder="Search for atta, oil, Snacks .."
                  className="search"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>
            </div>

           {/* Navigation */}
        <div className={`link-container ${menuOpen ? "show-menu" : ""}`}>
          <div className="links">
            <NavLink
             to="/"
             className="links-all-data center"
             onClick={() => setMenuOpen(false)}
            >
             Home
            </NavLink>

            <NavLink
            to="/about"
            className="links-all-data center"
           onClick={() => setMenuOpen(false)}
            >
            About Us
          </NavLink>

          <NavLink
          to="/shop"
          className="links-all-data center"
          onClick={() => setMenuOpen(false)}
          >
          Shop
         </NavLink>

         <NavLink
         to="/contact"
         className="links-all-data center"
         onClick={() => setMenuOpen(false)}
         >
         Contact Us
        </NavLink>

        <NavLink
        to="/login"
        className="links-all-data center"
        onClick={() => setMenuOpen(false)}
        >
        Login
       </NavLink>
       </div>
     </div>
            {/* Cart and Menu */}
            <nav className="menu-bar-section">
              <div className="cart-container center">
                <Link to="/cart" className="cart-link-wrapper center">
                  <svg
                    className="cart-img-container"
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <circle cx="9" cy="21" r="1" />
                    <circle cx="20" cy="21" r="1" />
                    <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
                  </svg>

                  <span className="cart-text-container">Cart</span>

                  {/* Dynamic Cart Count */}
                  <span className="cart-box-container">
                    {cartCount}
                  </span>
                </Link>
              </div>

              <div className="menu-bar-data">
                <button
                  type="button"
                  className="menu-bar-link"
                  onClick={() => setMenuOpen(!menuOpen)}
                  aria-label="Toggle menu"
                >
                  <img
                    className="menu-bar-img"
                    src="/assets/img/menu.png"
                    alt="Menu"
                  />
                </button>
              </div>
            </nav>

          </div>
        </header>
      </section>
    </>
  );
}

export default Header;
