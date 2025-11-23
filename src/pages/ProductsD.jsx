import { Link, useNavigate, useParams } from "react-router-dom";
import { products } from "../data/product";
import { useCart } from "../context/CardContext";
import { useState } from "react";

const gifts = [
  { id: 1, name: "Airbuds" },
  { id: 2, name: "Small Speaker" },
  { id: 3, name: "Back Cover" },
  { id: 4, name: "Wireless Keyboard and Mouse" },
  { id: 5, name: "C-Type LED" },
];

function ProductsD() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { cartItems, addToCart, totalCartItems, totalCartPrice } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [selectedGift, setSelectedGift] = useState(gifts[0].name);

  const product = products.find((product) => product.id === +id);
console.log("cartItems -->", cartItems);
  console.log("totalCartItems -->", totalCartItems);
  console.log("totalCartPrice -->", totalCartPrice);
  if (!product) {
    return (
      <div className="flex justify-center items-center h-screen">
        <button
          onClick={() => navigate("/products")}
          className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
        >
          Go to Products Page
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto mt-24 p-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 bg-white rounded-2xl shadow-xl p-6 border border-gray-200">
        {/* Product Image */}
        <div className="flex justify-center items-center">
          <img
            src={product.image}
            alt={product.title}
            className="rounded-xl shadow-lg object-contain max-h-[400px]"
          />
        </div>

        {/* Product Details */}
        <div className="flex flex-col justify-between">
          <div>
            <h1 className="text-4xl font-bold text-gray-800 mb-4">
              {product.title}
            </h1>
            <p className="text-gray-600 text-lg mb-6">{product.description}</p>

            <h2 className="text-3xl font-bold mb-6">RS {product.price}</h2>

            {/* Gift Selector */}
            <div className="mb-6">
              <label className="block text-lg font-semibold text-gray-800 mb-2">
                Select Free Gift:
              </label>
              <select
                value={selectedGift}
                onChange={(e) => setSelectedGift(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-lg transition"
              >
                {gifts.map((gift) => (
                  <option key={gift.id} value={gift.name}>
                    {gift.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Quantity Selector */}
            <div className="flex items-center gap-4 mb-6">
              <button
                className="px-4 py-2 bg-gray-200 rounded-lg text-xl hover:bg-gray-300 transition"
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
              >
                -
              </button>
              <span className="text-2xl font-semibold">{quantity}</span>
              <button
                className="px-4 py-2 bg-gray-200 rounded-lg text-xl hover:bg-gray-300 transition"
                onClick={() => setQuantity(quantity + 1)}
              >
                +
              </button>
            </div>

            {/* Total Price */}
            <h3 className="text-2xl font-semibold mb-6">
              Total: RS {quantity * product.price}
            </h3>
          </div>

          {/* Add to Cart Button */}
          <Link to="/Addtocard">
          <button
            className="w-full py-3 bg-blue-600 text-white rounded-xl text-lg font-semibold hover:bg-blue-800 shadow-md transition"
            onClick={() => addToCart(product, quantity, selectedGift)}
          >
            Add to Cart
          </button>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default ProductsD;
