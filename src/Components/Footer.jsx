import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-black text-white mt-5 pt-4 pb-3">
      <div className="container">
        <div className="row">

          {/* Brand + About */}
          <div className="col-md-4 mb-4">
            <h3 className="text-warning fw-bold">Ecart</h3>
            <p className="text-light">
              Your trusted online store for the best quality products at the
              most affordable prices. Shop smart, shop Ecart!
            </p>
          </div>

          {/* Quick Links */}
          <div className="col-md-4 mb-4">
            <h5 className="text-warning">Quick Links</h5>
            <ul className="list-unstyled">
              <li className="my-2">
                <Link to="/" className="text-light text-decoration-none">
                  Home
                </Link>
              </li>
              <li className="my-2">
                <Link to="/cart" className="text-light text-decoration-none">
                  Cart
                </Link>
              </li>
              <li className="my-2">
                <Link to="/contact" className="text-light text-decoration-none">
                  Contact Us
                </Link>
              </li>
              <li className="my-2">
                <Link to="/account" className="text-light text-decoration-none">
                  My Account
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="col-md-4 mb-4">
            <h5 className="text-warning">Contact</h5>
            <p className="mb-1">📞 Phone: +91 9876543210</p>
            <p className="mb-1">📧 Email: support@ecart.com</p>
            <p className="mb-1">📍 Location: Kolkata, West Bengal</p>
          </div>
        </div>

        <hr className="border-light" />

        {/* Bottom Bar */}
        <div className="text-center">
          <p className="mb-0">
            © {new Date().getFullYear()} <span className="text-warning">Ecart</span>.  
            All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
