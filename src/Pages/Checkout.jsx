import { useContext, useState } from "react";
import { CartContext } from "../Context/CartContext";
import { AuthContext } from "../Context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Checkout() {
  const { cart, totalPrice, clearCart } = useContext(CartContext);
  const { addOrder } = useContext(AuthContext);
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    mobile: "",
    address: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handlePlaceOrder = () => {
    const { name, mobile, address } = form;

    if (!name || !mobile || !address) {
      alert("Please fill all required fields");
      return;
    }

    // create order object
    const order = {
      items: cart,
      total: totalPrice,
      date: new Date().toLocaleString(),
    };

    addOrder(order); // save order to User Auth Context (localStorage)

    alert("Order Placed Successfully!");

    clearCart(); // empty cart after order

    setTimeout(() => {
      navigate("/"); // redirect home
    }, 2000);
  };

  return (
    <div className="container mt-4">
      <h2 className="mb-4 fw-bold">Checkout</h2>

      <div className="row">
        {/* LEFT SIDE - Delivery Details */}
        <div className="col-md-7">
          <div className="card p-4 shadow-sm mb-3">
            <h5 className="mb-3 fw-bold">Delivery Details</h5>

            <input
              className="form-control mb-3"
              name="name"
              placeholder="Full Name *"
              onChange={handleChange}
            />

            <input
              className="form-control mb-3"
              name="mobile"
              placeholder="Mobile No *"
              onChange={handleChange}
            />

            <textarea
              className="form-control mb-3"
              name="address"
              placeholder="Full Address *"
              rows="3"
              onChange={handleChange}
            ></textarea>
          </div>
        </div>

        {/* RIGHT SIDE - Order Summary */}
        <div className="col-md-5">
          <div className="card p-4 shadow-sm mb-3">
            <h5 className="mb-3 fw-bold">Order Summary</h5>

            {cart.length === 0 ? (
              <p className="text-muted">No items in cart</p>
            ) : (
              cart.map((item) => (
                <div
                  key={item.id}
                  className="d-flex justify-content-between mb-2 border-bottom pb-2"
                >
                  <span>
                    {item.title} (x{item.qty})
                  </span>
                  <strong>${item.price * item.qty}</strong>
                </div>
              ))
            )}

            <h5 className="text-end mt-3 fw-bold">
              Total: ${totalPrice}
            </h5>
          </div>
        </div>
      </div>

      {/* Place Order Button */}
      <button
        className="btn btn-success w-100 py-2 fw-bold mt-3"
        onClick={handlePlaceOrder}
      >
        Place Order
      </button>
    </div>
  );
}
