
import { useCart } from "../context/CardContext";
import { Link } from "react-router-dom";
import { products } from "../data/product";
export default function AddCard() {
  const {
    cartItems,
    totalCartPrice,
    updateCartQty,
    removeCartItem,
  } = useCart();

  const handleIncrease = (item) => {
    updateCartQty(item, 1);
  };

  const handleDecrease = (item) => {
    if (item.cartQty > 1) updateCartQty(item, -1);
  };

  return (
    <div className="pt-24 max-w-6xl mx-auto px-4">
      <h2 className="text-2xl font-bold mb-6">Your Cart</h2>

      {cartItems.length === 0 ? (
        <p className="text-gray-500 text-center mt-20">Your cart is empty</p>
      ) : (
        <div className="flex flex-col gap-4">
          {cartItems.map((item) => (
            <div
              key={item.id + item.CardGifts}
              className="flex items-center gap-4 border rounded-lg p-4 shadow-sm"
            >
              {/* Product Image */}
              <Link to={`/products/${item.id}`}>
              <img src={item.image}alt={item.title}className="w-20 h-20 object-cover rounded-md"/>
           </Link>
              {/* Product Info */}
              <div className="flex-1 flex flex-col">
                <h5 className="font-semibold text-lg">{item.title}</h5>
                <span className="text-gray-500 text-sm">
                  Gift: {item.CardGifts || "None"}
                </span>
                <span className="text-blue-600 font-bold text-lg">
                  Rs: {item.price}
                </span>
              </div>

              {/* Quantity Controls */}
              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleDecrease(item)}
                  className="px-2 py-1 bg-gray-200 rounded hover:bg-gray-300"
                  disabled={item.cartQty === 1}
                >
                  -
                </button>
                <span>{item.cartQty}</span>
                <button
                  onClick={() => handleIncrease(item)}
                  className="px-2 py-1 bg-gray-200 rounded hover:bg-gray-300"
                >
                  +
                </button>
              </div>

              {/* Item Total */}
              <div className="ml-4 font-semibold">
               Total Rs: {item.price * item.cartQty}
              </div>

              {/* Remove Button */}
              <button
                onClick={() => removeCartItem(item)}
                className="ml-4 text-red-600 font-bold"
              >
                X
              </button>
            </div>
          ))}
        </div>
      )}
<Link to="/CheackOut">
      {/* Cart Total & Checkout */}
      {cartItems.length > 0 && (
        <div className="mt-6 flex justify-between items-center">
          <span className="font-bold text-lg">Total: ${totalCartPrice}</span>
          <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
            Checkout
          </button>
        </div>
      )}
      </Link>
    </div>
  );
}
