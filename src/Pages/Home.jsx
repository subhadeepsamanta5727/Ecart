import { useEffect, useState, useRef, useContext } from "react";
import axios from "axios";
import ProductCard from "../Components/ProductCard";
import { ThemeContext } from "../Context/ThemeContext";
import "./Home.css"; // We'll add arrow CSS here
import BannerSlider from "../Components/Banner";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true); // spinner state
  const sliderRefs = useRef({});
  const { theme } = useContext(ThemeContext);
  

    useEffect(() => {
    axios
      .get("https://dummyjson.com/products")
      .then((res) => {
        setProducts(res.data.products);
        setLoading(false); // hide spinner after loading
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  const categories = [...new Set(products.map(p => p.category))];

  const scrollLeft = (cat) => {
    sliderRefs.current[cat].scrollBy({ left: -300, behavior: "smooth" });
  };

  const scrollRight = (cat) => {
    sliderRefs.current[cat].scrollBy({ left: 300, behavior: "smooth" });
  };
if (loading) {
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

  // Filter products based on search input
 
  
  return (
    <div className={`container mt-4 ${theme === "dark" ? "text-white" : ""}`}>

      <div className="card mb-3 p-0 banner-card">
        <BannerSlider/>
      </div>
      

      {categories.map(cat => (
        <div key={cat} className="mb-5 position-relative category-section">

          <h4 className=" text-capitalize fw-bold mb-3 border-start border-3 ps-2">
            {cat}
          </h4>

          {/* Left Arrow */}
          <button
            className="slider-arrow left"
            onClick={() => scrollLeft(cat)}
          >❮</button>

          {/* Product Slider */}
          <div
            className="d-flex overflow-auto product-slider"
            ref={(el) => sliderRefs.current[cat] = el}
          >
            {products
              .filter(p => p.category === cat)
              .map(product => (
                <div style={{ minWidth: "200px", flex: "0 0 auto" }} key={product.id}>
                  <ProductCard product={product} />
                </div>
              ))}
          </div>

          {/* Right Arrow */}
          <button
            className="slider-arrow right"
            onClick={() => scrollRight(cat)}
          >❯</button>

        </div>
      ))}
    </div>
  );
}
