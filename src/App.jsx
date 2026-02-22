import { useState, useEffect } from "react";
import products from "./data.json"; // or './products.json'
import "./App.css";

function App() {
  // Load cart from localStorage on mount, or empty array
  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem("cart");
    return savedCart ? JSON.parse(savedCart) : [];
  });
  const [showModal, setShowModal] = useState(false);

  const clearCart = () => {
    setCart([]);
    setShowModal(false);
  };

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  // Add or increase quantity
  const addToCart = (product) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.name === product.name);
      if (existingItem) {
        return prevCart.map((item) =>
          item.name === product.name
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      }
      return [...prevCart, { ...product, quantity: 1 }];
    });
  };

  // Update quantity (+1 or -1)
  const updateQuantity = (name, change) => {
    setCart(
      (prevCart) =>
        prevCart
          .map((item) =>
            item.name === name
              ? { ...item, quantity: Math.max(1, item.quantity + change) }
              : item,
          )
          .filter((item) => item.quantity > 0), // remove if quantity reaches 0
    );
  };

  // Remove item completely
  const removeItem = (name) => {
    setCart((prevCart) => prevCart.filter((item) => item.name !== name));
  };

  // Calculate total price
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  // Cart item count for header
  const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="app-container">
      <header>
        <h1>Desserts</h1>
      </header>

      <main className="content">
        <section className="products-grid">
          {products.map((product) => {
            const inCart = cart.find((item) => item.name === product.name);
            return (
              <div key={product.name} className="product-card">
                <img
                  src={`/images/${product.image.thumbnail.split("/").pop()}`}
                  alt={product.name}
                  className="product-image"
                />
                <div className="product-info">
                  <p className="category">{product.category}</p>
                  <h3 className="name">{product.name}</h3>
                  <p className="price">${product.price.toFixed(2)}</p>
                </div>

                {inCart ? (
                  <div className="quantity-controls">
                    <button
                      onClick={() => updateQuantity(product.name, -1)}
                      className="qty-btn"
                    >
                      -
                    </button>
                    <span>{inCart.quantity}</span>
                    <button
                      onClick={() => updateQuantity(product.name, 1)}
                      className="qty-btn"
                    >
                      +
                    </button>
                  </div>
                ) : (
                  <button
                    className="add-to-cart-btn"
                    onClick={() => addToCart(product)}
                  >
                    Add to Cart
                  </button>
                )}
              </div>
            );
          })}
        </section>

        <aside className="cart-sidebar">
          <h2>Your Cart ({itemCount})</h2>

          {cart.length === 0 ? (
            <p>Your added items will appear here.</p>
          ) : (
            <>
              {cart.map((item) => (
                <div key={item.name} className="cart-item">
                  <div className="item-details">
                    <strong>{item.name}</strong>
                    <div>
                      {item.quantity} × ${item.price.toFixed(2)}
                    </div>
                  </div>
                  <div className="item-actions">
                    <button
                      onClick={() => updateQuantity(item.name, -1)}
                      className="qty-btn small"
                    >
                      -
                    </button>
                    <span>{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.name, 1)}
                      className="qty-btn small"
                    >
                      +
                    </button>
                    <button
                      onClick={() => removeItem(item.name)}
                      className="remove-btn"
                    >
                      Remove
                    </button>
                  </div>
                  <div className="item-total">
                    ${(item.price * item.quantity).toFixed(2)}
                  </div>
                </div>
              ))}

              <div className="cart-total">
                <strong>Order Total</strong>
                <strong>${total.toFixed(2)}</strong>
              </div>

              <button
                className="confirm-btn"
                onClick={() => setShowModal(true)}
              >
                Confirm Order
              </button>
            </>
          )}
        </aside>
      </main>
      {showModal && (
        <div className="modal-overlay">
          <div className="modal">
            <h2>Order Confirmed</h2>
            <p>Thank you for your order!</p>
            <p>
              Your total: <strong>${total.toFixed(2)}</strong>
            </p>
            <p>This is a demo — enjoy your desserts! 🍰</p>

            <button className="start-new-btn" onClick={clearCart}>
              Start New Order
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
