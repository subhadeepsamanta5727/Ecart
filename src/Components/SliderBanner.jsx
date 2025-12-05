import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";


export default function SliderBanner() {
  const [slides, setSlides] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    axios.get("https://dummyjson.com/products?limit=5")
      .then(res => setSlides(res.data.products))
      .catch(err => console.error(err));
  }, []);

  return (
    <div id="bannerSlider" className="carousel slide mb-4">
      <div className="carousel-inner">

        {slides.length === 0 && <h3 className="text-center">Loading...</h3>}

        {slides.map((item, index) => (
          <div
            key={item.id}
            className={`carousel-item ${index === 0 ? "active" : ""}`}
            onClick={() => navigate(`/product/${item.id}`)}
            style={{ cursor: "pointer" }}
          >
            <img
              src={item.thumbnail}
              className="d-block w-100 banner-card"
              height="350"
              style={{ objectFit: "cover" }}
              alt={item.title}
            />
          </div>
        ))}

      </div>

      <button className="carousel-control-prev" type="button" data-bs-target="#bannerSlider" data-bs-slide="prev">
        <span className="carousel-control-prev-icon"></span>
      </button>

      <button className="carousel-control-next" type="button" data-bs-target="#bannerSlider" data-bs-slide="next">
        <span className="carousel-control-next-icon"></span>
      </button>
    </div>
  );
}
