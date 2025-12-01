import { useEffect, useState, useContext } from "react";
import { useParams } from "react-router-dom";
import api from "../services/api";
import { CartContext } from "../context/CartContextProvider";

const ProductDetail = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const { addToCart } = useContext(CartContext);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        const res = await api.get(`/api/products/${id}`);
        setProduct(res.data);
      } catch (err) {
        setError("Failed to fetch product.");
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;
  if (!product) return <p>Product not found.</p>;

  return (
    <div className="product-detail" style={{ padding: '2rem', display: 'flex', gap: '2rem' }}>
      <img src={product.image} alt={product.name} style={{ width: '300px', height: '300px', objectFit: 'cover', borderRadius: '8px' }} />
      <div>
        <h2 style={{ fontSize: '2rem', fontWeight: 'bold' }}>{product.name}</h2>
        <p style={{ margin: '1rem 0', fontWeight: 'bold', fontSize: '1.2rem' }}>₹{product.price}</p>
        <p style={{ marginBottom: '1rem' }}>{product.description}</p>
        <button
          onClick={() => addToCart(product)}
          style={{ padding: '10px 20px', backgroundColor: '#2563eb', color: '#fff', border: 'none', borderRadius: '6px', cursor: 'pointer' }}
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ProductDetail;