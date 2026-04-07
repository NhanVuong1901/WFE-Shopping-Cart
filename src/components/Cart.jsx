import React from "react";

Cart.propTypes = {};

function Cart({ cartItems }) {
  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div className="cart">
      <h2>🛒 Cart</h2>

      {cartItems.length === 0 ? (
        <p>No items</p>
      ) : (
        <table className="cart-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Qty</th>
              <th>Price</th>
              <th>Total</th>
            </tr>
          </thead>

          <tbody>
            {cartItems.map((item) => (
              <tr key={item.id}>
                <td>{item.name}</td>
                <td>{item.quantity}</td>
                <td>${item.price}</td>
                <td>${item.price * item.quantity}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      <h3 className="total">
        💰 Total: <span>${total}</span>
      </h3>
    </div>
  );
}

export default Cart;
