import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import './styles/ProductForm.css';

function ProductEdit({ apiUrl }) {
  const [formData, setFormData] = useState({
    name: '', brand: '', price: '', category: 'clothing',
    image: '', description: '', gender: 'unisex'
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    fetch(`${apiUrl}/products/${id}`)
      .then(res => {
        if (!res.ok) throw new Error('Product not found');
        return res.json();
      })
      .then(data => {
        setFormData({
          name: data.name || '',
          brand: data.brand || '',
          price: data.price || '',
          category: data.category || 'clothing',
          image: data.image || '',
          description: data.description || '',
          gender: data.gender || 'unisex'
        });
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });
  }, [id, apiUrl]);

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

    const updatedData = {
      name: formData.name.trim(),
      brand: formData.brand.trim(),
      price: Number(formData.price),
      category: formData.category,
      image: formData.image.trim() || 'https://via.placeholder.com/400x500?text=Product',
      description: formData.description.trim(),
      gender: formData.gender
    };

    setError('');

    fetch(`${apiUrl}/products/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updatedData)
    })
      .then(res => {
        if (!res.ok) throw new Error('Failed to update product');
        return res.json();
      })
      .then(() => navigate(`/products/${id}`))
      .catch(err => setError(err.message));
  };

  if (loading) return <div className="form-page"><p>Loading...</p></div>;

  return (
    <div className="form-page">
      <div className="form-card">
        <div className="form-header">
          <h2 className="form-title">Edit Product</h2>
          <button onClick={() => navigate(`/products/${id}`)} className="form-back">← Back</button>
        </div>

        {error && <div className="form-error">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-group">
              <label>Product Name *</label>
              <input type="text" name="name" value={formData.name} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label>Brand *</label>
              <input type="text" name="brand" value={formData.brand} onChange={handleChange} required />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Price ($) *</label>
              <input type="number" name="price" value={formData.price} onChange={handleChange} step="0.01" min="0" required />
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
            <input type="url" name="image" value={formData.image} onChange={handleChange} />
          </div>

          <div className="form-group">
            <label>Description</label>
            <textarea name="description" value={formData.description} onChange={handleChange} rows="3" />
          </div>

          <div className="form-actions">
            <button type="submit" className="form-submit">Update Product</button>
            <button type="button" onClick={() => navigate(`/products/${id}`)} className="form-cancel">Cancel</button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default ProductEdit;
