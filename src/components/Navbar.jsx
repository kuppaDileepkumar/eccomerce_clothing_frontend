import { Link } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContextProvider";
import { CartContext } from "../context/CartContextProvider";

export default function Navbar() {
  const { user, logout } = useContext(AuthContext);
  const { cart } = useContext(CartContext);

  return (
    <nav
      style={{
        display: "flex",
        padding: "15px 20px",
        justifyContent: "space-between",
        alignItems: "center",
        borderBottom: "1px solid #ccc",
      }}
    >
      {/* Logo */}
      <h2 style={{ margin: 0 }}>
        <Link to="/" style={{ textDecoration: "none", color: "black" }}>
          Clothing Store
        </Link>
      </h2>

      {/* Links */}
      <div style={{ display: "flex", gap: "15px", alignItems: "center" }}>
        <Link to="/products">Products</Link>

        <Link to="/cart">
          Cart ({cart.length})
        </Link>

        {!user && (
          <>
            <Link to="/login">Login</Link>
            <Link to="/signup">Sign Up</Link>
          </>
        )}

        {user && (
          <>
            <span>Hello, {user.name}</span>
            <button
              onClick={logout}
              style={{
                border: "none",
                background: "red",
                color: "#fff",
                padding: "5px 10px",
                cursor: "pointer",
                borderRadius: "4px",
              }}
            >
              Logout
            </button>
          </>
        )}
      </div>
    </nav>
  );
}
