import React from 'react';
import { useState } from 'react';

const Product = ({ product }) => {
  const [addedToCart, setAddedToCart] = useState(false);

  const handleAddToCart = () => {
    setAddedToCart(true);
    // Add product to cart logic will go here
  };

  return (
    <div className="product">
      <h2>{product.name}</h2>
      <p>Price: ${product.price}</p>
      <button onClick={handleAddToCart}>Add to Cart</button>
      {addedToCart ? <p>Added to cart!</p> : null}
    </div>
  );
};

export default Product;