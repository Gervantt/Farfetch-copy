import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './styles/HomePage.css';

function HomePage({ apiUrl }) {
  const [featured, setFeatured] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${apiUrl}/products?_limit=4`)
      .then(res => res.json())
      .then(data => {
        setFeatured(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [apiUrl]);

  return (
    <div className="home">
      {/* Hero */}
      <section className="hero">
        <div className="hero-overlay" />
        <div className="hero-content">
          <p className="hero-tag">New Season</p>
          <h1 className="hero-title">Luxury Fashion<br />At Your Fingertips</h1>
          <p className="hero-sub">Shop over 3,000 brands from 700 boutiques</p>
          <Link to="/shop" className="hero-cta">Shop Now</Link>
        </div>
      </section>

      {/* Featured */}
      <section className="featured-section">
        <h2 className="section-title">Trending Now</h2>
        <div className="featured-grid">
          {loading ? (
            <p className="loading-text">Loading...</p>
          ) : (
            featured.map(product => (
              <Link to={`/products/${product.id}`} key={product.id} className="featured-card">
                <div className="featured-img-wrap">
                  <img
                    src={product.image}
                    alt={product.name}
                    onError={(e) => { e.target.src = 'https://via.placeholder.com/400x500?text=No+Image'; }}
                  />
                </div>
                <div className="featured-info">
                  <span className="featured-brand">{product.brand}</span>
                  <span className="featured-name">{product.name}</span>
                  <span className="featured-price">${product.price.toLocaleString()}</span>
                </div>
              </Link>
            ))
          )}
        </div>
        <div className="section-cta-wrap">
          <Link to="/shop" className="section-cta">View All Products</Link>
        </div>
      </section>

      {/* Banner */}
      <section className="promo-banner">
        <h3>Free Shipping & Returns</h3>
        <p>On all orders over $200. Terms apply.</p>
      </section>
    </div>
  );
}

export default HomePage;
