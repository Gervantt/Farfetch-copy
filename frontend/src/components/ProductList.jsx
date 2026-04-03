import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './styles/ProductList.css';

function ProductList({ apiUrl }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [category, setCategory] = useState('all');
  const { user } = useAuth();

  const fetchProducts = () => {
    setLoading(true);
    setError('');

    const url = category === 'all'
      ? `${apiUrl}/products`
      : `${apiUrl}/products?category=${category}`;

    fetch(url)
      .then(res => {
        if (!res.ok) throw new Error('Failed to fetch products');
        return res.json();
      })
      .then(data => {
        setProducts(data);
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });
  };

  const deleteProduct = (id) => {
    if (!window.confirm('Delete this product?')) return;

    fetch(`${apiUrl}/products/${id}`, { method: 'DELETE' })
      .then(res => {
        if (!res.ok) throw new Error('Failed to delete');
        return res.json();
      })
      .then(() => {
        setProducts(products.filter(p => p.id !== id));
      })
      .catch(err => setError(err.message));
  };

  useEffect(() => {
    fetchProducts();
  }, [category]);

  const categories = ['all', 'clothing', 'shoes', 'bags', 'accessories'];

  return (
    <div className="shop-page">
      <div className="shop-header">
        <h1 className="shop-title">Shop All</h1>
        <p className="shop-count">{products.length} items</p>
      </div>

      <div className="shop-filters">
        {categories.map(cat => (
          <button
            key={cat}
            className={`filter-btn ${category === cat ? 'active' : ''}`}
            onClick={() => setCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {error && <div className="shop-error">{error}</div>}

      {loading ? (
        <div className="shop-loading">Loading products...</div>
      ) : products.length === 0 ? (
        <div className="shop-empty">No products found.</div>
      ) : (
        <div className="product-grid">
          {products.map(product => (
            <div key={product.id} className="product-card">
              <Link to={`/products/${product.id}`} className="product-card-link">
                <div className="product-card-img">
                  <img
                    src={product.image}
                    alt={product.name}
                    onError={(e) => { e.target.src = 'https://via.placeholder.com/400x500?text=No+Image'; }}
                  />
                </div>
                <div className="product-card-info">
                  <span className="product-card-brand">{product.brand}</span>
                  <span className="product-card-name">{product.name}</span>
                  <span className="product-card-price">${product.price.toLocaleString()}</span>
                </div>
              </Link>
              {user?.role === 'admin' && (
                <div className="product-card-admin">
                  <Link to={`/admin/products/${product.id}/edit`} className="admin-btn edit">Edit</Link>
                  <button onClick={() => deleteProduct(product.id)} className="admin-btn delete">Delete</button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default ProductList;
