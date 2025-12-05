import { useState } from "react";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    mobile: "",
    message: "",
  });

  const [msg, setMsg] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // save messages locally (optional)
    const messages = JSON.parse(localStorage.getItem("messages")) || [];
    messages.push(form);
    localStorage.setItem("messages", JSON.stringify(messages));

    setMsg("Your message has been sent! We will contact you soon.");

    setForm({
      name: "",
      email: "",
      mobile: "",
      message: "",
    });
  };

  return (
    <div className="container mt-5" style={{ maxWidth: "600px" }}>
      <h2 className="mb-4 text-center">Contact Us</h2>

      {msg && <div className="alert alert-success">{msg}</div>}

      <form onSubmit={handleSubmit} className="border p-4 rounded shadow-sm bg-light text-dark">

        <div className="mb-3">
          <label className="form-label">Full Name</label>
          <input
            type="text"
            name="name"
            className="form-control"
            required
            value={form.name}
            onChange={handleChange}
            placeholder="Enter your full name"
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Email ID</label>
          <input
            type="email"
            name="email"
            required
            className="form-control"
            value={form.email}
            onChange={handleChange}
            placeholder="Enter your email address"
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Mobile Number</label>
          <input
            type="text"
            name="mobile"
            className="form-control"
            required
            value={form.mobile}
            onChange={handleChange}
            placeholder="Enter your mobile number"
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Your Message</label>
          <textarea
            name="message"
            className="form-control"
            required
            rows="4"
            value={form.message}
            onChange={handleChange}
            placeholder="Write your message here..."
          ></textarea>
        </div>

        <button className="btn btn-primary w-100 py-2">
          Send Message
        </button>
      </form>

      
      <div className="mt-4 text-center">
        <h5>📍 Our Address</h5>
        <p className="m-0">Ecart Pvt Ltd, Newtown, Kolkata, West Bengal</p>
        <p className="m-0">📞 +91 9876543210</p>
        <p className="m-0">✉ info@Ecart.com</p>
      </div>
    </div>
  );
}
