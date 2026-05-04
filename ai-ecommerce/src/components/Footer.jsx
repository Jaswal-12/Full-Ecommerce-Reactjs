import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">

        {/* 🏢 Brand Info */}
        <div className="footer-section">
          <h2>ShopEase</h2>
          <p>
            Your one-stop destination for trendy fashion and affordable clothing.
            We bring you the latest styles with quality and comfort.
          </p>
        </div>

        {/* 📂 Quick Links */}
        <div className="footer-section">
          <h3>Quick Links</h3>
          <ul>
            <li>Home</li>
            <li>Mens</li>
            <li>Womens</li>
            <li>Kids</li>
            <li>Cart</li>
          </ul>
        </div>

        {/* 📞 Customer Support */}
        <div className="footer-section">
          <h3>Customer Support</h3>
          <ul>
            <li>Help Center</li>
            <li>Returns</li>
            <li>Shipping Info</li>
            <li>Track Order</li>
          </ul>
        </div>

        {/* 📧 Newsletter */}
        <div className="footer-section">
          <h3>Subscribe</h3>
          <p>Get updates on latest products and offers</p>
          <input type="email" placeholder="Enter your email" />
          <button>Subscribe</button>
        </div>

      </div>

      {/* ⚖️ Bottom Bar */}
      <div className="footer-bottom">
        <p>© 2026 ShopEase. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;