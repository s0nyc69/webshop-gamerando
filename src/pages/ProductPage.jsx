import { useContext, useState } from "react";
import { Link, useParams } from "react-router-dom";

import products from "../data/products.json";
import CartContext from "../contexts/CartContext";
import Label from "../components/Label";
import ValuePicker from "../components/ValuePicker";

export default function ProductPage() {
  const { id } = useParams();
  const product = products.find((p) => p.id === id);

  console.log(product);
  const inStock = product ? product.stock > 0 : false; 
  const [amount, setAmount] = useState(1);

  const { addToCart } = useContext(CartContext);
  
  if (!product) {
    return (
      <div className="container py-5">
        <Link to="/shop" className="text-blue-500 hover:underline">
            &larr; Back to Shop
          </Link>
        <p>Produkt existiert nicht.</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 p-8 gap-8">
        <img
          className="col-span-1 md:col-span-2 w-full max-h-[70vh] object-cover"
          src={product.image}
          alt={product.name}
        />
        <div className="col-span-1 flex flex-col justify-center gap-4">
          <Link to="/shop" className="text-blue-500 hover:underline">
            &larr; Back to Shop
          </Link>
          <h1 className="text-2xl font-bold">{product.name}</h1>
          <Label text={product.category} />
          <p className="text-xl font-semibold">${product.price.toFixed(2)}</p>
          <p className="text-gray-700">{product.description}</p>
          <p className="text-gray-700">Stock: {product.stock}</p>
          {inStock ? (
            <div>
              <ValuePicker
                value={amount}
                max={product.stock}
                onChange={(newAmount) => setAmount(newAmount)}
              />
              <button
                onClick={() => addToCart(product, amount)}
                className="mt-4 bg-blue-500 text-white py-2 px-4 rounded hover:bg-blue-600"
              >
                Add to Cart
              </button>
            </div>
          ) : (
            <p className="text-red-500">Out of Stock</p>
          )}
        </div>
      </div>
    </div>
  );
}
