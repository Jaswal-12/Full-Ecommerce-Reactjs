import React, { useState } from 'react'
import Navbar2 from './Navbar2'
import Footer from './Footer'
import './ProductCard.css'

const ProductCard = () => {
  const [activeTab, setActiveTab] = useState('story');

  return (
    <>
      {/* ── TOP NAV ── */}
      <div className="page-container">
        {/* <Navbar2 /> */}
      </div>

      {/* ══ FULL SCREEN HERO IMAGE ══ */}
      <section className="pc-hero">
        {/* Replace the src below with your actual image */}
        <img
          src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1800&q=80"
          alt="Premium Collection"
          className="pc-hero-img"
        />
        {/* Dark gradient overlay */}
        <div className="pc-hero-overlay" />

        {/* Content on top of image */}
        <div className="pc-hero-content">
          <span className="pc-hero-tag">New Arrival · 2024 Collection</span>
          <h1>
            Crafted for the <br />
            <em>Bold & Beautiful</em>
          </h1>
          <p>
            Premium fabrics. Timeless silhouettes. Designed to make
            you feel extraordinary every single day.
          </p>
          <div className="pc-hero-btns">
            <button className="pc-btn-primary">Shop The Look</button>
            <button className="pc-btn-ghost">View All Collections</button>
          </div>
        </div>

        {/* Scroll hint */}
        <div className="pc-hero-scroll">
          <span />
          <p>Scroll to explore</p>
        </div>
      </section>

      {/* ══ PRODUCT HIGHLIGHT STRIP ══ */}
      <section className="pc-strip">
        <div className="pc-strip-item">
          <span className="pc-strip-icon">◈</span>
          <span>Premium Quality Fabrics</span>
        </div>
        <div className="pc-strip-dot">✦</div>
        <div className="pc-strip-item">
          <span className="pc-strip-icon">◎</span>
          <span>Free Shipping ₹999+</span>
        </div>
        <div className="pc-strip-dot">✦</div>
        <div className="pc-strip-item">
          <span className="pc-strip-icon">❋</span>
          <span>7-Day Easy Returns</span>
        </div>
        <div className="pc-strip-dot">✦</div>
        <div className="pc-strip-item">
          <span className="pc-strip-icon">◆</span>
          <span>12-Point Quality Check</span>
        </div>
      </section>

      {/* ══ SPLIT — IMAGE + DESCRIPTION ══ */}
      <section className="pc-split">
        <div className="pc-split-img-wrap">
          <img
            src="https://images.unsplash.com/photo-1445205170230-053b83016050?w=900&q=80"
            alt="Collection Detail"
          />
          <div className="pc-split-img-badge">
            <strong>40K+</strong>
            <span>Happy Customers</span>
          </div>
        </div>

        <div className="pc-split-text">
          <div className="pc-label">Our Signature Collection</div>
          <h2>Where Comfort <br /> Meets Elegance</h2>

          <p>
            Every piece in our collection tells a story — of skilled hands,
            carefully sourced fabrics, and a design philosophy that puts
            you first. We don't follow fast fashion. We create clothing
            that lasts, looks incredible, and feels even better.
          </p>
          <p>
            From structured menswear to flowing women's silhouettes and
            soft kids' clothing — each garment is handchecked, quality-approved,
            and delivered with care directly to your door.
          </p>

          {/* Tab switcher */}
          <div className="pc-tabs">
            <button
              className={`pc-tab ${activeTab === 'story' ? 'active' : ''}`}
              onClick={() => setActiveTab('story')}
            >Fabric
            </button>
            <button
              className={`pc-tab ${activeTab === 'fit' ? 'active' : ''}`}
              onClick={() => setActiveTab('fit')}
            >Fit & Size
            </button>
            <button
              className={`pc-tab ${activeTab === 'care' ? 'active' : ''}`}
              onClick={() => setActiveTab('care')}
            >Care
            </button>
          </div>

          <div className="pc-tab-content">
            {activeTab === 'story' && (
              <p>
                We source only from certified mills — fabrics tested for
                softness, breathability, colour retention, and durability.
                Our signature blend uses 100% premium cotton with a
                pre-washed finish for instant comfort.
              </p>
            )}
            {activeTab === 'fit' && (
              <p>
                Our fits are designed for real Indian body types — not
                just western sizing. We offer XS to 3XL with detailed
                size charts on every product. When in doubt, size up
                for a relaxed fit or size down for a structured look.
              </p>
            )}
            {activeTab === 'care' && (
              <p>
                Machine wash cold on gentle cycle. Do not tumble dry.
                Iron on medium heat. Avoid bleach. With proper care,
                our garments retain their shape and colour for years —
                not just seasons.
              </p>
            )}
          </div>

          <button className="pc-cta-btn">Explore The Collection →</button>
        </div>
      </section>

      {/* ══ FULL WIDTH QUOTE BANNER ══ */}
      <section className="pc-quote-banner">
        <div className="pc-quote-inner">
          <span className="pc-quote-mark">"</span>
          <h2>
            Fashion is not just what you wear —
            it's how you <em>choose to show up</em> in the world.
          </h2>
          <p>— Velour Couture, Ludhiana</p>
        </div>
      </section>

      {/* ══ THREE FEATURE IMAGES ══ */}
      <section className="pc-three-grid">
        <div className="pc-grid-card">
          <img
            src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=700&q=80"
            alt="Womens"
          />
          <div className="pc-grid-card-overlay">
            <span>Womens</span>
            <button>Shop Now →</button>
          </div>
        </div>

        <div className="pc-grid-card pc-grid-card--tall">
          <img
            src="https://images.unsplash.com/photo-1617137968427-85924c800a22?w=700&q=80"
            alt="Mens"
          />
          <div className="pc-grid-card-overlay">
            <span>Mens</span>
            <button>Shop Now →</button>
          </div>
        </div>

        <div className="pc-grid-card">
          <img
            src="https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=700&q=80"
            alt="Kids"
          />
          <div className="pc-grid-card-overlay">
            <span>Kids</span>
            <button>Shop Now →</button>
          </div>
        </div>
      </section>

      {/* ══ FOOTER ══ */}
      <Footer />
    </>
  )
}

export default ProductCard;