import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FaStar } from "react-icons/fa";
import "./Store.css";

const Store = () => {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => setProducts(data));
  }, []);

  return (
    <div className="store">
      <h2 className="store-title">Explore Products</h2>
      <p className="store-sub">Search and explore products from live api.</p>

      <input
        type="text"
        className="store-search"
        placeholder="Search products..."
        onChange={(e) => setSearch(e.target.value)}
      />

      <select
        className="category-filter"
        onChange={(e) => setCategory(e.target.value)}
      >
        <option value="all">All Categories</option>
        <option value="electronics">Electronics</option>
        <option value="jewelery">Jewelery</option>
        <option value="men's clothing">Men</option>
        <option value="women's clothing">Women</option>
      </select>

      <div className="product-grid">
        {products
          .filter((p) => {
            const matchSearch = p.title
              .toLowerCase()
              .includes(search.toLowerCase());

            const matchCategory = category === "all" || p.category === category;

            return matchSearch && matchCategory;
          })
          .map((item) => (
            <div className="product-card" key={item.id}>
              <div className="product-top">
                <span className="category">{item.category}</span>
              </div>

              <div class="product-image">
                <img src={item.image} />
              </div>

              <h4>{item.title.slice(0, 25)}...</h4>
              <h5>{item.description.slice(0, 110)}...</h5>

              <div className="rating">
                <FaStar />
                <span>{item.rating.rate}</span>
              </div>

              <div className="product-bottom">
                <span className="price">${item.price}</span>
                <div className="product-btn">
                  <Link to={`/product/${item.id}`} className="view-btn">
                    View
                  </Link>
                  {/* <button>Buy Now</button> */}
                </div>
              </div>
            </div>
          ))}
      </div>
    </div>
  );
};

export default Store;
