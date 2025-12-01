import { useContext } from "react";
import { CartContext } from "../context/CartContextProvider";
import CartItem from "../components/CartItem";
import { Link } from "react-router-dom";

const Cart = () => {
  const { cart, totalPrice, clearCart } = useContext(CartContext);

  if (cart.length === 0) {
    return (
      <div className="p-6 text-center">
        <h2>Your cart is empty 🛒</h2>
        <Link to="/products" className="btn">
          Shop Now
        </Link>
      </div>
    );
  }

  return (
    <div className="cart-container">
      <h2>Your Cart</h2>

      <div className="cart-items">
        {cart.map((item) => (
          <CartItem key={item._id} item={item} />
        ))}
      </div>

      <div className="cart-summary">
        <p>Total: ${totalPrice}</p>
        <button className="btn" onClick={clearCart}>
          Clear Cart
        </button>
        <Link to="/checkout" className="btn btn-primary">
          Checkout
        </Link>
      </div>
    </div>
  );
};

export default Cart;