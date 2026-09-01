import { Link } from "react-router-dom";
import { useContext } from "react";
import CartContext from "../contexts/CartContext";

import Label from "./Label";

export default function ProductCard({ product }) {
  const inStock = product.stock > 0;
  const lowStock = product.stock > 0 && product.stock <= 5;

  const { addToCart } = useContext(CartContext);

  return (
    <div className="relative flex flex-col border rounded-lg shadow-md shadow-gray-300 overflow-hidden hover:scale-105 hover:shadow-lg transition-all duration-300">
      {lowStock ? (
        <div className="absolute top-2 right-0 bg-yellow-200 text-yellow-800 px-2 py-1 rounded mb-2 text-sm font-semibold motion-safe:animate-bounce">
          Only {product.stock} left in stock!
        </div>
      ) : !inStock ? (
        <div className="absolute top-2 right-0 bg-red-200 text-red-800 px-2 py-1 rounded mb-2 text-sm font-semibold">
          Out of Stock
        </div>
      ) : null}

      <img
        className="w-full h-56 object-cover"
        src={product.image}
        alt={product.name}
      />
      <div className="flex flex-col gap-4 p-4">
        <Label text={product.category} />
        <h2 className="text-lg font-bold">{product.name}</h2>
        <p className="text-xl font-bold">${product.price.toFixed(2)}</p>
        {inStock ? (
          <div className="flex flex-col lg:flex-row items-center lg:justify-center lg:items-baseline gap-2">
            <Link
              to={`/products/${product.id}`}
              className="text-center bg-blue-500 text-white py-2 px-4 rounded hover:bg-blue-600 transition-colors duration-300"
            >
              View Details
            </Link>
            <button
              onClick={() => addToCart(product, 1)}
              className="pointer mt-4 bg-orange-500 text-white py-2 px-4 rounded hover:bg-orange-600"
            >
              Add to Cart
            </button>
          </div>
        ) : (
          <Link
            to={`/products/${product.id}`}
            className="text-center bg-gray-500 text-white py-2 px-4 rounded"
            disabled
          >
            Out of Stock
          </Link>
        )}
      </div>
    </div>
  );
}
