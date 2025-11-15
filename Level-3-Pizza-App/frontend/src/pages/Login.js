import React, { useState } from 'react';
import api from '../services/api';
import { useNavigate } from 'react-router-dom';

export default function Login({ onLogin }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await api.login({ email, password });
      if (res.data && res.data.token) {
        // store user for UI checks
        if (res.data.user) localStorage.setItem('user', JSON.stringify(res.data.user));
        onLogin(res.data.token);
        navigate('/menu');
      } else {
        alert('Login failed');
      }
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || 'Login error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{padding:24}}>
      <h2>Login</h2>
      <form onSubmit={submit} style={{maxWidth:420}}>
        <div style={{marginBottom:8}}>
          <label>Email</label>
          <input value={email} onChange={e=>setEmail(e.target.value)} style={{width:'100%'}} />
        </div>
        <div style={{marginBottom:8}}>
          <label>Password</label>
          <input type="password" value={password} onChange={e=>setPassword(e.target.value)} style={{width:'100%'}} />
        </div>
        <button disabled={loading}>{loading? 'Logging in...' : 'Login'}</button>
      </form>
    </div>
  );
}
