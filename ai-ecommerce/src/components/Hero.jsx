import React from 'react'
import './Hero.css'

const Hero = () => {
  return (
    <div className="hero-page">

      {/* ══ HERO BANNER ══ */}
      <section className="hero-banner">
        <div className="hero-banner-content">
          <span className="hero-tag">New Collection · 2024</span>
          <h1>
            Dress Like You <br />
            <em>Mean It.</em>
          </h1>
          <p>Premium clothing for men, women & kids. Handpicked fabrics,
          timeless design, delivered to your door.</p>
          <div className="hero-banner-btns">
            <button className="hero-btn-primary">Shop Now</button>
            <button className="hero-btn-ghost">Explore Collections</button>
          </div>
        </div>
        <div className="hero-banner-badge">
          <span>Free</span>
          <span>Shipping</span>
          <span>₹999+</span>
        </div>
      </section>

      {/* ══ MARQUEE STRIP ══ */}
      <div className="hero-marquee">
        <div className="hero-marquee-track">
          <span>Mens Collection</span><span>✦</span>
          <span>Womens Collection</span><span>✦</span>
          <span>Kids Collection</span><span>✦</span>
          <span>New Arrivals</span><span>✦</span>
          <span>Premium Fabrics</span><span>✦</span>
          <span>Free Shipping ₹999+</span><span>✦</span>
          <span>Easy Returns</span><span>✦</span>
          <span>Mens Collection</span><span>✦</span>
          <span>Womens Collection</span><span>✦</span>
          <span>Kids Collection</span><span>✦</span>
          <span>New Arrivals</span><span>✦</span>
          <span>Premium Fabrics</span><span>✦</span>
          <span>Free Shipping ₹999+</span><span>✦</span>
          <span>Easy Returns</span><span>✦</span>
        </div>
      </div>

      {/* ══ COLLECTIONS CARDS ══ */}
      <section className="hero-collections">
        <div className="hero-collections-inner">
          <div className="hero-section-label">Shop By Category</div>
          <h2 className="hero-section-title">Our Collections</h2>
          <div className="hero-col-grid">
            <div className="hero-col-card hero-col-mens">
              <div className="hero-col-overlay">
                <span>Mens</span>
                <p>Sharp cuts & premium fabrics for the modern man</p>
                <button>Shop Mens →</button>
              </div>
            </div>
            <div className="hero-col-card hero-col-womens">
              <div className="hero-col-overlay">
                <span>Womens</span>
                <p>Elegant silhouettes crafted for every occasion</p>
                <button>Shop Womens →</button>
              </div>
            </div>
            <div className="hero-col-card hero-col-kids">
              <div className="hero-col-overlay">
                <span>Kids</span>
                <p>Soft, durable & delightful styles for little ones</p>
                <button>Shop Kids →</button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══ ABOUT STRIP ══ */}
      <section className="hero-about">
        <div className="hero-about-inner">
          <div className="hero-about-text">
            <div className="hero-section-label">Who We Are</div>
            <h2>India's Premium Clothing Brand — Built on Quality & Trust</h2>
            <p>
              Velour Couture was founded in 2018 in Ludhiana, Punjab, with one
              mission — to bring luxury-level quality clothing to everyday Indians
              at honest prices. We believe you should never have to choose between
              looking good and spending smart.
            </p>
            <p>
              Every piece in our store has been handpicked, quality-tested,
              and approved by our in-house team before it reaches you. We source
              our fabrics from certified mills, work with skilled tailors, and
              follow a strict 12-point quality check on every single order.
            </p>
            <p>
              Whether you're dressing for the office, a family occasion, or
              everyday comfort — Velour Couture has something crafted perfectly
              for you. And with collections for men, women, and kids, your whole
              family is covered.
            </p>
            <div className="hero-about-points">
              <div className="hero-point">✦ Premium fabrics, honest prices</div>
              <div className="hero-point">✦ 12-point quality check on every order</div>
              <div className="hero-point">✦ Mens, Womens & Kids collections</div>
              <div className="hero-point">✦ Free shipping on orders above ₹999</div>
              <div className="hero-point">✦ Easy 7-day returns, no questions asked</div>
              <div className="hero-point">✦ 40,000+ happy customers across India</div>
            </div>
          </div>
          <div className="hero-about-stats">
            <div className="hero-about-stat">
              <strong>6+</strong>
              <span>Years in Fashion</span>
            </div>
            <div className="hero-about-stat">
              <strong>40K+</strong>
              <span>Happy Customers</span>
            </div>
            <div className="hero-about-stat">
              <strong>800+</strong>
              <span>Curated Styles</span>
            </div>
            <div className="hero-about-stat">
              <strong>100%</strong>
              <span>Quality Checked</span>
            </div>
          </div>
        </div>
      </section>

      {/* ══ FEATURES ══ */}
      <section className="hero-features">
        <div className="hero-features-inner">
          <div className="hero-section-label">Why Shop With Us</div>
          <h2 className="hero-section-title">The Velour Difference</h2>
          <div className="hero-features-grid">

            <div className="hero-feature-card">
              <div className="hero-feature-icon">◈</div>
              <h3>Premium Quality Fabrics</h3>
              <p>Every fabric is sourced from certified mills and tested for
              softness, durability, and colour retention before stitching begins.
              We settle for nothing less than perfect.</p>
            </div>

            <div className="hero-feature-card">
              <div className="hero-feature-icon">✦</div>
              <h3>12-Point Quality Check</h3>
              <p>Each garment passes a thorough inspection covering stitching,
              sizing, finishing, and packaging. Only products that pass every
              checkpoint leave our warehouse.</p>
            </div>

            <div className="hero-feature-card">
              <div className="hero-feature-icon">◎</div>
              <h3>Timeless, Not Trendy</h3>
              <p>We design for longevity. Every cut, colour, and silhouette is
              chosen to remain relevant season after season — so your wardrobe
              works harder and lasts longer.</p>
            </div>

            <div className="hero-feature-card">
              <div className="hero-feature-icon">❋</div>
              <h3>Free Shipping & Easy Returns</h3>
              <p>Orders above ₹999 ship absolutely free across India. And if
              anything isn't right, our 7-day hassle-free return policy means
              you're never stuck with a bad purchase.</p>
            </div>

            <div className="hero-feature-card">
              <div className="hero-feature-icon">◆</div>
              <h3>Whole Family Covered</h3>
              <p>From sharp menswear to flowing women's silhouettes to soft
              kids' clothing — one brand, one standard of quality, for
              everyone under your roof.</p>
            </div>

            <div className="hero-feature-card">
              <div className="hero-feature-icon">◉</div>
              <h3>Made in India, Proudly</h3>
              <p>Every purchase supports Indian artisans and textile workers.
              Rooted in Punjab. Worn across the nation. We are proud to be
              a truly Indian brand.</p>
            </div>

          </div>
        </div>
      </section>

      {/* ══ PROMISE BANNER ══ */}
      <section className="hero-promise">
        <div className="hero-promise-inner">
          <span className="hero-tag">Our Promise to You</span>
          <h2>
            "Every garment that leaves our door <br />
            <em>is one we are proud to put our name on."</em>
          </h2>
          <p>
            We don't ship products we wouldn't wear ourselves. That is the
            Velour standard — and it never changes, no matter how big we grow.
          </p>
          <div className="hero-promise-pills">
            <span>✔ Premium Quality</span>
            <span>✔ Honest Pricing</span>
            <span>✔ Trusted by 40,000+</span>
            <span>✔ Made in India</span>
          </div>
        </div>
      </section>

      {/* ══ TESTIMONIALS ══ */}
      <section className="hero-testimonials">
        <div className="hero-testimonials-inner">
          <div className="hero-section-label">What Customers Say</div>
          <h2 className="hero-section-title">Loved Across India</h2>
          <div className="hero-reviews-grid">

            <div className="hero-review-card">
              <div className="hero-review-stars">★★★★★</div>
              <p>"The fabric quality is unlike anything I've found at this price.
              I ordered a kurta and was genuinely surprised — it felt premium,
              stitched perfectly, and the colour didn't fade after washing."</p>
              <div className="hero-review-author">
                <div className="hero-review-avatar">R</div>
                <div>
                  <strong>Rahul M.</strong>
                  <span>Delhi</span>
                </div>
              </div>
            </div>

            <div className="hero-review-card">
              <div className="hero-review-stars">★★★★★</div>
              <p>"I bought the women's collection for Diwali and received so many
              compliments. The sizing was perfect and delivery was super fast.
              Will definitely be ordering again soon!"</p>
              <div className="hero-review-author">
                <div className="hero-review-avatar">P</div>
                <div>
                  <strong>Priya S.</strong>
                  <span>Mumbai</span>
                </div>
              </div>
            </div>

            <div className="hero-review-card">
              <div className="hero-review-stars">★★★★★</div>
              <p>"Ordered kids' clothes for my daughter and the quality was
              outstanding. Soft material, great stitching, and the design was
              exactly as shown. Return process was easy too. 10/10 brand."</p>
              <div className="hero-review-author">
                <div className="hero-review-avatar">A</div>
                <div>
                  <strong>Anita K.</strong>
                  <span>Bengaluru</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

    </div>
  )
}

// export default Hero;
export default Hero;