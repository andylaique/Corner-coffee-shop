"use client";
import { useState } from "react";
import { productCatalog } from "./product";
import "./globals.css";

function formatCentsAsPrice(priceInCents) {
  return `$${(priceInCents / 100).toFixed(2)}`;
}

export default function ShopStorefront() {
  const [cartItems, setCartItems] = useState([]);
  const [showCheckoutConfirmation, setShowCheckoutConfirmation] =
    useState(false);

  // Search state filter component
  const [searchQuery, setSearchQuery] = useState("");

  // Checkout Form State Fields
  const [customerName, setCustomerName] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerLocation, setCustomerLocation] = useState("");

  function handleAddToCart(product) {
    setShowCheckoutConfirmation(false);
    const existingItem = cartItems.find(
      (item) => item.productId === product.productId,
    );

    if (existingItem) {
      handleIncreaseQuantity(product.productId);
      return;
    }

    setCartItems([
      ...cartItems,
      {
        productId: product.productId,
        productName: product.productName,
        priceInCents: product.priceInCents,
        quantity: 1,
      },
    ]);
  }

  function handleIncreaseQuantity(productId) {
    setCartItems(
      cartItems.map((item) =>
        item.productId === productId
          ? { ...item, quantity: item.quantity + 1 }
          : item,
      ),
    );
  }

  function handleDecreaseQuantity(productId) {
    const existingItem = cartItems.find((item) => item.productId === productId);
    if (existingItem && existingItem.quantity <= 1) {
      handleRemoveItem(productId);
      return;
    }
    setCartItems(
      cartItems.map((item) =>
        item.productId === productId
          ? { ...item, quantity: item.quantity - 1 }
          : item,
      ),
    );
  }

  function handleRemoveItem(productId) {
    setCartItems(cartItems.filter((item) => item.productId !== productId));
  }

  function handleCheckoutSubmit(e) {
    e.preventDefault();
    setCartItems([]);
    setShowCheckoutConfirmation(true);

    setCustomerName("");
    setCustomerEmail("");
    setCustomerPhone("");
    setCustomerLocation("");
  }

  const cartTotalInCents = cartItems.reduce(
    (runningTotal, item) => runningTotal + item.priceInCents * item.quantity,
    0,
  );

  const isFormValid =
    customerName &&
    customerEmail &&
    customerPhone &&
    customerLocation &&
    cartItems.length > 0;

  // Search Filter Component Logic: matches text inside product titles or description values
  const filteredProducts = productCatalog.filter((product) => {
    const cleanQuery = searchQuery.toLowerCase().trim();
    return (
      product.productName.toLowerCase().includes(cleanQuery) ||
      product.description.toLowerCase().includes(cleanQuery)
    );
  });

  return (
    <div className="pageWrapper">
      <header className="storeHeader">
        <h1 className="storeTitle">Corner Shop Coffee</h1>
        <p className="storeSubtitle">
          Freshly brewed espresso, pastries, and whole beans.
        </p>
      </header>

      {/* --- Search Text Input Filter Component --- */}
      <div className="searchContainer">
        <div className="searchBarWrapper">
          <span className="searchIcon">🔍</span>
          <input
            type="text"
            placeholder="Search for coffee, beans, or pastries..."
            className="storeSearchInput"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          {searchQuery && (
            <button
              type="button"
              className="clearSearchButton"
              onClick={() => setSearchQuery("")}
              aria-label="Clear search text"
            >
              ✕
            </button>
          )}
        </div>
      </div>

      <div className="layoutShell">
        {/* Product Catalog Display Grid */}
        <section className="productGrid" aria-label="Coffee catalog">
          {filteredProducts.length === 0 ? (
            <div className="noResultsWrapper">
              <p className="noResultsMessage">
                No drinks or treats found matching "{searchQuery}"
              </p>
              <button
                type="button"
                className="resetSearchButton"
                onClick={() => setSearchQuery("")}
              >
                View Full Menu
              </button>
            </div>
          ) : (
            filteredProducts.map((product) => (
              <article key={product.productId} className="productCard">
                <div className="productImageWrapper">
                  <img
                    src={product.image}
                    alt={product.productName}
                    className="productImage"
                    loading="lazy"
                  />
                </div>
                <h2 className="productName">{product.productName}</h2>
                <p className="productDescription">{product.description}</p>
                <span className="productPrice">
                  {formatCentsAsPrice(product.priceInCents)}
                </span>
                <button
                  type="button"
                  className="addToCartButton"
                  onClick={() => handleAddToCart(product)}
                >
                  Add to cart
                </button>
              </article>
            ))
          )}
        </section>

        {/* Sidebar Shopping Cart Panel */}
        <aside className="cartPanel" aria-label="Shopping cart">
          <h2 className="cartHeading">Your cart</h2>

          {cartItems.length === 0 ? (
            <p className="cartEmptyMessage">Your cart is empty.</p>
          ) : (
            <ul className="cartItemList">
              {cartItems.map((item) => {
                const lineTotalInCents = item.priceInCents * item.quantity;
                return (
                  <li key={item.productId} className="cartItemRow">
                    <div className="cartItemInfo">
                      <span className="cartItemName">{item.productName}</span>
                      <span className="cartItemLineTotal">
                        {formatCentsAsPrice(lineTotalInCents)}
                      </span>
                    </div>
                    <div className="quantityControls">
                      <button
                        type="button"
                        className="quantityButton"
                        onClick={() => handleDecreaseQuantity(item.productId)}
                        aria-label={`Decrease quantity of ${item.productName}`}
                      >
                        −
                      </button>
                      <span className="quantityValue">{item.quantity}</span>
                      <button
                        type="button"
                        className="quantityButton"
                        onClick={() => handleIncreaseQuantity(item.productId)}
                        aria-label={`Increase quantity of ${item.productName}`}
                      >
                        +
                      </button>
                    </div>
                    <button
                      type="button"
                      className="removeItemButton"
                      onClick={() => handleRemoveItem(productId)}
                    >
                      Remove
                    </button>
                  </li>
                );
              })}
            </ul>
          )}

          <div className="cartTotalRow">
            <span>Total</span>
            <span>{formatCentsAsPrice(cartTotalInCents)}</span>
          </div>

          <form onSubmit={handleCheckoutSubmit} className="checkoutForm">
            <h3 className="formSectionHeading">Delivery & Payment Details</h3>

            <div className="formGroup">
              <label htmlFor="userName">Full Name</label>
              <input
                id="userName"
                type="text"
                placeholder="John Doe"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                required
              />
            </div>

            <div className="formGroup">
              <label htmlFor="userEmail">Email Address</label>
              <input
                id="userEmail"
                type="email"
                placeholder="john@example.com"
                value={customerEmail}
                onChange={(e) => setCustomerEmail(e.target.value)}
                required
              />
            </div>

            <div className="formGroup">
              <label htmlFor="userPhone">Phone Number (MTN MoMo)</label>
              <input
                id="userPhone"
                type="tel"
                placeholder="e.g. 077XXXXXXX"
                value={customerPhone}
                onChange={(e) => setCustomerPhone(e.target.value)}
                required
              />
            </div>

            <div className="formGroup">
              <label htmlFor="userLocation">Delivery Location</label>
              <input
                id="userLocation"
                type="text"
                placeholder="Street address or Apartment No."
                value={customerLocation}
                onChange={(e) => setCustomerLocation(e.target.value)}
                required
              />
            </div>

            <button
              type="submit"
              className="checkoutButton"
              disabled={!isFormValid}
            >
              Place Order via MTN MoMo
            </button>
          </form>

          {showCheckoutConfirmation && (
            <div className="checkoutConfirmation">
              <p className="confirmationTitle">Order Submitted Successfully!</p>
              <p className="ussdInstructions">
                Please dial <strong>*182*8*2222#</strong> (or your local Mobile
                Money USSD code) on your phone to authorize the pending payment
                prompt request.
              </p>
            </div>
          )}
        </aside>
      </div>

      <footer className="storeFooter">
        <p className="footerText">
          Have questions about your delivery or bulk ordering?
        </p>
        <div className="contactLinks">
          <a href="tel:+256700000000" className="contactLink">
            📞 Call/WhatsApp: +250 790 000 000
          </a>
          <a href="mailto:support@cornershopcoffee.com" className="contactLink">
            ✉️ Email: support@cornershopcoffee.com
          </a>
        </div>
      </footer>
    </div>
  );
}
