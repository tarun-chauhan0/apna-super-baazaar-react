
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

import { addToCart } from "../features/cart/cartSlice";
import "../assets/css/shop.css";

const categories = [
  "All Products",
  "Fruits",
  "Vegetables",
  "Dairy",
  "Snacks",
  "Beverages",
  "Other",
];

// Local products shown if the API is unavailable
const fallbackProducts = [
  {
    id: 1,
    title: "Fresh Apples",
    price: 120,
    rating: 4.5,
    thumbnail: "/assets/img/apple.jpg",
    category: "Fruits",
    unit: "/kg",
  },
  {
    id: 2,
    title: "Fresh Bananas",
    price: 60,
    rating: 3.5,
    thumbnail: "/assets/img/banana.png",
    category: "Fruits",
    unit: "/dozen",
  },
  {
    id: 3,
    title: "Amul Fresh Milk",
    price: 56,
    rating: 4.8,
    thumbnail: "/assets/img/milk.jpg",
    category: "Dairy",
    unit: "/liter",
  },
  {
    id: 4,
    title: "Brown Bread",
    price: 40,
    rating: 4.0,
    thumbnail: "/assets/img/bread.jpeg",
    category: "Other",
    unit: "/pack",
  },
  {
    id: 5,
    title: "Fresh Tomatoes",
    price: 30,
    rating: 4.2,
    thumbnail: "/assets/img/apple.jpg",
    category: "Vegetables",
    unit: "/kg",
  },
  {
    id: 6,
    title: "Premium Potatoes",
    price: 25,
    rating: 4.3,
    thumbnail: "/assets/img/potato.jpeg",
    category: "Vegetables",
    unit: "/kg",
  },
  {
    id: 7,
    title: "Lays Chips",
    price: 20,
    rating: 4.1,
    thumbnail: "/assets/img/chips.jpg",
    category: "Snacks",
    unit: "/pack",
  },
  {
    id: 8,
    title: "Farm Eggs (6 pcs)",
    price: 35,
    rating: 4.5,
    thumbnail: "/assets/img/egg.jpg",
    category: "Other",
    unit: "/pack",
  },
];

// Assign a display category based on the product title
function getProductCategory(title = "") {
  const name = title.toLowerCase();

  if (/apple|banana|orange|mango|grape|fruit|berry/.test(name)) {
    return "Fruits";
  }

  if (/tomato|potato|onion|carrot|broccoli|vegetable|cucumber/.test(name)) {
    return "Vegetables";
  }

  if (/milk|cheese|yogurt|butter|cream/.test(name)) {
    return "Dairy";
  }

  if (/chip|snack|cookie|chocolate|candy|cracker/.test(name)) {
    return "Snacks";
  }

  if (/juice|water|coffee|tea|beverage|soda/.test(name)) {
    return "Beverages";
  }

  return "Other";
}

