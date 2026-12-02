import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { singleProductUrl, formatPrice, normalizeProduct } from '../utils.js';
import { useCart } from '../context/CartContext.jsx';
import PageHero from '../components/PageHero.jsx';

const SingleProduct = () => {
  const { id } = useParams();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const fetchProduct = async () => {
      setLoading(true);
      try {
        const response = await fetch(`${singleProductUrl}?id=${id}`);
        if (!response.ok) throw new Error('not found');
        const data = await response.json();
        setProduct(normalizeProduct(data));
        setError(false);
      } catch (err) {
        setError(true);
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  if (loading) {
    return (
      <div className="page-loading">
        <h2>Loading...</h2>
      </div>
    );
  }

  if (error || !product) {
    return (
      <>
        <PageHero title="Home / Product" />
        <section className="section section-center">
          <h3 className="filter-error" style={{ position: 'static' }}>
            there was a problem loading the product
          </h3>
        </section>
      </>
    );
  }

  const { name, company, price, colors, image, description } = product;

  return (
    <>
      <PageHero title={`Home / ${name}`} />
      <section className="single-product">
        <div className="section-center single-product-center">
          <img src={image} className="single-product-img img" alt={name} />
          <article className="single-product-info">
            <div>
              <h2 className="single-product-title">{name}</h2>
              <p className="single-product-company text-slanted">{company}</p>
              <p className="single-product-price">{formatPrice(price)}</p>
              <div className="single-product-colors">
                {colors.map((color) => (
                  <span
                    key={color}
                    className="product-color"
                    style={{ background: color }}
                  ></span>
                ))}
              </div>
              <p className="single-product-desc">{description}</p>
              <button
                className="addToCartBtn btn"
                onClick={() => addToCart(product)}
              >
                add to cart
              </button>
            </div>
          </article>
        </div>
      </section>
    </>
  );
};

export default SingleProduct;
