import { useParams, useNavigate } from "react-router-dom";
import { useState } from "react";
import { categories } from "../data/categorie";

export default function FilterCategries() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [quantity, setQuantity] = useState(1);

  const product = categories.find((item) => item.id === Number(id));

  if (!product) {
    return (
      <div className="mt-24 p-6 text-center">
        <h2 className="text-xl font-semibold mb-4">Product not found</h2>
        <button
          className="px-5 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          onClick={() => navigate("/products")}
        >
          Back to Products
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto p-6 mt-24">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 bg-white rounded-2xl shadow-xl p-6 border border-gray-200">
        
        {/* Product Image */}
        <img
          src={product.image}
          alt={product.title}
          className="w-full h-[420px] rounded-xl object-cover shadow-md"
        />

        {/* Product Details */}
        <div>
          <h1 className="text-4xl font-bold text-gray-800 mb-4">
            {product.title}
          </h1>

          <p className="text-gray-600 text-lg mb-6 leading-relaxed">
            {product.description || product.des}
          </p>

          <h2 className="text-3xl font-bold mb-6">Rs {product.price}</h2>

          {/* Quantity */}
          <div className="flex items-center gap-5 mb-8">
            <button
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              className="px-4 py-2 bg-gray-200 rounded-lg text-xl hover:bg-gray-300"
            >
              -
            </button>

            <span className="text-2xl font-semibold">{quantity}</span>

            <button
              onClick={() => setQuantity(quantity + 1)}
              className="px-4 py-2 bg-gray-200 rounded-lg text-xl hover:bg-gray-300"
            >
              +
            </button>
          </div>

          {/* Add to Cart */}
          <button
            className="cursor-pointer w-full py-3 bg-blue-600 text-white rounded-xl text-lg font-semibold hover:bg-blue-800 shadow-md"
            onClick={() => console.log(`Added ${quantity} x ${product.title} to cart`)}
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}
