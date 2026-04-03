import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './styles/ProductDetail.css';

function ProductDetail({ apiUrl }) {
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [ordered, setOrdered] = useState(false);
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  useEffect(() => {
    setLoading(true);
    fetch(`${apiUrl}/products/${id}`)
      .then(res => {
        if (!res.ok) throw new Error('Product not found');
        return res.json();
      })
      .then(data => {
        setProduct(data);
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });
  }, [id, apiUrl]);

  const handleOrder = () => {
    if (!user) {
      navigate('/login');
      return;
    }

    const orderData = {
      userId: user.id,
      productId: product.id,
      quantity: 1,
      totalPrice: product.price,
      status: 'pending',
      createdAt: new Date().toISOString()
    };

    fetch(`${apiUrl}/orders`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(orderData)
    })
      .then(res => {
        if (!res.ok) throw new Error('Failed to place order');
        return res.json();
      })
      .then(() => setOrdered(true))
      .catch(err => setError(err.message));
  };

  if (loading) return <div className="detail-loading">Loading...</div>;
  if (error) return (
    <div className="detail-error">
      <p>{error}</p>
      <Link to="/shop" className="back-link">Back to Shop</Link>
    </div>
  );

  return (
    <div className="detail-page">
      <button onClick={() => navigate('/shop')} className="detail-back">← Back to Shop</button>

      <div className="detail-layout">
        <div className="detail-image">
          <img
            src={product.image}
            alt={product.name}
            onError={(e) => { e.target.src = 'https://via.placeholder.com/600x800?text=No+Image'; }}
          />
        </div>

        <div className="detail-info">
          <span className="detail-brand">{product.brand}</span>
          <h1 className="detail-name">{product.name}</h1>
          <p className="detail-price">${product.price.toLocaleString()}</p>
          <p className="detail-tax">Import duties included</p>

          <div className="detail-meta">
            <p><span className="meta-label">Category:</span> {product.category}</p>
            <p><span className="meta-label">Gender:</span> {product.gender}</p>
          </div>

          <p className="detail-description">{product.description}</p>

          {ordered ? (
            <div className="detail-ordered">
              <p>Order placed successfully!</p>
              <Link to="/orders">View your orders</Link>
            </div>
          ) : (
            <button onClick={handleOrder} className="detail-buy-btn">
              Add to Bag
            </button>
          )}

          {user?.role === 'admin' && (
            <div className="detail-admin">
              <Link to={`/admin/products/${product.id}/edit`} className="detail-edit-link">Edit Product</Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default ProductDetail;
