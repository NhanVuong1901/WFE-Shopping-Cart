import React from "react";

Product.propTypes = {};

function Product({ product, onAddToCart }) {
  return (
    <tr>
      <td>{product.name}</td>
      <td>${product.price}</td>
      <td>
        <button onClick={() => onAddToCart(product)}>Add</button>
      </td>
    </tr>
  );
}

export default Product;
