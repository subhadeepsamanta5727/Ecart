import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { CartContext } from "../Context/CartContext";
import { motion } from "framer-motion";

export default function ProductCard({ product }) {
  const { addToCart, cart } = useContext(CartContext);
  const navigate = useNavigate();

  const itemInCart = cart.find((p) => p.id === product.id);

  const handleBuyNow = (e) => {
    e.stopPropagation(); // Prevent navigating to product details
    if (!itemInCart) addToCart(product);
  };

  const handleCardClick = () => {
    navigate(`/product/${product.id}`);
  };

  return (
    <motion.div
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      onHoverStart={() => console.log("hover start")}
      className="card shadow-sm h-100 cursor-pointer"
      style={{ minHeight: "320px", display: "flex", flexDirection: "column" }}
    >
      <img
        src={product.thumbnail}
        className="card-img-top"
        style={{ height: "180px", objectFit: "cover" }}
        alt={product.title}
        onClick={handleCardClick}
      />

      <div className="card-body d-flex flex-column">
        <h6 className="card-title" onClick={handleCardClick}>
          {product.title}
        </h6>
        <p className="text-black fw-bold mb-3">${product.price}</p>

        <div className="mt-auto">
          <button
            className="btn btn-warning w-100"
            onClick={handleBuyNow}
          >
            Buy Now
          </button>
        </div>
      </div>
    </motion.div>
  );
}
