import React from 'react'

export const mensProducts = [
  // ================== 20 SHIRTS ==================
  {
    id: 1,
    name: "Classic White Formal Shirt",
    category: "Shirts",
    price: 999,
    rating: 4.6,
    stock: 25,
    brand: "EliteWear",
    image: "https://images.unsplash.com/photo-1521335629791-ce4aec67dd47",
    description: "A premium white formal shirt crafted from high-quality cotton fabric. Designed with a slim fit and crisp finish, it is perfect for office wear, meetings, and formal occasions. Breathable material ensures comfort throughout the day."
  },
  {
    id: 2,
    name: "Blue Slim Fit Shirt",
    category: "Shirts",
    price: 899,
    rating: 4.4,
    stock: 30,
    brand: "StyleHub",
    image: "https://images.unsplash.com/photo-1520975916090-3105956dac38",
    description: "A stylish blue slim fit shirt tailored for a modern look. Made from soft cotton blend fabric, it offers flexibility and comfort while maintaining a sharp appearance for both casual and semi-formal occasions."
  },
  {
    id: 3,
    name: "Checked Casual Shirt",
    category: "Shirts",
    price: 799,
    rating: 4.3,
    stock: 35,
    brand: "UrbanWear",
    image: "https://images.unsplash.com/photo-1503341504253-dff4815485f1",
    description: "Trendy checked shirt designed for casual wear. Features breathable fabric and a relaxed fit, making it ideal for daily use, outings, and weekend styling."
  },
  {
    id: 4,
    name: "Black Party Wear Shirt",
    category: "Shirts",
    price: 1099,
    rating: 4.5,
    stock: 20,
    brand: "EliteWear",
    image: "https://images.unsplash.com/photo-1516826957135-700dedea698c",
    description: "Elegant black shirt designed for parties and evening events. The smooth fabric and tailored fit enhance your appearance while providing all-day comfort."
  },
  {
    id: 5,
    name: "Denim Shirt",
    category: "Shirts",
    price: 1199,
    rating: 4.4,
    stock: 18,
    brand: "DenimCo",
    image: "https://images.unsplash.com/photo-1582552938357-32b906df40cb",
    description: "A rugged denim shirt with durable stitching and stylish finish. Perfect for layering or wearing on its own for a casual yet bold look."
  },

  // ---- continuing shirts ----

  {
    id: 6,
    name: "Striped Formal Shirt",
    category: "Shirts",
    price: 949,
    rating: 4.3,
    stock: 28,
    brand: "StyleHub",
    image: "https://images.unsplash.com/photo-1520975693413-3b3d6e9cbd52",
    description: "Formal striped shirt with a professional design. Ideal for office wear with breathable fabric and a comfortable slim fit."
  },
  {
    id: 7,
    name: "Printed Casual Shirt",
    category: "Shirts",
    price: 899,
    rating: 4.2,
    stock: 32,
    brand: "UrbanWear",
    image: "https://images.unsplash.com/photo-1592878849122-5c95f8fa8c06",
    description: "Eye-catching printed shirt designed for casual outings. Lightweight and stylish, perfect for summer fashion."
  },
  {
    id: 8,
    name: "Linen Summer Shirt",
    category: "Shirts",
    price: 1299,
    rating: 4.6,
    stock: 15,
    brand: "CoolWear",
    image: "https://images.unsplash.com/photo-1593032465171-8f4d6c8bcbac",
    description: "Premium linen shirt designed for hot weather. Offers superior breathability and a relaxed fit for maximum comfort."
  },
  {
    id: 9,
    name: "Olive Green Shirt",
    category: "Shirts",
    price: 899,
    rating: 4.3,
    stock: 22,
    brand: "StyleHub",
    image: "https://images.unsplash.com/photo-1552374196-c4e7ffc6e126",
    description: "Stylish olive green shirt with a modern slim fit. Suitable for casual and semi-formal occasions."
  },
  {
    id: 10,
    name: "Grey Formal Shirt",
    category: "Shirts",
    price: 999,
    rating: 4.4,
    stock: 20,
    brand: "EliteWear",
    image: "https://images.unsplash.com/photo-1592878904946-b3cd3c2d3a93",
    description: "Elegant grey shirt with a clean and minimal design. Ideal for professional environments and formal meetings."
  },

  // ---- shirts up to 20 ----

  ...Array.from({ length: 10 }, (_, i) => ({
    id: i + 11,
    name: `Premium Shirt ${i + 11}`,
    category: "Shirts",
    price: 850 + i * 50,
    rating: (4.2 + (i % 3) * 0.2).toFixed(1),
    stock: 15 + i,
    brand: ["UrbanWear", "StyleHub", "EliteWear"][i % 3],
    image: "https://images.unsplash.com/photo-1520975916090-3105956dac38",
    description: "A well-crafted shirt designed for modern men. Combines style, comfort, and durability, making it suitable for both casual and semi-formal wear."
  })),

  // ================== 10 OTHER MEN CLOTHES ==================

  {
    id: 21,
    name: "Slim Fit Blue Jeans",
    category: "Jeans",
    price: 1299,
    rating: 4.5,
    stock: 25,
    brand: "DenimCo",
    image: "https://images.unsplash.com/photo-1582552938357-32b906df40cb",
    description: "Slim fit jeans made from stretchable denim fabric. Provides a modern look with excellent comfort for daily wear."
  },
  {
    id: 22,
    name: "Black Regular Jeans",
    category: "Jeans",
    price: 1199,
    rating: 4.3,
    stock: 30,
    brand: "DenimCo",
    image: "https://images.unsplash.com/photo-1516826957135-700dedea698c",
    description: "Classic black jeans with a regular fit. Durable and versatile, suitable for both casual and semi-formal outfits."
  },
  {
    id: 23,
    name: "Cargo Pants",
    category: "Pants",
    price: 1399,
    rating: 4.4,
    stock: 18,
    brand: "AdventureWear",
    image: "https://images.unsplash.com/photo-1552374196-c4e7ffc6e126",
    description: "Functional cargo pants with multiple pockets. Ideal for outdoor activities and travel."
  },
  {
    id: 24,
    name: "Formal Trousers",
    category: "Pants",
    price: 1499,
    rating: 4.6,
    stock: 20,
    brand: "EliteWear",
    image: "https://images.unsplash.com/photo-1592878904946-b3cd3c2d3a93",
    description: "Slim fit formal trousers with a polished look. Perfect for office and formal events."
  },
  {
    id: 25,
    name: "Grey Hoodie",
    category: "Hoodies",
    price: 1599,
    rating: 4.5,
    stock: 15,
    brand: "WinterEdge",
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7",
    description: "Comfortable hoodie with soft fleece lining. Provides warmth and style for colder days."
  },
  {
    id: 26,
    name: "Black Jacket",
    category: "Jackets",
    price: 2499,
    rating: 4.7,
    stock: 12,
    brand: "EliteWear",
    image: "https://images.unsplash.com/photo-1520975693413-3b3d6e9cbd52",
    description: "Premium black jacket with a sleek and modern design. Perfect for winter and evening wear."
  },
  {
    id: 27,
    name: "Sports Shorts",
    category: "Shorts",
    price: 499,
    rating: 4.2,
    stock: 40,
    brand: "ActiveFit",
    image: "https://images.unsplash.com/photo-1593032465171-8f4d6c8bcbac",
    description: "Lightweight sports shorts designed for workouts and running. Offers flexibility and breathability."
  },
  {
    id: 28,
    name: "Cotton Shorts",
    category: "Shorts",
    price: 549,
    rating: 4.3,
    stock: 35,
    brand: "CoolWear",
    image: "https://images.unsplash.com/photo-1592878849122-5c95f8fa8c06",
    description: "Comfortable cotton shorts for summer wear. Soft fabric ensures all-day comfort."
  },
  {
    id: 29,
    name: "Blue Denim Jacket",
    category: "Jackets",
    price: 1999,
    rating: 4.6,
    stock: 10,
    brand: "DenimCo",
    image: "https://images.unsplash.com/photo-1520975693413-3b3d6e9cbd52",
    description: "Classic denim jacket with durable construction. Adds a stylish layer to any outfit."
  },
  {
    id: 30,
    name: "Track Pants",
    category: "Pants",
    price: 899,
    rating: 4.4,
    stock: 28,
    brand: "ActiveFit",
    image: "https://images.unsplash.com/photo-1592878904946-b3cd3c2d3a93",
    description: "Comfortable track pants designed for sports and casual wear. Provides flexibility and a relaxed fit."
  }
];


import { useState } from "react";
import './Mens.css'             // ← add this

const Mens = ({ addToCart }) => {
  const [input, setInput] = useState("");
  const filteredProducts = mensProducts.filter(product =>
    product.name.toLowerCase().includes(input.toLowerCase())
  );

  return (
    <div className="mens-page">   {/* ← add this class */}
      <h1>Mens Collection</h1>
      <input
        type="text"
        placeholder="Search..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />
      <div className="mens-container">
        {filteredProducts.map((product) => (
          <div key={product.id} className="card">
            <h2>{product.name}</h2>
            <img src={product.image} alt="" />
            <p>{product.description}</p>
            <p>₹{product.price}</p>
            <button onClick={() => addToCart(product)}>Add to Cart</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Mens;