import { useContext } from "react";
import { CartContext } from "../context/CartContextProvider";

const ProductCard = ({ product }) => {
  const { addToCart } = useContext(CartContext);

  return (
    <div className="border p-4 rounded-md shadow-md flex flex-col gap-2 items-center bg-white">
      <img src={product.image} alt={product.name} className="h-40 w-40 object-cover rounded" />
      <h2 className="text-lg font-semibold">{product.name}</h2>
      <p className="text-gray-600">${product.price}</p>

      <button
        onClick={() => addToCart(product)}
        className="bg-blue-600 text-white py-1 px-3 rounded-md hover:bg-blue-700"
      >
        Add To Cart
      </button>
    </div>
  );
};

export default ProductCard;
