import React from 'react'
import './About.css'

const About = () => {
  return (
    <div className="about-page">

      {/* ══ HERO ══ */}
      <section className="about-hero">
        <div className="about-hero-content">
          <span className="about-tag">Est. 2018 · Premium Fashion</span>
          <h1>We Don't Just Sell <br /><em>Clothes. We Sell</em><br /> Confidence.</h1>
          <p className="about-hero-desc">
            Velour Couture is an Indian luxury clothing brand built on one belief —
            every person deserves to feel extraordinary in what they wear.
            From handpicked fabrics to precise tailoring, everything we do
            is done with intention.
          </p>
        </div>
        <div className="about-hero-scroll">↓ Our Story</div>
      </section>

      {/* ══ STORY ══ */}
      <section className="about-story">
        <div className="about-story-inner">
          <div className="about-section-label">Our Story</div>
          <div className="about-story-body">
            <div className="about-story-text">
              <h2>From a Single Atelier <br />to a Loved National Brand</h2>
              <p>
                Velour Couture started in 2018 in a small workshop in Ludhiana, Punjab —
                two tailors, one sewing machine, and a dream that refused to stay small.
                Our founder had spent years watching India's clothing market flood with
                low-quality, mass-produced garments that fell apart after a season.
              </p>
              <p>
                That frustration became a mission. We set out to prove that premium
                quality, thoughtful design, and fair pricing could coexist. That Indian
                customers deserved brands that treated them with the same respect as any
                global luxury label.
              </p>
              <p>
                Today, Velour Couture serves over 40,000 customers across India,
                with collections for men, women, and kids — each piece handchecked,
                each fabric approved, each design timeless. We are not a trend brand.
                We are a lasting one.
              </p>
            </div>
            <div className="about-stats-col">
              <div className="about-stat">
                <strong>6+</strong>
                <span>Years in Business</span>
              </div>
              <div className="about-stat">
                <strong>40K+</strong>
                <span>Happy Customers</span>
              </div>
              <div className="about-stat">
                <strong>800+</strong>
                <span>Styles Available</span>
              </div>
              <div className="about-stat">
                <strong>100%</strong>
                <span>Quality Checked</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══ WHY US ══ */}
      <section className="about-why">
        <div className="about-why-inner">
          <div className="about-section-label">Why Choose Us</div>
          <h2 className="about-why-title">What Makes Velour Different</h2>
          <div className="about-why-grid">

            <div className="about-why-card">
              <div className="about-why-num">01</div>
              <h3>Handpicked Premium Fabrics</h3>
              <p>Every fabric in our collection is sourced from certified mills
              across India and abroad. We test for softness, durability, colour
              retention, and breathability before a single stitch is made. No
              compromises, ever.</p>
            </div>

            <div className="about-why-card">
              <div className="about-why-num">02</div>
              <h3>12-Point Quality Check</h3>
              <p>Before any garment reaches your door, it goes through our
              rigorous 12-step inspection process — stitching, sizing, colour
              accuracy, finishing, and packaging. Only pieces that pass every
              single check leave our warehouse.</p>
            </div>

            <div className="about-why-card">
              <div className="about-why-num">03</div>
              <h3>Timeless Design, Not Fast Fashion</h3>
              <p>We don't design for one season. Every silhouette, cut, and
              colour palette in our range is chosen to remain relevant year
              after year. Buy once, wear forever — that is the Velour promise.</p>
            </div>

            <div className="about-why-card">
              <div className="about-why-num">04</div>
              <h3>Collections for the Whole Family</h3>
              <p>From sharp menswear and flowing women's silhouettes to durable
              and playful kids' clothing — Velour covers everyone under one roof.
              One brand, one standard of quality, for every member of your family.</p>
            </div>

            <div className="about-why-card">
              <div className="about-why-num">05</div>
              <h3>Fair & Transparent Pricing</h3>
              <p>Premium doesn't have to mean unaffordable. We price every piece
              honestly — you pay for the quality of the garment, not a marketing
              budget. Our value-per-wear ratio is second to none in this price
              segment.</p>
            </div>

            <div className="about-why-card">
              <div className="about-why-num">06</div>
              <h3>Easy Returns & Trusted Service</h3>
              <p>We stand behind everything we sell. If you're not satisfied for
              any reason — fit, quality, or anything else — our hassle-free return
              policy means you're never stuck with something you don't love.
              Your trust matters more than any sale.</p>
            </div>

          </div>
        </div>
      </section>

      {/* ══ COLLECTIONS STRIP ══ */}
      <section className="about-collections">
        <div className="about-collections-inner">
          <div className="about-section-label light">What We Offer</div>
          <h2>Three Collections. <br />One Standard.</h2>
          <div className="about-col-row">
            <div className="about-col-block">
              <span className="about-col-title">Mens</span>
              <p>Structured silhouettes and premium fabrics designed for the
              modern Indian man — from daily wear to formal occasions.</p>
            </div>
            <div className="about-col-sep" />
            <div className="about-col-block">
              <span className="about-col-title">Womens</span>
              <p>Elegant, fluid designs that move with you. Pieces that take
              you from morning meetings to evening events without missing a beat.</p>
            </div>
            <div className="about-col-sep" />
            <div className="about-col-block">
              <span className="about-col-title">Kids</span>
              <p>Soft, durable, and delightful clothing built to keep up
              with active kids while looking polished for every occasion.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ══ QUOTE ══ */}
      <section className="about-quote-section">
        <blockquote>
          <span className="about-quote-mark">"</span>
          We put our name on every garment because we stand behind every thread.
          If it isn't perfect, it doesn't leave our door.
          <cite>— Founder, Velour Couture</cite>
        </blockquote>
      </section>

      {/* ══ MISSION ══ */}
      <section className="about-mission">
        <div className="about-mission-inner">
          <div className="about-section-label">Our Mission</div>
          <div className="about-mission-grid">
            <div className="about-mission-item">
              <span className="about-mission-icon">◈</span>
              <h3>Sustainable Sourcing</h3>
              <p>We work only with mills and suppliers who follow ethical labour
              practices and maintain environmental standards. Looking good should
              never cost the planet or another person's dignity.</p>
            </div>
            <div className="about-mission-item">
              <span className="about-mission-icon">✦</span>
              <h3>Empowering Indian Craft</h3>
              <p>Every purchase from Velour supports Indian artisans, tailors,
              and textile workers. We are proud to be Made in India — and we
              wear that pride in every seam.</p>
            </div>
            <div className="about-mission-item">
              <span className="about-mission-icon">◎</span>
              <h3>Fashion for Everyone</h3>
              <p>We believe style has no size, gender, or price ceiling. Our
              inclusive sizing, diverse catalogue, and accessible pricing ensure
              everyone can find something they truly love.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ══ FOOTER ══ */}
      <footer className="about-footer">
        <div className="about-footer-main">

          <div className="about-footer-brand">
            <div className="footer-logo">✦ VELOUR COUTURE</div>
            <p>Premium fashion for men, women & kids.<br />
            Rooted in craft. Worn with pride.<br />
            Ludhiana, Punjab — India.</p>
            <div className="footer-socials">
              <span>Instagram</span>
              <span>Pinterest</span>
              <span>WhatsApp</span>
            </div>
          </div>

          <div className="about-footer-col">
            <h4>Shop</h4>
            <ul>
              <li>Mens Collection</li>
              <li>Womens Collection</li>
              <li>Kids Collection</li>
              <li>New Arrivals</li>
              <li>Sale</li>
            </ul>
          </div>

          <div className="about-footer-col">
            <h4>Company</h4>
            <ul>
              <li>About Us</li>
              <li>Our Story</li>
              <li>Careers</li>
              <li>Press & Media</li>
              <li>Sustainability</li>
            </ul>
          </div>

          <div className="about-footer-col">
            <h4>Support</h4>
            <ul>
              <li>Contact Us</li>
              <li>Size Guide</li>
              <li>Returns & Exchanges</li>
              <li>Shipping Policy</li>
              <li>FAQs</li>
            </ul>
          </div>

          <div className="about-footer-col">
            <h4>Stay in Touch</h4>
            <p className="footer-newsletter-text">
              Get early access to new collections and exclusive offers.
            </p>
            <div className="footer-newsletter">
              <input type="email" placeholder="Your email address" />
              <button>Subscribe</button>
            </div>
          </div>

        </div>

        <div className="about-footer-bottom">
          <p>© 2024 Velour Couture. All rights reserved. Made with care in India.</p>
          <div className="footer-legal">
            <span>Privacy Policy</span>
            <span>Terms of Service</span>
            <span>Cookie Settings</span>
          </div>
        </div>
      </footer>

    </div>
  )
}
// export default About;

export default About;