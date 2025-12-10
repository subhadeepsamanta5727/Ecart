import { Link } from "react-router-dom";

import { useContext } from "react";
import { CartContext } from "../Context/CartContext";
import { motion } from "framer-motion";

export default function Cart() {
  const { cart, removeFromCart, increaseQty, decreaseQty, totalPrice } =
    useContext(CartContext);

  return (
    <div className="container mt-4">
      <h3 className="mb-4">Your Cart</h3>

      {cart.length === 0 && (
        <div className="alert alert-info text-center">
          <h5>No items in cart</h5>
        </div>
      )}

      {cart.map((item) => (
        <div
          className="card shadow-sm p-3 mb-3"
          key={item.id}
          style={{ borderRadius: "12px" }}
        >
          <div className="d-flex flex-column flex-md-row justify-content-between align-items-center">
            
            {/* PRODUCT IMAGE + TITLE */}
            <div className="d-flex align-items-center">
              <img
                src={item.images}
                alt={item.title}
                className="border rounded"
                style={{
                  width: "80px",
                  height: "80px",
                  objectFit: "contain",
                }}
              />
              <div className="ms-3">
                <h5 className="m-0">{item.title}</h5>
                <p className="m-0 fw-bold text-primary">${item.price}</p>
              </div>
            </div>

            {/* QUANTITY BUTTONS */}
            <div className="d-flex align-items-center mt-3 mt-md-0">
              <button
                className="btn btn-warning"
                onClick={() => decreaseQty(item.id)}
              >
                -
              </button>

              <span className="mx-2 fw-bold">{item.qty}</span>

              <button
                className="btn btn-warning"
                onClick={() => increaseQty(item.id)}
              >
                +
              </button>
            </div>

            {/* REMOVE BUTTON */}
            <button
              className="btn btn-danger btn-sm mt-3 mt-md-0"
              onClick={() => removeFromCart(item.id)}
            >
              Remove
            </button>
          </div>
        </div>
      ))}

      {/* TOTAL PRICE */}
      {cart.length > 0 && (
        <div className="text-end mt-4 p-3 bg-light rounded shadow-sm">
          <h4 className="fw-bold">Total Price: ${totalPrice}</h4>
        </div>
      )}
      {/* CHECKOUT NAVIGATE BUTTON */}
      {cart.length === 0 || (
      <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onHoverStart={() => console.log("hover start")}
            className="btn btn-warning w-100 py-2 fw-bold"
          ><Link to="/checkout" className="btn btn-warning me-2">
                     Proceed to Checkout
                    </Link>
          </motion.button>
      )}
      
    </div>
  );
}
