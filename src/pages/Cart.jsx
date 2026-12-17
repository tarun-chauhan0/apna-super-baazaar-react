
import { Link } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";

import {
  increaseQuantity,
  decreaseQuantity,
  removeFromCart,
} from "../features/cart/cartSlice";

import "../assets/css/cart.css";

function Cart() {
  const dispatch = useDispatch();

  // Get cart products from Redux
  const cartItems = useSelector((state) => state.cart.items);

  // Calculate total quantity
  const totalItems = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  // Calculate subtotal
  const subtotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const deliveryCharge = subtotal >= 499 || subtotal === 0 ? 0 : 40;
  const grandTotal = subtotal + deliveryCharge;

  return (
    <section className="cart-page container-fluid py-5">
      <div className="container-xxl">

        <div className="cart-heading mb-4">
          <h2 className="fw-bold">My Shopping Cart</h2>
          <p className="text-muted">
            You have {totalItems} item(s) in your cart.
          </p>
        </div>

        {cartItems.length === 0 ? (
          <div className="cart-empty text-center bg-white rounded-4 p-5 shadow-sm">
            <div className="cart-empty-icon mb-3">
              <i className="fa-solid fa-cart-shopping"></i>
            </div>

            <h3 className="fw-bold">Your Cart is Empty</h3>

            <p className="text-muted">
              Looks like you haven't added any products yet.
            </p>

            <Link to="/shop" className="btn btn-dark px-4 py-2">
              Continue Shopping
            </Link>
          </div>
        ) : (
          <div className="row g-4">

            {/* Cart Products */}
            <div className="col-12 col-lg-8">
              <div className="cart-products bg-white rounded-4 shadow-sm p-3 p-md-4">

                {cartItems.map((item) => (
                  <div
                    className="cart-product d-flex flex-column flex-sm-row align-items-center gap-3 py-3"
                    key={item.id}
                  >
                    <img
                      src={item.thumbnail}
                      alt={item.title}
                      className="cart-product-img"
                    />

                    <div className="cart-product-info flex-grow-1 text-center text-sm-start">
                      <h5 className="fw-bold mb-1">
                        {item.title}
                      </h5>

                      <p className="text-muted mb-1">
                        ₹{item.price}
                        {item.unit || ""}
                      </p>

                      <p className="fw-semibold mb-0">
                        Total: ₹{(item.price * item.quantity).toFixed(2)}
                      </p>
                    </div>

                    {/* Quantity */}
                    <div className="cart-quantity d-flex align-items-center gap-3">
                      <button
                        type="button"
                        onClick={() =>
                          dispatch(decreaseQuantity(item.id))
                        }
                        disabled={item.quantity <= 1}
                        aria-label="Decrease quantity"
                      >
                        -
                      </button>

                      <span className="fw-bold">
                        {item.quantity}
                      </span>

                      <button
                        type="button"
                        onClick={() =>
                          dispatch(increaseQuantity(item.id))
                        }
                        aria-label="Increase quantity"
                      >
                        +
                      </button>
                    </div>

                    {/* Remove */}
                    <button
                      type="button"
                      className="cart-remove-btn"
                      onClick={() =>
                        dispatch(removeFromCart(item.id))
                      }
                    >
                      <i className="fa-solid fa-trash"></i>
                      <span className="ms-1">Remove</span>
                    </button>
                  </div>
                ))}

                <div className="pt-3">
                  <Link
                    to="/shop"
                    className="text-decoration-none fw-semibold"
                  >
                    ← Continue Shopping
                  </Link>
                </div>

              </div>
            </div>

            {/* Order Summary */}
            <div className="col-12 col-lg-4">
              <div className="cart-summary bg-white rounded-4 shadow-sm p-4">

                <h4 className="fw-bold mb-4">
                  Order Summary
                </h4>

                <div className="d-flex justify-content-between mb-3">
                  <span>Items ({totalItems})</span>
                  <span>₹{subtotal.toFixed(2)}</span>
                </div>

                <div className="d-flex justify-content-between mb-3">
                  <span>Delivery Charge</span>
                  <span>
                    {deliveryCharge === 0
                      ? "Free"
                      : `₹${deliveryCharge}`}
                  </span>
                </div>

                <hr />

                <div className="d-flex justify-content-between fw-bold fs-5 mb-4">
                  <span>Total</span>
                  <span>₹{grandTotal.toFixed(2)}</span>
                </div>

                <button
                  type="button"
                  className="btn btn-dark w-100 py-3 fw-semibold"
                  onClick={() =>
                    alert("Checkout will be available soon!")
                  }
                >
                  Proceed to Checkout
                </button>

                <p className="text-muted text-center small mt-3 mb-0">
                  Free delivery on orders above ₹499.
                </p>

              </div>
            </div>

          </div>
        )}

      </div>
    </section>
  );
}

export default Cart;
