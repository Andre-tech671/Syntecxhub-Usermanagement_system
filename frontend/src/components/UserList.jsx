import { useEffect, useState } from 'react';
import { getUsers, deleteUser } from '../api';

export default function UserList({ onSelect, refreshToken }) {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const load = async () => {
    setLoading(true);
    setError('');
    try {
      const { data } = await getUsers();
      setUsers(data);
    } catch (err) {
      setError('Failed to load users');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [refreshToken]);

  const handleDelete = async (id) => {
    try {
      await deleteUser(id);
      setUsers(prev => prev.filter(u => u.id !== id));
    } catch {
      setError('Failed to delete user');
    }
  };

  return (
    <div className="card">
      <h3>Users</h3>
      {loading && <p>Loading...</p>}
      {error && <div className="error">{error}</div>}
      <table className="table">
        <thead>
          <tr>
            <th>ID</th><th>Name</th><th>Email</th><th>Age</th><th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map(u => (
            <tr key={u.id}>
              <td>{u.id}</td>
              <td>{u.name}</td>
              <td>{u.email}</td>
              <td>{u.age}</td>
              <td>
                <div className="actions">
                  <button onClick={() => onSelect(u)}>Edit</button>
                  <button className="danger" onClick={() => handleDelete(u.id)}>Delete</button>
                </div>
              </td>
            </tr>
          ))}
          {users.length === 0 && !loading && (
            <tr><td colSpan="5">No users yet</td></tr>
          )}
        </tbody>
      </table>
    </div>
  );
}