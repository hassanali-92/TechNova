import { useState } from "react";
import { Link } from "react-router-dom";
import { products } from "../data/product";
export default function Home() {
  // const [selectedCategory, setSelectedCategory] = useState(null);
  return (
    <div>
      {/* HERO SECTION */}
      <div className="relative w-full h-[70vh] flex items-center justify-center bg-black">
        <img
          src="https://images.unsplash.com/photo-1511707171634-5f897ff02aa9"
          alt="Hero Banner"
          className="absolute inset-0 w-full h-full object-cover opacity-70"
        />

        <div className="relative z-10 text-center text-white px-6">
          <h1 className="text-4xl md:text-6xl font-extrabold drop-shadow-lg">
            Discover the Latest Tech
          </h1>
          <p className="mt-4 text-lg md:text-2xl font-medium">
            Smartphones • Laptops • Smartwatches • Accessories
          </p>

          <Link to="/products">
            <button className="cursor-pointer mt-6 bg-white text-black px-6 py-3 rounded-xl font-semibold shadow hover:scale-105 transition">
              Shop Now
            </button>
          </Link>
        </div>
      </div>

      {/* CATEGORIES SECTION */}
      <div className="px-6 py-10">
        <h2 className="text-3xl font-bold mb-6 text-center">Shop by Category</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {products.map((cat) => (
            <Link to={`/products/${cat.id}`}>
            <div
              key={cat.id}
              className="bg-white rounded-xl cursor-pointer shadow-lg hover:shadow-xl transition-transform hover:scale-105 overflow-hidden"
            >
              <img
                src={cat.image}
                alt={cat.title}
                className="w-full h-64 object-cover"
              />

              <div className="p-4">
                <h3 className="text-xl font-semibold">{cat.title}</h3>
                <p className="text-gray-600 mt-1">{cat.des}</p>

                <div className="flex justify-between items-center">
                  <div className="mt-5 font-bold text-lg">Rs: {cat.price}</div>

                  
                    <button className="mt-3 bg-black text-white px-4 py-2 rounded-lg hover:bg-gray-800 transition cursor-pointer">
                      View Detail
                    </button>

                </div>
              </div>
            </div>
                  </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
