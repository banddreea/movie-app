import "./Banner.css";
import banner from "../images/banner.png";

export default function Banner() {
  return (
    <div className="banner">
      <img src={banner} alt="Movie Banner" />
    </div>
  );
}
