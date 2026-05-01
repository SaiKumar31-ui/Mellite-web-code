import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const C = {
  page: { background: 'linear-gradient(135deg, #2d1a0e, #5a3e28)', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: "'Segoe UI', sans-serif" },
  card: { background: '#fdf6ec', borderRadius: '20px', padding: '48px 40px', width: '100%', maxWidth: '400px', boxShadow: '0 20px 60px rgba(0,0,0,0.4)' },
  logo: { textAlign: 'center', fontSize: '32px', marginBottom: '4px' },
  brand: { textAlign: 'center', color: '#2d1a0e', fontWeight: '800', fontSize: '20px', marginBottom: '4px' },
  tagline: { textAlign: 'center', color: '#a0856a', fontSize: '12px', letterSpacing: '1px', marginBottom: '32px' },
  label: { display: 'block', color: '#5a3e28', fontWeight: '600', fontSize: '13px', marginBottom: '6px' },
  input: { width: '100%', padding: '11px 14px', borderRadius: '8px', border: '1px solid #e0cdb8', fontSize: '15px', marginBottom: '18px', background: '#fff', boxSizing: 'border-box', outline: 'none' },
  btn: { width: '100%', background: '#5a3e28', color: '#e8c97a', border: 'none', padding: '13px', borderRadius: '10px', fontSize: '16px', fontWeight: '700', cursor: 'pointer', marginTop: '4px' },
  divider: { textAlign: 'center', color: '#a0856a', fontSize: '13px', margin: '20px 0' },
  adminLink: { display: 'block', textAlign: 'center', color: '#7a5c3a', fontSize: '13px', marginTop: '16px', cursor: 'pointer', textDecoration: 'underline' },
};

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '' });
  const navigate = useNavigate();

  const handle = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    if (form.email === 'admin@chirudhanyala.in') navigate('/admin');
    else navigate('/');
  };

  return (
    <div style={C.page}>
      <div style={C.card}>
        <div style={C.logo}>🌾</div>
        <div style={C.brand}>Chirudhanyala Kitchen</div>
        <div style={C.tagline}>ANCIENT MILLETS · MODERN KITCHEN</div>
        <form onSubmit={submit}>
          <label style={C.label}>Email</label>
          <input style={C.input} name="email" type="email" placeholder="you@example.com" value={form.email} onChange={handle} required />
          <label style={C.label}>Password</label>
          <input style={C.input} name="password" type="password" placeholder="••••••••" value={form.password} onChange={handle} required />
          <button style={C.btn} type="submit">Login →</button>
        </form>
        <div style={C.divider}>— or —</div>
        <div style={{ textAlign: 'center', fontSize: '13px', color: '#a0856a' }}>
          Admin? Use <strong>admin@chirudhanyala.in</strong>
        </div>
        <span style={C.adminLink} onClick={() => navigate('/')}>← Back to Home</span>
      </div>
    </div>
  );
}
