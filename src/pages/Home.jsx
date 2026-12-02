import { Link } from 'react-router-dom';
import { useProducts } from '../context/ProductsContext.jsx';
import Product from '../components/Product.jsx';

const Home = () => {
  const { products, loading } = useProducts();
  const featured = products.filter((product) => product.featured === true);

  return (
    <>
      <section className="hero">
        <div className="hero-container">
          <h1 className="text-slanted">rest, relax, unwind</h1>
          <h3>Embrace your choices - we do</h3>
          <Link to="/products" className="hero-btn">
            show now
          </Link>
        </div>
      </section>

      <section className="section featured">
        <div className="title">
          <h2>
            <span>/</span> featured
          </h2>
        </div>
        <div className="featured-center section-center">
          {loading && <h2 className="section-loading">loading...</h2>}
          {featured.map((product) => (
            <Product key={product.id} product={product} />
          ))}
        </div>
        <Link to="/products" className="btn">
          all products
        </Link>
      </section>
    </>
  );
};

export default Home;
