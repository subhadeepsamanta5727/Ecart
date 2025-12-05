import { useContext, useEffect } from "react";
import { AuthContext } from "../Context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Account() {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  // Redirect if user is not logged in
  useEffect(() => {
    if (!user) {
      navigate("/login");
    }
  }, [user, navigate]);

  if (!user) {
    return <h3>Loading...</h3>; // Prevent crash
  }

  return (
    <div className="container mt-4">
      <h2>My Account</h2>

      <h4 className="mt-4">User Info</h4>
      <ul className="list-group mb-4">
        <li className="list-group-item"><strong>Name:</strong> {user?.name}</li>
        <li className="list-group-item"><strong>Mobile:</strong> {user?.mobile}</li>
        <li className="list-group-item"><strong>Address:</strong> {user?.address}</li>
      </ul>

      <h4>Order History</h4>

      {user?.orderHistory?.length === 0 && (
        <p>No orders found</p>
      )}

      {user?.orderHistory?.map((order, index) => (
        <div className="card p-3 mb-3" key={index}>
          <h5>Order #{index + 1}</h5>
          <p><strong>Date:</strong> {order.date}</p>

          <h6>Items:</h6>
          <ul>
            {order.items.map((item) => (
              <li key={item.id}>
                {item.title} × {item.qty} — ₹{item.price * item.qty}
              </li>
            ))}
          </ul>

          <h5 className="text-end">Total: ₹{order.total}</h5>
        </div>
      ))}
    

      <button className="btn btn-danger" onClick={logout}>Logout</button>
    </div>
  );
}
