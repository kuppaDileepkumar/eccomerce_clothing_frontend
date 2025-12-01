import { Link } from "react-router-dom";

const OrderSuccess = () => {
  return (
    <div
      className="order-success"
      style={{ padding: '2rem', textAlign: 'center' }}
    >
      <h1 className="text-3xl font-bold mb-4">Thank you for your order!</h1>
      <p className="mb-6">Your order has been placed successfully. 🎉</p>
      <Link
        to="/products"
        className="btn btn-primary"
        style={{ padding: '10px 20px', backgroundColor: '#2563eb', color: '#fff', borderRadius: '8px' }}
      >
        Continue Shopping
      </Link>
    </div>
  );
};

export default OrderSuccess;