import { signIn } from 'next-auth/react';
import { useState } from 'react';

export default function AuthModal({ onClose }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = async () => {
    await signIn('credentials', { email, password, redirect: false });
    onClose();
  };

  return (
    <div className="modal">
      <h2>Login to InkRealm</h2>
      <input type="email" placeholder="Email" onChange={e => setEmail(e.target.value)} />
      <input type="password" placeholder="Password" onChange={e => setPassword(e.target.value)} />
      <button onClick={handleLogin}>Login</button>
      <button onClick={onClose}>Cancel</button>
    </div>
  );
}
