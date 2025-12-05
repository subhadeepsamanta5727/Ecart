import { useState, useContext } from "react";
import { AuthContext } from "../Context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const [id, setId] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    if(id.trim()==""||password.trim()==""){
      alert("Place enter ID and Password both!")
      return;
    }
    if (login({ id, password })) {
      navigate("/account");
    } else {
      alert("Invalid Credentials");
    }
  };
  const goToSignup = () => {
    navigate("/Signup");
  };

  return (
    <div className="container d-flex justify-content-center align-items-center vh-100">
      <div className="card p-4 shadow-lg" style={{ width: "350px" }}>

        <h3 className="text-center mb-4">Login</h3>

        {/* User ID */}
        <input
          className="form-control mb-3"
          onChange={(e) => setId(e.target.value)}
          placeholder="User ID"
        
        />

        {/* Password */}
        <input
          className="form-control mb-3"
          type="password"
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Password"
         
        />

        {/* Login Button */}
        <button
          className="btn btn-warning w-100"
          onClick={handleLogin}
        >
          Login
        </button>

        {/* Signup Redirect */}
        <p className="text-center mt-3">
          Don't have an account?  
          <button
            className="btn btn-link p-0 ms-1"
            onClick={goToSignup}
          >
            Signup
          </button>
        </p>

      </div>
    </div>
  );
}
