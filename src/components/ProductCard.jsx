import { Link } from "react-router-dom";

function ProductCard({ product }) {
  const totalStars = 5;

  return (
    <div className="relative max-w-sm rounded-xl overflow-hidden shadow-lg">
      <Link to={`/products/${product.id}`}>
      <img className="w-full h-60 object-cover" src={product.image} alt="product image" />
      </Link>
<Link to={`/products/${product.id}`}>
      <div className="max-h-32 mb-24 px-6 py-4">
        <div className="font-bold text-xl mb-2">{product.title}</div>

        <div className="flex mb-2">
          {Array.from({ length: totalStars }).map((key, index) => (
            <svg
              key={index}
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill={index < product.rating ? "yellow" : "gray"}
              stroke=""
              strokeWidth="1.5"
              className="w-6 h-6 text-yellow-400"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M11.48 3.499a.562.562 0 0 1 1.04 0l2.125 5.111a.563.563 0 0 0 .475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 0 0-.182.557l1.285 5.385a.562.562 0 0 1-.84.61l-4.725-2.885a.562.562 0 0 0-.586 0L6.982 20.54a.562.562 0 0 1-.84-.61l1.285-5.386a.562.562 0 0 0-.182-.557l-4.204-3.602a.562.562 0 0 1 .321-.988l5.518-.442a.563.563 0 0 0 .475-.345L11.48 3.5Z"
              />
            </svg>
          ))}
          <span> ({product.rating})</span>
        </div>

        <p className="text-gray-700 text-base">{product.description}</p>
      </div>
      </Link>

     

      <div className=" absolute w-full bottom-0 flex justify-between mb-2 px-6 pt-4 pb-2">
  <p className="font-bold text-lg">Rs: {product.price}</p>

  <Link to="/Addtocard">
    <button className=" cursor-pointer bg-black text-white px-4 py-2 rounded-lg hover:bg-gray-800 transition">
      Add to Cart
    </button>
  </Link>
</div>

    </div>
  );
}


export default ProductCard;