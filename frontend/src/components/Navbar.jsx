import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './styles/Navbar.css';

function Navbar() {
  const { user, logout } = useAuth();

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <Link to="/" className="navbar-logo">FARFETCH</Link>

        <nav className="navbar-links">
          <Link to="/shop">Shop</Link>
          {user && <Link to="/orders">Orders</Link>}
          {user?.role === 'admin' && (
            <>
              <Link to="/admin/products/new">Add Product</Link>
              <Link to="/admin/users">Users</Link>
            </>
          )}
        </nav>

        <div className="navbar-auth">
          {user ? (
            <>
              <span className="navbar-user">{user.name}</span>
              <button onClick={logout} className="navbar-btn">Sign Out</button>
            </>
          ) : (
            <>
              <Link to="/login" className="navbar-btn">Sign In</Link>
              <Link to="/register" className="navbar-btn navbar-btn-primary">Register</Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}

export default Navbar;
