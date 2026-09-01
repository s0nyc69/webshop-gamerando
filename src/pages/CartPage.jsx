import { useContext, useState } from "react";
import { Link } from "react-router-dom";
import CartContext from "../contexts/CartContext";

import ValuePicker from "../components/ValuePicker";

export default function CartPage() {
  // ... die übrigen Felder nach demselben Muster ...
  const { cartItems, removeFromCart, clearCart, setCartItem } =
    useContext(CartContext);
  const [newAmounts, setNewAmounts] = useState(
    Object.fromEntries(cartItems.map((item) => [item.id, 1]))
  );

  return (
    <div className="flex-1 p-8">
      <h1 className="text-3xl text-center mb-4">Warenkorb</h1>
      {cartItems.length === 0 ? (
        <p className="text-center">Ihr Warenkorb ist leer.</p>
      ) : (
        <>
          <ul className="max-w-240 mx-auto space-y-4">
              {cartItems.map((item, index) => (
              <li
                key={item.id}
                className="flex gap-4 items-center justify-between border-1 border-slate-300 p-4 rounded-lg"
              >
                <Link to={`/products/${item.id}`} className="flex items-center gap-4">
                  <img
                    className="h-32 w-32 object-cover rounded-lg"
                    src={item.image}
                    alt={item.id}
                  />
                  <div>
                    <span>
                      {item.name}({item.quantity})
                    </span>
                  </div>
                </Link>
                <ValuePicker
                key={item.id}
                  value={newAmounts[item.id]}
                  max={item.quantity}
                  onChange={(value) => {
                    setNewAmounts({ ...newAmounts, [item.id]: value });
                  }}
                />
                <span>{(item.price * item.quantity).toFixed(2)} €</span>
                <button onClick={() => removeFromCart(item, newAmounts[item.id])}>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth="1.5"
                    stroke="currentColor"
                    className="size-6"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0"
                    />
                  </svg>
                </button>
              </li>
            ))}
          </ul>
          <div className="flex justify-center mt-4 gap-4">
            <button className="pointer flex gap-2 items-center border-1 px-4 py-2 rounded-lg hover:border-orange-500" onClick={clearCart}>
              Warenkorb leeren
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth="1.5"
                stroke="currentColor"
                className="size-6"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0"
                />
              </svg>
            </button>
          </div>
        </>
      )}
    </div>
  );
}
