import { useContext, useState } from "react";
import { CartContext } from "../context/CartContextProvider";
import api from "../services/api";
import { useNavigate } from "react-router-dom";

const Checkout = () => {
  const { cart, totalPrice, clearCart } = useContext(CartContext);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleOrder = async () => {
    if (cart.length === 0) return;

    try {
      setLoading(true);
      setError("");

      const token = localStorage.getItem("token");

      // POST request to backend
      const response = await api.post(
        "/orders", // matches backend route
        { items: cart, totalPrice },
        {
          headers: {
            Authorization: `Bearer ${token}`, // include Bearer
            "Content-Type": "application/json",
          },
          withCredentials: true,
        }
      );

      // Clear cart and navigate to success page
      clearCart();
      navigate("/OrderSuccess");

      console.log("Order placed:", response.data.order);
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || "Order failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="checkout-container">
      <h2>Checkout</h2>

      {cart.length === 0 ? (
        <p>No items in cart.</p>
      ) : (
        <>
          <div className="order-items">
            {cart.map((item) => (
              <div key={item._id} className="checkout-item">
                <p>
                  {item.name} x {item.qty}
                </p>
                <p>${item.price * item.qty}</p>
              </div>
            ))}
          </div>

          <h3>Total: ${totalPrice}</h3>

          {error && <p className="error">{error}</p>}

          <button
            onClick={handleOrder}
            disabled={loading}
            className="btn btn-primary"
          >
            {loading ? "Processing..." : "Place Order"}
          </button>
        </>
      )}
    </div>
  );
};

export default Checkout;
