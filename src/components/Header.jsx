import { Link, useLocation } from "react-router-dom";
import { useCart } from "../context/CardContext";

function Header() {
  const location = useLocation();
  const { totalCartItems } = useCart(); // Get total cart items

  const isCartPage = location.pathname === "/Addtocard";
  const isProductsPage = location.pathname === "/products";
  const isCheackOutPage = location.pathname === "/CheackOut";

  return (
    <header className="w-full bg-black text-white shadow-md fixed top-0 left-0 z-40">
      <div className="max-w-6xl mx-auto px-4 py-2 flex justify-between items-center">
        
        {/* Logo */}
        <Link to="/" className="text-2xl font-bold text-gray-800 flex items-center gap-2">
          <img src="/v.png" alt="Logo" className="h-[70px]" />
        
        </Link>

        {/* Navigation */}
        <div className="flex items-center gap-6">
          {/* Products Link */}
          <Link
            to="/products"
            className={`font-medium ${isProductsPage ? "text-blue-600" : "hover:text-blue-600"}`}
          >
            Products
          </Link>

          {/* Cart Icon */}
          <Link to="/Addtocard" className="relative">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill={isCartPage ? "currentColor" : "none"} // fill blue if active
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
              className={`w-8 h-8 cursor-pointer ${isCartPage ? "text-blue-600" : ""}`}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 0 0-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 0 0-16.536-1.84M7.5 14.25 5.106 5.272M6 20.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Zm12.75 0a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z"
              />
            </svg>

            {/* Item count badge */}
            {totalCartItems > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
                {totalCartItems}
              </span>
            )}
          </Link>
           <Link
            to="/CheackOut"
            className={`font-medium ${isCheackOutPage ? "text-blue-600" : "hover:text-blue-600"}`}
          >
            CheackOut
          </Link>
        </div>
      </div>
    </header>
  );
}

export default Header;
