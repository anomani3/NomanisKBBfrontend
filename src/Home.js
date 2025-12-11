import React, { useEffect, useState } from "react";
import { getBanners, getRestaurantDetails } from "./homeservice";
import "./Home.css"; // for animations

export default function Home() {
  const [banners, setBanners] = useState([]);
  const [restaurant, setRestaurant] = useState(null);

  useEffect(() => {
    const loadData = async () => {
      try {
        const bannerData = await getBanners();
        const restaurantData = await getRestaurantDetails();

        setBanners(bannerData);
        setRestaurant(restaurantData);
      } catch (error) {
        console.error("Error loading home data:", error);
      }
    };

    loadData();
  }, []);

  return (
    <div
      style={{
        padding: "20px",
        fontFamily: "Arial, sans-serif",
        backgroundColor: "#fafafa",
        minHeight: "100vh",
      }}
    >
      {/* Animated Welcome Text */}
      <h1 className="rainbow-text" style={{ textAlign: "center", marginBottom: "30px" }}>
        🏠 Welcome to Nomanis Kabab
      </h1>

      {/* Banner Slider */}
      <div className="banner-slider">
        {banners.length > 0 ? (
          banners.map((banner) => (
            <img
              key={banner.id}
              src={banner.imageUrl}
              alt={banner.title}
              className="banner-img"
            />
          ))
        ) : (
          <p>Loading banners...</p>
        )}
      </div>

      {/* Restaurant Details */}
      {restaurant ? (
        <div className="restaurant-card">
          <h2>{restaurant.name}</h2>
          <p>{restaurant.description}</p>
          <p>📍 {restaurant.address}</p>
        </div>
      ) : (
        <p>Loading restaurant details...</p>
      )}

      {/* Order Button */}
      <div style={{ textAlign: "center", marginTop: "30px" }}>
        <button className="order-btn">Order Now</button>
      </div>
    </div>
  );
}
