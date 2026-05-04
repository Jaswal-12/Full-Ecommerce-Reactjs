import React from "react";
import dummyProducts from "../services/dummyProducts";
import "./Dummy.css";

const Dummy = ({ addToCart }) => {
  return (
    <div className="products-page">
      <h2>Products</h2>
      <div className="products-grid">
        {dummyProducts.map((product) => (
          <div key={product.id} className="product-card">

            {/* Image */}
            <div className="product-card-img-wrap">
              <img src={product.image} alt={product.name} />
              <span className="product-card-badge">{product.category}</span>
            </div>

            {/* Body */}
            <div className="product-card-body">
              <h3>{product.name}</h3>
              <p className="product-card-category">{product.category}</p>
              <p className="product-card-price">₹{product.price}</p>
              <button onClick={() => addToCart(product)}>Add to Cart</button>
            </div>

          </div>
        ))}
      </div>
    </div>
  );
};

export default Dummy;