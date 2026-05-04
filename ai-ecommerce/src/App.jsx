import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Dummy from "./components/Dummy";
import Cart from "./components/Cart";
import Mens from "./components/Mens";
import Womens from "./components/Womens";
import Kids from "./components/Kids";
import Navbar2 from "./components/Navbar2";
import About from "./components/About";
import Footer from "./components/footer";




const App = () => {
  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    const existing = cart.find((item) => item.id === product.id);

    if (existing) {
      setCart(
        cart.map((item) =>
          item.id === product.id
            ? { ...item, qty: item.qty + 1 }
            : item
        )
      );
    } else {
      setCart([...cart, { ...product, qty: 1 }]);
    }
  };

  const removeFromCart = (id) => {
    setCart(
      cart
        .map((item) =>
          item.id === id
            ? { ...item, qty: item.qty - 1 }
            : item
        )
        .filter((item) => item.qty > 0)
    );
  };

  return (
    <BrowserRouter>
      <Navbar cart={cart} />

      <Routes>
        {/* ✅ Home with Hero */}
        <Route
          path="/"
          element={
            <>
              <Hero />
              <Dummy addToCart={addToCart} />
              <Footer/>
            </>
          }
        />

        <Route
          path="/cart"
          element={
            <Cart cart={cart} removeFromCart={removeFromCart} />
          }
        />
          <Route path="/products" element={<Navbar2/>} />
        <Route path="/mens" element={<Mens addToCart={addToCart} />} />
        <Route path="/womens" element={<Womens addToCart={addToCart} />} />
        <Route path="/kids" element={<Kids addToCart={addToCart} />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;