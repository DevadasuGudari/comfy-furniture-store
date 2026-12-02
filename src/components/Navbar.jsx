import { Link, useLocation } from 'react-router-dom';
import { useCart } from '../context/CartContext.jsx';

const Navbar = ({ openSidebar }) => {
  const { pathname } = useLocation();
  const { openCart, itemCount } = useCart();
  const isHome = pathname === '/';

  return (
    <nav className={`navbar ${isHome ? '' : 'page'}`}>
      <div className="nav-center">
        <div>
          <button className="toggle-nav" onClick={openSidebar}>
            <i className="fas fa-bars"></i>
          </button>
          <ul className="nav-links">
            <li>
              <Link to="/" className="nav-link">home</Link>
            </li>
            <li>
              <Link to="/products" className="nav-link">products</Link>
            </li>
            <li>
              <Link to="/about" className="nav-link">about</Link>
            </li>
          </ul>
        </div>
        <img
          src={isHome ? '/images/logo-white.svg' : '/images/logo-black.svg'}
          className="nav-logo"
          alt="logo"
        />
        <div className="toggle-container">
          <button className="toggle-cart" onClick={openCart}>
            <i className="fas fa-shopping-cart"></i>
          </button>
          <span className="cart-item-count">{itemCount}</span>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
