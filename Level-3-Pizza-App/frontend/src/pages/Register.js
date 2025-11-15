import React, { useState } from 'react';
import api from '../services/api';
import { useNavigate } from 'react-router-dom';

export default function Register({ onLogin }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [phone, setPhone] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await api.register({ name, email, password, phone });
      if (res.data && res.data.token) {
        if (res.data.user) localStorage.setItem('user', JSON.stringify(res.data.user));
        onLogin(res.data.token);
        navigate('/menu');
      } else {
        alert('Registration failed');
      }
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || 'Registration error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{padding:24}}>
      <h2>Register</h2>
      <form onSubmit={submit} style={{maxWidth:420}}>
        <div style={{marginBottom:8}}>
          <label>Name</label>
          <input value={name} onChange={e=>setName(e.target.value)} style={{width:'100%'}} />
        </div>
        <div style={{marginBottom:8}}>
          <label>Email</label>
          <input value={email} onChange={e=>setEmail(e.target.value)} style={{width:'100%'}} />
        </div>
        <div style={{marginBottom:8}}>
          <label>Phone</label>
          <input value={phone} onChange={e=>setPhone(e.target.value)} style={{width:'100%'}} />
        </div>
        <div style={{marginBottom:8}}>
          <label>Password</label>
          <input type="password" value={password} onChange={e=>setPassword(e.target.value)} style={{width:'100%'}} />
        </div>
        <button disabled={loading}>{loading? 'Registering...' : 'Register'}</button>
      </form>
    </div>
  );
}
