import { useState } from 'react';

const C = {
  page: { background: '#fdf6ec', minHeight: '100vh', padding: '60px 20px', fontFamily: "'Segoe UI', sans-serif" },
  wrap: { maxWidth: '700px', margin: '0 auto' },
  heading: { color: '#2d1a0e', fontSize: '32px', fontWeight: '800', marginBottom: '4px' },
  sub: { color: '#7a5c3a', marginBottom: '32px', fontSize: '14px' },
  grid: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' },
  card: { background: '#fff', borderRadius: '16px', padding: '32px', boxShadow: '0 4px 24px rgba(45,26,14,0.1)', marginBottom: '32px' },
  label: { display: 'block', color: '#5a3e28', fontWeight: '600', fontSize: '13px', marginBottom: '6px' },
  input: { width: '100%', padding: '10px 14px', borderRadius: '8px', border: '1px solid #e0cdb8', fontSize: '14px', marginBottom: '16px', background: '#fdf6ec', boxSizing: 'border-box', outline: 'none' },
  select: { width: '100%', padding: '10px 14px', borderRadius: '8px', border: '1px solid #e0cdb8', fontSize: '14px', marginBottom: '16px', background: '#fdf6ec', boxSizing: 'border-box', outline: 'none' },
  btn: { background: '#5a3e28', color: '#e8c97a', border: 'none', padding: '12px 28px', borderRadius: '10px', fontSize: '15px', fontWeight: '700', cursor: 'pointer' },
  productRow: { display: 'flex', alignItems: 'center', gap: '12px', padding: '12px', background: '#f5ede0', borderRadius: '10px', marginBottom: '10px' },
  badge: { background: '#5a3e28', color: '#e8c97a', fontSize: '11px', padding: '3px 10px', borderRadius: '12px', fontWeight: '600' },
};

const initial = [
  { id: 1, name: 'Ragi Laddu', category: 'Snacks', price: 180, emoji: '🟤' },
  { id: 2, name: 'Foxtail Millet Idli Mix', category: 'Ready Mixes', price: 220, emoji: '🫙' },
  { id: 3, name: 'Organic Foxtail Millet', category: 'Organic Grains', price: 150, emoji: '🌾' },
];

export default function Admin() {
  const [products, setProducts] = useState(initial);
  const [form, setForm] = useState({ name: '', category: 'Snacks', price: '', emoji: '🌾' });

  const handle = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const add = (e) => {
    e.preventDefault();
    setProducts(prev => [...prev, { ...form, id: Date.now(), price: Number(form.price) }]);
    setForm({ name: '', category: 'Snacks', price: '', emoji: '🌾' });
  };

  const remove = (id) => setProducts(prev => prev.filter(p => p.id !== id));

  return (
    <div style={C.page}>
      <div style={C.wrap}>
        <h1 style={C.heading}>🛠 Admin Panel</h1>
        <p style={C.sub}>Manage your product catalogue (demo — no backend)</p>

        <div style={C.card}>
          <div style={{ fontWeight: '700', color: '#2d1a0e', marginBottom: '20px', fontSize: '16px' }}>Add New Product</div>
          <form onSubmit={add}>
            <div style={C.grid}>
              <div>
                <label style={C.label}>Product Name</label>
                <input style={C.input} name="name" placeholder="e.g. Bajra Roti Mix" value={form.name} onChange={handle} required />
              </div>
              <div>
                <label style={C.label}>Emoji Icon</label>
                <input style={C.input} name="emoji" placeholder="🌾" value={form.emoji} onChange={handle} />
              </div>
              <div>
                <label style={C.label}>Category</label>
                <select style={C.select} name="category" value={form.category} onChange={handle}>
                  <option>Snacks</option>
                  <option>Ready Mixes</option>
                  <option>Organic Grains</option>
                </select>
              </div>
              <div>
                <label style={C.label}>Price (₹)</label>
                <input style={C.input} name="price" type="number" placeholder="150" value={form.price} onChange={handle} required />
              </div>
            </div>
            <button style={C.btn} type="submit">+ Add Product</button>
          </form>
        </div>

        <div style={C.card}>
          <div style={{ fontWeight: '700', color: '#2d1a0e', marginBottom: '16px', fontSize: '16px' }}>Products ({products.length})</div>
          {products.map(p => (
            <div key={p.id} style={C.productRow}>
              <span style={{ fontSize: '28px' }}>{p.emoji}</span>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: '600', color: '#2d1a0e', fontSize: '14px' }}>{p.name}</div>
                <span style={C.badge}>{p.category}</span>
              </div>
              <div style={{ fontWeight: '700', color: '#5a8a3c' }}>₹{p.price}</div>
              <button onClick={() => remove(p.id)} style={{ background: 'none', border: 'none', color: '#c0392b', cursor: 'pointer', fontSize: '18px' }}>🗑</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
