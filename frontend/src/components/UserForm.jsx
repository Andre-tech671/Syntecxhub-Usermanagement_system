import { useEffect, useState } from 'react';
import { createUser, updateUser } from '../api';

export default function UserForm({ selectedUser, onSaved, onClear }) {
  const [form, setForm] = useState({ name: '', email: '', age: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (selectedUser) {
      setForm({ name: selectedUser.name, email: selectedUser.email, age: selectedUser.age });
    } else {
      setForm({ name: '', email: '', age: '' });
    }
  }, [selectedUser]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: name === 'age' ? Number(value) : value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      if (selectedUser) {
        const { data } = await updateUser(selectedUser.id, form);
        onSaved(data);
      } else {
        const { data } = await createUser(form);
        onSaved(data);
      }
    } catch (err) {
      setError(err.response?.data?.error || 'Unexpected error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card">
      <h3>{selectedUser ? 'Edit user' : 'Create user'}</h3>
      <form onSubmit={handleSubmit}>
        <label>Name</label>
        <input name="name" value={form.name} onChange={handleChange} placeholder="e.g., Andre" required />
        <label>Email</label>
        <input name="email" value={form.email} onChange={handleChange} placeholder="e.g., andre@example.com" required />
        <label>Age</label>
        <input name="age" type="number" value={form.age} onChange={handleChange} placeholder="e.g., 28" required />
        <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.5rem' }}>
          <button type="submit" disabled={loading}>{selectedUser ? 'Update' : 'Create'}</button>
          <button type="button" className="secondary" onClick={onClear} disabled={loading}>Clear</button>
        </div>
        {error && <div className="error">{error}</div>}
      </form>
    </div>
  );
}