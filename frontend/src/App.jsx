import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './components/HomePage';
import ProductList from './components/ProductList';
import ProductDetail from './components/ProductDetail';
import ProductForm from './components/ProductForm';
import ProductEdit from './components/ProductEdit';
import LoginPage from './components/LoginPage';
import RegisterPage from './components/RegisterPage';
import OrdersPage from './components/OrdersPage';
import AdminUsers from './components/AdminUsers';
import './App.css';

const API_URL = 'http://localhost:3001';

function ProtectedRoute({ children }) {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" />;
  return children;
}

function AdminRoute({ children }) {
  const { user } = useAuth();
  if (!user || user.role !== 'admin') return <Navigate to="/" />;
  return children;
}

function AppRoutes() {
  return (
    <>
      <Navbar />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<HomePage apiUrl={API_URL} />} />
          <Route path="/shop" element={<ProductList apiUrl={API_URL} />} />
          <Route path="/products/:id" element={<ProductDetail apiUrl={API_URL} />} />
          <Route path="/login" element={<LoginPage apiUrl={API_URL} />} />
          <Route path="/register" element={<RegisterPage apiUrl={API_URL} />} />
          <Route path="/orders" element={
            <ProtectedRoute><OrdersPage apiUrl={API_URL} /></ProtectedRoute>
          } />
          <Route path="/admin/products/new" element={
            <AdminRoute><ProductForm apiUrl={API_URL} /></AdminRoute>
          } />
          <Route path="/admin/products/:id/edit" element={
            <AdminRoute><ProductEdit apiUrl={API_URL} /></AdminRoute>
          } />
          <Route path="/admin/users" element={
            <AdminRoute><AdminUsers apiUrl={API_URL} /></AdminRoute>
          } />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}

function NotFound() {
  return (
    <div className="not-found">
      <h2>404</h2>
      <p>Page not found</p>
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
