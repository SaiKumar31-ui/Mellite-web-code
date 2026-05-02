import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const ADMIN_EMAIL = 'admin@chirudhanyala.in';
const ADMIN_PASS  = 'millet@2026';

const C = {
  page: { background: 'linear-gradient(135deg, #2d1a0e, #5a3e28)', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: "'Segoe UI', sans-serif" },
  card: { background: '#fdf6ec', borderRadius: '20px', padding: '48px 40px', width: '100%', maxWidth: '400px', boxShadow: '0 20px 60px rgba(0,0,0,0.4)' },
  logo: { textAlign: 'center', fontSize: '32px', marginBottom: '4px' },
  brand: { textAlign: 'center', color: '#2d1a0e', fontWeight: '800', fontSize: '20px', marginBottom: '4px' },
  tagline: { textAlign: 'center', color: '#a0856a', fontSize: '12px', letterSpacing: '1px', marginBottom: '32px' },
  label: { display: 'block', color: '#5a3e28', fontWeight: '600', fontSize: '13px', marginBottom: '6px' },
  input: { width: '100%', padding: '11px 14px', borderRadius: '8px', border: '1px solid #e0cdb8', fontSize: '15px', marginBottom: '18px', background: '#fff', boxSizing: 'border-box', outline: 'none' },
  btn: { width: '100%', background: '#5a3e28', color: '#e8c97a', border: 'none', padding: '13px', borderRadius: '10px', fontSize: '16px', fontWeight: '700', cursor: 'pointer', marginTop: '4px' },
  err: { background: '#fff3f3', border: '1px solid #e74c3c', color: '#c0392b', borderRadius: '8px', padding: '10px 14px', fontSize: '13px', fontWeight: '600', marginBottom: '16px' },
  adminLink: { display: 'block', textAlign: 'center', color: '#7a5c3a', fontSize: '13px', marginTop: '16px', cursor: 'pointer', textDecoration: 'underline' },
};

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handle = (e) => { setForm({ ...form, [e.target.name]: e.target.value }); setError(''); };

  const submit = (e) => {
    e.preventDefault();
    if (form.email === ADMIN_EMAIL && form.password === ADMIN_PASS) {
      localStorage.setItem('adminAuth', 'true');
      navigate('/admin');
    } else {
      setError('Invalid email or password.');
    }
  };

  return (
    <div style={C.page}>
      <div style={C.card}>
        <div style={C.logo}>🌾</div>
        <div style={C.brand}>Chirudhanyala Kitchen</div>
        <div style={C.tagline}>ADMIN LOGIN</div>
        {error && <div style={C.err}>⚠️ {error}</div>}
        <form onSubmit={submit}>
          <label style={C.label}>Email</label>
          <input style={C.input} name="email" type="email" placeholder="admin email" value={form.email} onChange={handle} required />
          <label style={C.label}>Password</label>
          <input style={C.input} name="password" type="password" placeholder="••••••••" value={form.password} onChange={handle} required />
          <button style={C.btn} type="submit">Login →</button>
        </form>
        <span style={C.adminLink} onClick={() => navigate('/')}>← Back to Home</span>
      </div>
    </div>
  );
}
