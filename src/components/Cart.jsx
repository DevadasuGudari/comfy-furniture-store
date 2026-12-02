import { useCart } from '../context/CartContext.jsx';
import { formatPrice } from '../utils.js';
import CartItem from './CartItem.jsx';

const Cart = () => {
  const { cart, cartOpen, closeCart, total } = useCart();

  return (
    <div className={`cart-overlay ${cartOpen ? 'show' : ''}`}>
      <aside className="cart">
        <button className="cart-close" onClick={closeCart}>
          <i className="fas fa-times"></i>
        </button>
        <header>
          <h3 className="text-slanted">your bag</h3>
        </header>
        <div className="cart-items">
          {cart.map((item) => (
            <CartItem key={item.id} {...item} />
          ))}
        </div>
        <footer>
          <h3 className="cart-total text-slanted">
            total : {formatPrice(total)}
          </h3>
          <button className="cart-checkout btn">checkout</button>
        </footer>
      </aside>
    </div>
  );
};

export default Cart;