function Shop() {
  const dispatch = useDispatch();

  // Read cart items from Redux
  const cartItems = useSelector((state) => state.cart.items);

  const cartCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const [products, setProducts] = useState(fallbackProducts);
  const [activeCategory, setActiveCategory] = useState("All Products");
  const [visibleCount, setVisibleCount] = useState(8);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  // Fetch products from DummyJSON
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          "https://dummyjson.com/products/category/groceries"
        );

        if (!response.ok) {
          throw new Error("Network response failed");
        }

        const data = await response.json();

        const apiProducts = data.products.map((product) => ({
          id: product.id,
          title: product.title,
          price: product.price,
          rating: product.rating,
          thumbnail: product.thumbnail,
          category: getProductCategory(product.title),
          unit: "",
        }));

        if (apiProducts.length > 0) {
          setProducts(apiProducts);
        } else {
          setProducts(fallbackProducts);
        }
      } catch (err) {
        console.error("Error fetching grocery products:", err);
        setError("Unable to load online products. Showing sample products.");
        setProducts(fallbackProducts);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  // Filter products
  const filteredProducts =
    activeCategory === "All Products"
      ? products
      : products.filter(
          (product) => product.category === activeCategory
        );

  // Show products according to selected category
  const displayedProducts = filteredProducts.slice(0, visibleCount);

  // Add selected product to Redux cart
  const handleAddToCart = (product) => {
    dispatch(addToCart(product));
  };

  // Newsletter form
  const handleSubscribe = (e) => {
    e.preventDefault();

    if (email.trim()) {
      setSubscribed(true);
      setEmail("");
    }
  };

  return (
    <div className="body container-fluid p-0 overflow-hidden">

      {/* Shop Banner */}
      <section className="s-banner-section container-fluid p-0 position-relative d-flex justify-content-center align-items-center">
        <img
          className="s-banner-bg-img img-fluid object-fit-cover w-100"
          src="/assets/img/bg-7.png"
          alt="Shop Banner Background"
        />

        <div className="s-banner-overlay position-absolute top-0 start-0 w-100 h-100"></div>

        <div className="s-banner-text-container position-absolute z-2 text-white d-flex flex-column justify-content-center align-items-center text-center px-3">
          <h1
            className="s-banner-text-heading fw-bolder m-0"
            data-aos="fade-down"
          >
            Shop Our Products
          </h1>

          <p
            className="s-banner-text-para m-0 opacity-90"
            data-aos="fade-up"
          >
            Fresh groceries at affordable prices
          </p>
        </div>
      </section>

      {/* Breadcrumb */}
      <div className="home-breadcrumb container-xxl p-2 p-lg-3">
        <nav className="breadcrumb-container" id="breadcrumb">
          <Link to="/" className="fw-semibold">
            Home
          </Link>

          <span className="fw-semibold">/</span>

          <span id="breadcrumb-current" className="fw-semibold">
            Shop
          </span>
        </nav>
      </div>

      {/* Product Categories */}
      <section className="pro-name-section container-fluid py-3 py-lg-4">
        <div
          className="pro-name-container container-xxl d-flex align-items-center justify-content-start justify-content-lg-center gap-2 gap-md-3 overflow-x-auto py-2 px-2"
          data-aos="fade-down"
        >
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => {
                setActiveCategory(category);
                setVisibleCount(8);
              }}
              className={`pro-name-link px-3 py-2 rounded-3 text-nowrap fw-semibold ${
                activeCategory === category ? "active" : ""
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </section>

      {/* Product Cards */}
      <section className="pro-card-section container-fluid py-5 my-3">
        <div
          className="pro-card-container container-xxl row g-3 g-md-4 mx-auto p-0"
          data-aos="fade-up"
        >
          {loading && (
            <div className="col-12 text-center py-4">
              <p>Loading products...</p>
            </div>
          )}

          {!loading && error && (
            <div className="col-12 text-center">
              <p>{error}</p>
            </div>
          )}

          {!loading && displayedProducts.length === 0 && (
            <div className="col-12 text-center py-4">
              <p>No products found in this category.</p>
            </div>
          )}

          {!loading &&
            displayedProducts.map((product) => (
              <div className="col-6 col-md-4 col-lg-3" key={product.id}>
                <div className="pro-card bg-white rounded-4 h-100 shadow-sm overflow-hidden d-flex flex-column justify-content-between border">

                  <div className="pro-card-img-wrapper position-relative overflow-hidden">
                    <img
                      className="pro-card-img img-fluid w-100 object-fit-contain"
                      src={product.thumbnail}
                      alt={product.title}
                    />
                  </div>

                  <div className="pro-card-text-container d-flex flex-column gap-2 p-3 pt-0">
                    <h5 className="pro-card-heading text-truncate m-0 fw-bold">
                      {product.title}
                    </h5>

                    <div className="pro-card-star-container d-inline-flex align-items-center gap-1">
                      <i className="fa-solid fa-star"></i>

                      <span className="pro-card-star-text fw-semibold">
                        {product.rating ?? "4.5"}
                      </span>
                    </div>

                    <div className="pro-card-rate-container d-flex align-items-baseline gap-1 my-1">
                      <span className="pro-card-currency fw-bold">₹</span>

                      <span className="pro-card-rate-text fs-5 fw-bold">
                        {product.price}
                      </span>

                      {product.unit && (
                        <span className="pro-card-rate-unit">
                          {product.unit}
                        </span>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => handleAddToCart(product)}
                      className="pro-card-btn btn-first w-100 d-inline-flex align-items-center justify-content-center gap-1 py-2 fw-semibold rounded-3 text-decoration-none"
                    >
                      <span>+ Add to Cart</span>
                    </button>
                  </div>

                </div>
              </div>
            ))}
        </div>

        {/* Cart count */}
        {cartCount > 0 && (
          <div className="text-center mt-4 fw-semibold">
            <p>
              Items added to cart: {cartCount}
            </p>

            <Link
              to="/cart"
              className="btn btn-dark text-decoration-none"
            >
              View Cart
            </Link>
          </div>
        )}
      </section>

      {/* Load More */}
      <section className="load-button-section container-fluid py-4 py-lg-5">
        <div className="load-button-container container-xxl d-flex align-items-center justify-content-center">
          {visibleCount < filteredProducts.length && (
            <button
              type="button"
              onClick={() => setVisibleCount((count) => count + 8)}
              className="load-button-link d-inline-flex align-items-center justify-content-center gap-2 border-0 fw-semibold"
            >
              <span>Load More Products</span>

              <img
                className="load-button-img"
                height="20"
                width="20"
                src="/assets/img/refresh-ccw.png"
                alt="refresh icon"
              />
            </button>
          )}
        </div>
      </section>

      {/* Features */}
      <section className="fhs-card-section container-fluid py-4 py-lg-5">
        <div
          className="fhs-card-container container-xxl mx-auto p-0"
          data-aos="fade-up"
        >
          <div className="row g-3 g-md-4">

            <div className="col-12 col-sm-6 col-lg-3">
              <div className="fhs-card d-flex flex-column bg-white p-4 gap-2 rounded-4 h-100 border shadow-sm">
                <div className="fhs-icon-wrapper rounded-circle d-inline-flex align-items-center justify-content-center">
                  <img
                    className="fhs-card-img"
                    height="24"
                    width="24"
                    src="/assets/img/truck-electric.png"
                    alt="Free delivery icon"
                  />
                </div>

                <h5 className="fhs-card-heading m-0 fw-bold">
                  Free Delivery
                </h5>

                <p className="fhs-card-para m-0">
                  Free delivery on orders above ₹499
                </p>
              </div>
            </div>

            <div className="col-12 col-sm-6 col-lg-3">
              <div className="fhs-card d-flex flex-column bg-white p-4 gap-2 rounded-4 h-100 border shadow-sm">
                <div className="fhs-icon-wrapper rounded-circle d-inline-flex align-items-center justify-content-center">
                  <img
                    className="fhs-card-img"
                    height="24"
                    width="24"
                    src="/assets/img/shield-check.png"
                    alt="Secure payment icon"
                  />
                </div>

                <h5 className="fhs-card-heading m-0 fw-bold">
                  Secure Payment
                </h5>

                <p className="fhs-card-para m-0">
                  100% secure payment method
                </p>
              </div>
            </div>

            <div className="col-12 col-sm-6 col-lg-3">
              <div className="fhs-card d-flex flex-column bg-white p-4 gap-2 rounded-4 h-100 border shadow-sm">
                <div className="fhs-icon-wrapper rounded-circle d-inline-flex align-items-center justify-content-center">
                  <img
                    className="fhs-card-img"
                    height="24"
                    width="24"
                    src="/assets/img/badge-check.png"
                    alt="Quality assurance icon"
                  />
                </div>

                <h5 className="fhs-card-heading m-0 fw-bold">
                  Best Quality
                </h5>

                <p className="fhs-card-para m-0">
                  We provide best quality products
                </p>
              </div>
            </div>

            <div className="col-12 col-sm-6 col-lg-3">
              <div className="fhs-card d-flex flex-column bg-white p-4 gap-2 rounded-4 h-100 border shadow-sm">
                <div className="fhs-icon-wrapper rounded-circle d-inline-flex align-items-center justify-content-center">
                  <img
                    className="fhs-card-img"
                    height="24"
                    width="24"
                    src="/assets/img/headset.png"
                    alt="Customer support icon"
                  />
                </div>

                <h5 className="fhs-card-heading m-0 fw-bold">
                  24/7 Support
                </h5>

                <p className="fhs-card-para m-0">
                  Dedicated support always here
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="add-mail-section container-fluid py-4 py-lg-5">
        <div className="add-mail-container container-xxl mx-auto text-white rounded-5 p-4 p-md-5 row align-items-center g-4">

          <div
            className="add-mail-text-container col-12 col-lg-6 d-flex flex-column gap-2"
            data-aos="fade-right"
          >
            <h2 className="add-mail-heading fw-bolder m-0">
              Stay Updated with Our Offers
            </h2>

            <p className="add-mail-para m-0">
              Subscribe to our newsletter and get the latest offers and updates
              directly to your inbox.
            </p>
          </div>

          <div
            className="add-mail-main-container col-12 col-lg-6 d-flex flex-column flex-sm-row"
            data-aos="fade-left"
          >
            <form
              className="add-mail-form d-flex gap-2"
              onSubmit={handleSubscribe}
            >
              <input
                className="add-mail-main-input form-control px-3 py-2 border-0 shadow-none mw-100"
                type="email"
                placeholder="Enter your email address..."
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />

              <button
                type="submit"
                className="add-mail-main-button btn-first fw-semibold px-4 py-2 text-nowrap"
              >
                Subscribe
              </button>
            </form>

            {subscribed && (
              <p className="mt-2 mb-0">
                Thank you for subscribing!
              </p>
            )}
          </div>

        </div>
      </section>

    </div>
  );
}

export default Shop;
