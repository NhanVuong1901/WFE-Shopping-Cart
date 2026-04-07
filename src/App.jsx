import React, { useState } from "react";
import Product from "./components/Product";
import Cart from "./components/Cart";

function App() {
  const [products] = useState([
    {
      id: 1,
      name: "iPhone 15",
      price: 999,
    },
    {
      id: 2,
      name: "AirPods Pro",
      price: 249,
    },
    {
      id: 3,
      name: "Apple Watch",
      price: 399,
    },
  ]);

  const [cartItems, setCartItems] = useState([]);

  const addToCart = (product) => {
    const existingItem = cartItems.find((item) => item.id === product.id);

    if (existingItem) {
      setCartItems(
        cartItems.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      );
    } else {
      setCartItems([...cartItems, { ...product, quantity: 1 }]);
    }
  };

  return (
    <div className="app">
      {/* PRODUCT */}
      <div className="product-list">
        <h2>🛍️ Product List</h2>

        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Price</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {products.map((product) => (
              <Product
                key={product.id}
                product={product}
                onAddToCart={addToCart}
              />
            ))}
          </tbody>
        </table>
      </div>

      {/* CART */}
      <Cart cartItems={cartItems} />
    </div>
  );
}

export default App;
