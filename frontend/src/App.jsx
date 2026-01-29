import { useState } from 'react';
import UserForm from './components/UserForm';
import UserList from './components/UserList';

export default function App() {
  const [selectedUser, setSelectedUser] = useState(null);
  const [refreshToken, setRefreshToken] = useState(0);

  const handleSaved = () => {
    setSelectedUser(null);
    setRefreshToken(prev => prev + 1);
  };

  const handleClear = () => setSelectedUser(null);

  return (
    <div className="container">
      <h2>User management app</h2>
      <div className="grid">
        <UserForm selectedUser={selectedUser} onSaved={handleSaved} onClear={handleClear} />
        <UserList onSelect={setSelectedUser} refreshToken={refreshToken} />
      </div>
    </div>
  );
}