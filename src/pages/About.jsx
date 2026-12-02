import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useProducts } from '../context/ProductsContext.jsx';
import { useCart } from '../context/CartContext.jsx';
import { formatPrice } from '../utils.js';
import PageHero from '../components/PageHero.jsx';

const MAX_SLIDES = 10;
const AUTOPLAY_MS = 4000;

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- Carousel (no arrows) ---------- */
const ProductCarousel = () => {
  const { products, loading, error } = useProducts();
  const { addToCart } = useCart();
  const trackRef = useRef(null);
  const [paused, setPaused] = useState(false);

  const slides = useMemo(() => products.slice(0, MAX_SLIDES), [products]);

  const scrollByCard = useCallback(() => {
    const el = trackRef.current;
    const card = el?.querySelector('.about-card');
    if (!card) return;
    const gap = parseFloat(getComputedStyle(el).columnGap) || 0;
    const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 4;
    el.scrollTo({
      left: atEnd ? 0 : el.scrollLeft + card.offsetWidth + gap,
      behavior: 'smooth',
    });
  }, []);

  useEffect(() => {
    if (paused || slides.length === 0 || prefersReducedMotion()) return;
    const id = setInterval(scrollByCard, AUTOPLAY_MS);
    return () => clearInterval(id);
  }, [paused, slides.length, scrollByCard]);

  if (loading) return <p className="about-message">loading our favourites...</p>;

  if (error || slides.length === 0) {
    return (
      <p className="about-message">
        we could not load the products right now. please try again later.
      </p>
    );
  }

  return (
    <div
      className="about-carousel"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={() => setPaused(true)}
      onTouchEnd={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div
        className="about-track"
        ref={trackRef}
        tabIndex={0}
        role="region"
        aria-roledescription="carousel"
        aria-label="Our products"
      >
        {slides.map((product) => {
          const { id, name, company, price, image, colors, description } = product;
          return (
            <article className="about-card" key={id}>
              <Link to={`/products/${id}`} className="about-card-img-wrap" aria-label={`View ${name}`}>
                <img src={image} alt={name} loading="lazy" />
              </Link>

              <div className="about-card-body">
                <p className="about-card-company">{company}</p>
                <h4 className="about-card-name">{name}</h4>
                <p className="about-card-price">{formatPrice(price)}</p>
                <p className="about-card-desc">{description}</p>

                <div className="about-card-footer">
                  <div className="about-card-colors" aria-label="Colours">
                    {colors.map((color) => (
                      <span key={color} className="about-card-color" style={{ background: color }} />
                    ))}
                  </div>
                  <button
                    type="button"
                    className="btn about-card-btn"
                    onClick={() => addToCart(product)}
                    aria-label={`Add ${name} to cart`}
                  >
                    add to cart
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
};

/* ---------- Page ---------- */
const About = () => {
  const { products } = useProducts();
  const productCount = products.length;
  const companyCount = new Set(products.map((p) => p.company)).size;

  return (
    <>
      <PageHero title="Home / About" />

      <section className="section section-center about-page">
        <div className="title">
          <h2><span>/</span> our story</h2>
        </div>

        <div className="about-story">
          <p className="about-text">
            Comfy started with one simple idea: a home should feel good to sit
            in. We pick sofas, chairs, tables and beds from makers we trust, and
            we only list pieces we would happily put in our own living rooms.
          </p>
          <p className="about-text">
            Every product page shows the real price, the colours you can choose
            and a clear description. No tricks, no hidden costs. Add what you
            like to your bag, and come back later - your bag is saved on this
            device.
          </p>

          {productCount > 0 && (
            <ul className="about-stats">
              <li><strong>{productCount}</strong><span>products</span></li>
              <li><strong>{companyCount}</strong><span>brands</span></li>
            </ul>
          )}
        </div>
      </section>

      <section className="section about-showcase">
        <div className="title">
          <h2><span>/</span> from our shelves</h2>
        </div>
        <div className="section-center">
          <ProductCarousel />
        </div>
        <Link to="/products" className="btn about-all-btn">see all products</Link>
      </section>
    </>
  );
};

export default About;