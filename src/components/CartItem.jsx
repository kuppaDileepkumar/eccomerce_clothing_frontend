import { useContext } from "react";
import { CartContext } from "../context/CartContextProvider";


const CartItem = ({ item }) => {
  const { removeFromCart } = useContext(CartContext);

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: "20px",
        borderBottom: "1px solid #ccc",
        padding: "10px 0"
      }}
    >
      <img
        src={item.image}
        alt={item.name}
        width="80"
        height="80"
        style={{ objectFit: "cover", borderRadius: "8px" }}
      />

      <div style={{ flexGrow: 1 }}>
        <h3 style={{ margin: 0 }}>{item.name}</h3>
        <p style={{ margin: 0, fontSize: "14px" }}>₹{item.price}</p>
        {item.size && <p style={{ margin: 0 }}>Size: {item.size}</p>}
        {item.qty && <p style={{ margin: 0 }}>Qty: {item.qty}</p>}
      </div>

      <button
        onClick={() => removeFromCart(item._id)}
        style={{
          background: "red",
          color: "#fff",
          border: "none",
          padding: "6px 12px",
          cursor: "pointer",
          borderRadius: "4px"
        }}
      >
        Remove
      </button>
    </div>
  );
}

export default CartItem;
