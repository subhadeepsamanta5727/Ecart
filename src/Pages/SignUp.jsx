import { useState, useContext } from "react";
import { AuthContext } from "../Context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Signup() {
  const { signup } = useContext(AuthContext);
  const navigate = useNavigate();

  const [form, setForm] = useState({
    id: "",
    password: "",
    name: "",
    mobile: "",
    address: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };
  const handleSignup = () => {
   
    signup(form);
    navigate("/login");
    }
  
  return (
   <div className="container mt-5" style={{ maxWidth: "400px" }}>
  <div className="card p-4 shadow">
    <h3 className="text-center mb-3">Create Account</h3>

    <div className="mb-3">
      <label className="form-label">User ID</label>
      <input
        type="text"
        name="id"
        onChange={handleChange}
        className="form-control"
        placeholder="Enter User ID"
      />
    </div>

    <div className="mb-3">
      <label className="form-label">Password</label>
      <input
        type="password"
        name="password"
        onChange={handleChange}
        className="form-control"
        placeholder="Enter Password"
      />
    </div>

    <div className="mb-3">
      <label className="form-label">Name</label>
      <input
        type="text"
        name="name"
        onChange={handleChange}
        className="form-control"
        placeholder="Enter Name"
      />
    </div>

    <div className="mb-3">
      <label className="form-label">Mobile No</label>
      <input
        type="text"
        name="mobile"
        onChange={handleChange}
        className="form-control"
        placeholder="Enter Mobile Number"
      />
    </div>

    <div className="mb-3">
      <label className="form-label">Address</label>
      <input
        type="text"
        name="address"
        onChange={handleChange}
        className="form-control"
        placeholder="Enter Address"
      />
    </div>

    <button onClick={handleSignup} className="btn btn-warning w-100">
      Signup
    </button>
  </div>
</div>
  );
}
