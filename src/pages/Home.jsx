import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className="home-container" style={{ padding: '2rem', textAlign: 'center' }}>
      <h1 className="text-4xl font-bold mb-4">Welcome to Clothing Store</h1>
      <p className="mb-6">Your one-stop shop for trendy clothes.</p>
      <Link
        to="/products"
        className="btn btn-primary"
        style={{ padding: '10px 20px', backgroundColor: '#2563eb', color: '#fff', borderRadius: '8px' }}
      >
        Shop Now
      </Link>
    </div>
  );
};

export default Home;