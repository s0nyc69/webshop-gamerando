import { useState } from "react";
import { useParams } from "react-router-dom";

import Footer from "../components/Footer";
import NavBar from "../components/NavBar";
import Label from "../components/Label";
import ValuePicker from "../components/ValuePicker";

import products from "../data/products.json";

export default function ProductPage() {
  const { id } = useParams();
  const product = products.find((p) => p.id === id);

  const inStock = product.stock > 0;
  const [amount, setAmount] = useState(1);


  return (
    <div className="flex flex-col min-h-screen">
      <NavBar />
      <div className="flex flex-col md:flex-row items-center justify-center p-8 gap-8">
        <img src={product.image} alt={product.name} />
        <div className="flex flex-col flex-grow gap-4">
          <h1 className="text-2xl font-bold">{product.name}</h1>
          <Label text={product.category} />
          <p className="text-xl font-semibold">${product.price.toFixed(2)}</p>
          <p className="text-gray-700">{product.description}</p>
          <p className="text-gray-700">Stock: {product.stock}</p>
          <ValuePicker value={amount} max={product.stock} onChange={(newAmount) => setAmount(newAmount)} />
        </div>
      </div>
      <Footer />
    </div>
  );
}
