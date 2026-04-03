import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './styles/AdminUsers.css';

function AdminUsers({ apiUrl }) {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    fetch(`${apiUrl}/users`)
      .then(res => {
        if (!res.ok) throw new Error('Failed to fetch users');
        return res.json();
      })
      .then(data => {
        setUsers(data);
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });
  }, [apiUrl]);

  const deleteUser = (id) => {
    if (!window.confirm('Delete this user?')) return;

    fetch(`${apiUrl}/users/${id}`, { method: 'DELETE' })
      .then(res => {
        if (!res.ok) throw new Error('Failed to delete user');
        return res.json();
      })
      .then(() => {
        setUsers(users.filter(u => u.id !== id));
      })
      .catch(err => setError(err.message));
  };

  if (loading) return <div className="admin-loading">Loading users...</div>;

  return (
    <div className="admin-page">
      <div className="admin-header">
        <h1 className="admin-title">User Management</h1>
        <button onClick={() => navigate('/')} className="admin-back">← Back</button>
      </div>

      {error && <div className="admin-error">{error}</div>}

      <div className="users-table-wrap">
        <table className="users-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map(user => (
              <tr key={user.id}>
                <td>{user.id}</td>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td><span className={`role-badge role-${user.role}`}>{user.role}</span></td>
                <td>
                  {user.role !== 'admin' ? (
                    <button onClick={() => deleteUser(user.id)} className="table-delete-btn">Delete</button>
                  ) : (
                    <span className="table-protected">Protected</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="admin-count">{users.length} users total</p>
    </div>
  );
}

export default AdminUsers;
