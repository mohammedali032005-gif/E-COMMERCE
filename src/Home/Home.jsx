import React from "react";
import "./Home.css";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className="container">
      <div className="home-container">

        <h1>Hello</h1>

        <h2>Welcome to Our E-Commerce Store</h2>

        <p>
          Discover a simple and user-friendly e-commerce platform designed to
          make online shopping convenient. Browse through a wide range of
          products, view detailed product information, and add your favorite
          products to the shopping cart. The application uses dynamic product
          data fetched through an API and provides smooth navigation between
          different sections.
        </p>

        <p>
          Manage your cart easily by adding products, preventing duplicate
          items, removing products when needed, and calculating the total
          price automatically. With a clean interface and simple navigation,
          this application provides a smooth shopping experience from browsing
          products to managing your cart.
        </p>

        <div className="btn">
          <Link to="/products">Start Shopping</Link>
        </div>

      </div>
    </div>
  );
};

export default Home;