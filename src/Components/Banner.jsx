import banner1 from "../Assets/banner1.jpg";
import banner2 from "../Assets/banner2.jpg";
import banner3 from "../Assets/banner3.jpg";

export default function BannerSlider() {
  return (
    <div
      id="carouselExampleInterval"
      className="carousel slide"
      data-bs-ride="carousel"
    >
      <div className="carousel-inner">

        <div className="carousel-item active" data-bs-interval="3000">
          <img src={banner1} className="d-block w-100" alt="banner1" />
        </div>

        <div className="carousel-item" data-bs-interval="3000">
          <img src={banner2} className="d-block w-100" alt="banner2" />
        </div>

        <div className="carousel-item" data-bs-interval="3000">
          <img src={banner3} className="d-block w-100" alt="banner3" />
        </div>

      </div>

      <button
        className="carousel-control-prev"
        type="button"
        data-bs-target="#carouselExampleInterval"
        data-bs-slide="prev"
      >
        <span className="carousel-control-prev-icon" aria-hidden="true"></span>
        <span className="visually-hidden">Previous</span>
      </button>

      <button
        className="carousel-control-next"
        type="button"
        data-bs-target="#carouselExampleInterval"
        data-bs-slide="next"
      >
        <span className="carousel-control-next-icon" aria-hidden="true"></span>
        <span className="visually-hidden">Next</span>
      </button>
    </div>
  );
}
