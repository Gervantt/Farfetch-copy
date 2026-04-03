import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './styles/ProductForm.css';

function ProductForm({ apiUrl }) {
  const [formData, setFormData] = useState({
    name: '',
    brand: '',
    price: '',
    category: 'clothing',
    image: '',
    description: '',
    gender: 'unisex'
  });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.name.trim() || !formData.brand.trim()) {
      alert('Name and brand are required');
      return;
    }
    if (!formData.price || formData.price <= 0) {
      alert('Enter a valid price');
      return;
    }

    const productData = {
      name: formData.name.trim(),
      brand: formData.brand.trim(),
      price: Number(formData.price),
      category: formData.category,
      image: formData.image.trim() || 'https://via.placeholder.com/400x500?text=Product',
      description: formData.description.trim(),
      gender: formData.gender
    };

    setError('');

    fetch(`${apiUrl}/products`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(productData)
    })
      .then(res => {
        if (!res.ok) throw new Error('Failed to create product');
        return res.json();
      })
      .then(() => navigate('/shop'))
      .catch(err => setError(err.message));
  };

  return (
    <div className="form-page">
      <div className="form-card">
        <div className="form-header">
          <h2 className="form-title">Add New Product</h2>
          <button onClick={() => navigate('/shop')} className="form-back">← Back</button>
        </div>

        {error && <div className="form-error">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-group">
              <label>Product Name *</label>
              <input type="text" name="name" value={formData.name} onChange={handleChange} placeholder="e.g. GG Marmont Bag" required />
            </div>
            <div className="form-group">
              <label>Brand *</label>
              <input type="text" name="brand" value={formData.brand} onChange={handleChange} placeholder="e.g. Gucci" required />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Price ($) *</label>
              <input type="number" name="price" value={formData.price} onChange={handleChange} placeholder="0.00" step="0.01" min="0" required />
            </div>
            <div className="form-group">
              <label>Category</label>
              <select name="category" value={formData.category} onChange={handleChange}>
                <option value="clothing">Clothing</option>
                <option value="shoes">Shoes</option>
                <option value="bags">Bags</option>
                <option value="accessories">Accessories</option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <label>Gender</label>
            <select name="gender" value={formData.gender} onChange={handleChange}>
              <option value="men">Men</option>
              <option value="women">Women</option>
              <option value="unisex">Unisex</option>
            </select>
          </div>

          <div className="form-group">
            <label>Image URL</label>
            <input type="url" name="image" value={formData.image} onChange={handleChange} placeholder="https://example.com/image.jpg" />
          </div>

          <div className="form-group">
            <label>Description</label>
            <textarea name="description" value={formData.description} onChange={handleChange} placeholder="Product description..." rows="3" />
          </div>

          <div className="form-actions">
            <button type="submit" className="form-submit">Create Product</button>
            <button type="button" onClick={() => navigate('/shop')} className="form-cancel">Cancel</button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default ProductForm;
