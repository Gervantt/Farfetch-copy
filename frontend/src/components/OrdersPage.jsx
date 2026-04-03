import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './styles/OrdersPage.css';

function OrdersPage({ apiUrl }) {
  const [orders, setOrders] = useState([]);
  const [products, setProducts] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const { user } = useAuth();

  useEffect(() => {
    if (!user) return;

    setLoading(true);
    setError('');

    // Fetch orders for this user
    fetch(`${apiUrl}/orders?userId=${user.id}`)
      .then(res => {
        if (!res.ok) throw new Error('Failed to fetch orders');
        return res.json();
      })
      .then(ordersData => {
        setOrders(ordersData);
        // Fetch product details for each order
        const productIds = [...new Set(ordersData.map(o => o.productId))];
        return Promise.all(
          productIds.map(pid =>
            fetch(`${apiUrl}/products/${pid}`).then(r => r.json()).catch(() => null)
          )
        );
      })
      .then(productsData => {
        const map = {};
        productsData.forEach(p => { if (p) map[p.id] = p; });
        setProducts(map);
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });
  }, [user, apiUrl]);

  const deleteOrder = (id) => {
    if (!window.confirm('Cancel this order?')) return;

    fetch(`${apiUrl}/orders/${id}`, { method: 'DELETE' })
      .then(res => {
        if (!res.ok) throw new Error('Failed to cancel order');
        return res.json();
      })
      .then(() => {
        setOrders(orders.filter(o => o.id !== id));
      })
      .catch(err => setError(err.message));
  };

  const statusClass = (status) => {
    if (status === 'delivered') return 'status-delivered';
    if (status === 'shipped') return 'status-shipped';
    return 'status-pending';
  };

  if (loading) return <div className="orders-loading">Loading orders...</div>;

  return (
    <div className="orders-page">
      <h1 className="orders-title">My Orders</h1>

      {error && <div className="orders-error">{error}</div>}

      {orders.length === 0 ? (
        <div className="orders-empty">
          <p>You haven't placed any orders yet.</p>
          <Link to="/shop" className="orders-shop-link">Start Shopping</Link>
        </div>
      ) : (
        <div className="orders-list">
          {orders.map(order => {
            const product = products[order.productId];
            return (
              <div key={order.id} className="order-card">
                {product && (
                  <Link to={`/products/${product.id}`} className="order-img-link">
                    <img
                      src={product.image}
                      alt={product.name}
                      onError={(e) => { e.target.src = 'https://via.placeholder.com/120x160?text=No+Image'; }}
                    />
                  </Link>
                )}
                <div className="order-details">
                  <div className="order-top">
                    <span className="order-id">Order #{order.id}</span>
                    <span className={`order-status ${statusClass(order.status)}`}>{order.status}</span>
                  </div>
                  {product ? (
                    <>
                      <p className="order-product-brand">{product.brand}</p>
                      <p className="order-product-name">{product.name}</p>
                    </>
                  ) : (
                    <p className="order-product-name">Product unavailable</p>
                  )}
                  <p className="order-price">${order.totalPrice.toLocaleString()}</p>
                  <p className="order-date">
                    Ordered: {new Date(order.createdAt).toLocaleDateString()}
                  </p>
                  {order.status === 'pending' && (
                    <button onClick={() => deleteOrder(order.id)} className="order-cancel-btn">
                      Cancel Order
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default OrdersPage;
