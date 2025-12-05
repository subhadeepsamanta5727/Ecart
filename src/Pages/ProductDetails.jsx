import { useParams } from "react-router-dom";
import { useEffect, useState, useContext } from "react";
import axios from "axios";
import { CartContext } from "../Context/CartContext";
import { ThemeContext } from "../Context/ThemeContext";

export default function ProductDetails() {
  const { id } = useParams();
  const { addToCart, cart, increaseQty, decreaseQty } = useContext(CartContext);
  const { theme } = useContext(ThemeContext);

  const [product, setProduct] = useState(null);
  const [mainImage, setMainImage] = useState("");

  useEffect(() => {
    window.scrollTo(0, 0);   // 🔥 Scroll to top when product changes

    axios.get(`https://dummyjson.com/products/${id}`)
      .then(res => {
        setProduct(res.data);
        setMainImage(res.data.thumbnail);
      })
      .catch(err => console.error(err));
  }, [id]);

  if (!product) {
    return (
      <div
        className="d-flex justify-content-center align-items-center"
        style={{ height: "70vh" }}
      >
        <div className="spinner-grow text-warning" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  const itemInCart = cart.find(p => p.id === product.id);

  return (
    <div className={`container mt-4 ${theme === "dark" ? "text-light" : "text-dark"}`}>
      <div className="row g-4">

        {/* LEFT IMAGE */}
        <div className="col-md-5 text-center">
          <img
            src={mainImage}
            className="img-fluid rounded shadow"
            style={{ maxHeight: "350px", objectFit: "contain" }}
            alt={product.title}
          />

          <div className="d-flex gap-2 mt-3 flex-wrap justify-content-center">
            {product.images?.map((img, i) => (
              <img
                key={i}
                src={img}
                width="70"
                height="70"
                alt="thumb"
                onClick={() => setMainImage(img)}
                className={`border rounded shadow-sm p-1 ${mainImage === img ? "border-warning border-3" : ""}`}
                style={{ cursor: "pointer", objectFit: "cover" }}
              />
            ))}
          </div>
        </div>

        {/* RIGHT DETAILS */}
        <div className="col-md-7">
          <h3 className="fw-bold">{product.title}</h3>
          <p className="text-muted">{product.brand}</p>

          <div className="mb-2 fs-5 text-warning">⭐ {product.rating} / 5</div>

          <h4 className="fw-bold">
            $ {product.price}
            <span className="text-success fs-6"> ({product.discountPercentage}% OFF)</span>
          </h4>

          <p className="mt-3">{product.description}</p>

          <p>
            <strong>Stock:</strong>{" "}
            {product.stock > 0 ? (
              <span className="text-success">Available</span>
            ) : (
              <span className="text-danger">Out of Stock</span>
            )}
          </p>

          {/* Add / Increase / Decrease */}
          {itemInCart ? (
            <div className="d-flex align-items-center gap-3 mt-3">
              <button className="btn btn-danger" onClick={() => decreaseQty(product.id)}>-</button>
              <span className="fw-bold fs-4">{itemInCart.qty}</span>
              <button className="btn btn-success" onClick={() => increaseQty(product.id)}>+</button>
            </div>
          ) : (
            <button
              className="btn btn-warning mt-3 px-4 py-2 fw-bold"
              onClick={() => addToCart(product)}
            >
              Add to Cart
            </button>
          )}

          {/* Highlights */}
          <div className="mt-4 p-3 border rounded">
            <h5 className="fw-bold mb-2">Product Highlights:</h5>
            <ul>
              <li><b>Size:</b> {product.dimensions?.width} x {product.dimensions?.height} x {product.dimensions?.depth}</li>
              <li><b>Weight:</b> {product.weight}</li>
              <li><b>Warranty:</b> {product.warrantyInformation}</li>
              <li><b>Shipping:</b> {product.shippingInformation}</li>
              <li><b>Tags:</b> {product.tags?.join(", ")}</li>
            </ul>
          </div>

        </div>
      </div>

      {/* Reviews Section */}
      <div className="mt-5 col-md-3 col-sm-6 mb-4">
        <h4 className="fw-bold d-flex justify-content-center">Customer Reviews</h4>

        { (
          product.reviews.map((review, index) => (
            <div key={index} className="card  container text-center border p-3 rounded mt-3">
              <strong>⭐ {review.rating} / 5</strong>
              <p>{review.comment}</p>
              <small className="text-muted">By: {review.reviewerName}</small>
            </div>
          ))

         
        )}
      </div>

    </div>
  );
}
