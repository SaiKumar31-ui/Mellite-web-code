import { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';

const STATUS_FLOW = ['Placed', 'Accepted', 'Delivered'];

const STATUS_COLORS = {
  Placed:    { bg: '#fff8e1', color: '#f59e0b', border: '#fcd34d' },
  Accepted:  { bg: '#e8f5e9', color: '#16a34a', border: '#86efac' },
  Delivered: { bg: '#eff6ff', color: '#2563eb', border: '#93c5fd' },
};

const C = {
  page: { background: '#fdf6ec', minHeight: '100vh', padding: '60px 20px', fontFamily: "'Segoe UI', sans-serif" },
  wrap: { maxWidth: '900px', margin: '0 auto' },
  heading: { color: '#2d1a0e', fontSize: '32px', fontWeight: '800', marginBottom: '4px' },
  sub: { color: '#7a5c3a', marginBottom: '28px', fontSize: '14px' },
  tabs: { display: 'flex', gap: '8px', marginBottom: '28px' },
  card: { background: '#fff', borderRadius: '16px', padding: '28px', boxShadow: '0 4px 24px rgba(45,26,14,0.1)', marginBottom: '20px' },
  grid: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' },
  label: { display: 'block', color: '#5a3e28', fontWeight: '600', fontSize: '13px', marginBottom: '6px' },
  input: { width: '100%', padding: '10px 14px', borderRadius: '8px', border: '1px solid #e0cdb8', fontSize: '14px', marginBottom: '16px', background: '#fdf6ec', boxSizing: 'border-box', outline: 'none' },
  select: { width: '100%', padding: '10px 14px', borderRadius: '8px', border: '1px solid #e0cdb8', fontSize: '14px', marginBottom: '16px', background: '#fdf6ec', boxSizing: 'border-box', outline: 'none' },
  btn: { background: '#5a3e28', color: '#e8c97a', border: 'none', padding: '12px 28px', borderRadius: '10px', fontSize: '15px', fontWeight: '700', cursor: 'pointer' },
  productRow: { display: 'flex', alignItems: 'center', gap: '12px', padding: '12px', background: '#f5ede0', borderRadius: '10px', marginBottom: '10px' },
  badge: { background: '#5a3e28', color: '#e8c97a', fontSize: '11px', padding: '3px 10px', borderRadius: '12px', fontWeight: '600' },
  logoutBtn: { background: 'none', border: '1px solid #e0cdb8', color: '#7a5c3a', padding: '8px 18px', borderRadius: '8px', fontSize: '13px', fontWeight: '600', cursor: 'pointer' },
};

export default function Admin() {
  const { products, addProduct, removeProduct, orders, updateOrderStatus } = useCart();
  const [tab, setTab] = useState('orders');
  const [filter, setFilter] = useState('All');
  const [form, setForm] = useState({ name: '', category: 'Snacks', price: '', emoji: '🌾', desc: '' });
  const navigate = useNavigate();

  const handle = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const add = (e) => {
    e.preventDefault();
    addProduct(form);
    setForm({ name: '', category: 'Snacks', price: '', emoji: '🌾', desc: '' });
  };
  const logout = () => { localStorage.removeItem('adminAuth'); navigate('/login'); };

  const filteredOrders = filter === 'All' ? orders : orders.filter(o => o.status === filter);

  const nextStatus = (current) => {
    const idx = STATUS_FLOW.indexOf(current);
    return idx < STATUS_FLOW.length - 1 ? STATUS_FLOW[idx + 1] : null;
  };

  const tabBtn = (id, label, count) => (
    <button
      onClick={() => setTab(id)}
      style={{
        padding: '10px 22px', borderRadius: '50px', border: 'none', cursor: 'pointer',
        fontWeight: '700', fontSize: '14px',
        background: tab === id ? '#2d1a0e' : '#fff',
        color: tab === id ? '#e8c97a' : '#7a5c3a',
        boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
      }}
    >
      {label} {count !== undefined && <span style={{ background: tab === id ? '#e8c97a' : '#f5ede0', color: tab === id ? '#2d1a0e' : '#5a3e28', borderRadius: '10px', padding: '1px 8px', fontSize: '12px', marginLeft: '4px' }}>{count}</span>}
    </button>
  );

  return (
    <div style={C.page}>
      <div style={C.wrap}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
          <h1 style={C.heading}>🛠 Admin Panel</h1>
          <button style={C.logoutBtn} onClick={logout}>Logout</button>
        </div>
        <p style={C.sub}>Manage orders and products</p>

        {/* Tabs */}
        <div style={C.tabs}>
          {tabBtn('orders', '📦 Orders', orders.length)}
          {tabBtn('products', '🛍 Products', products.length)}
        </div>

        {/* ── ORDERS TAB ── */}
        {tab === 'orders' && (
          <>
            {/* Summary cards */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '14px', marginBottom: '24px' }}>
              {[['All', '📋', '#f5ede0', '#5a3e28'], ...STATUS_FLOW.map((s, i) => [s, ['🆕','✅','🚚'][i], STATUS_COLORS[s].bg, STATUS_COLORS[s].color])].map(([s, icon, bg, color]) => (
                <div
                  key={s}
                  onClick={() => setFilter(s)}
                  style={{ background: bg, borderRadius: '14px', padding: '18px 16px', cursor: 'pointer', border: `2px solid ${filter === s ? color : 'transparent'}`, transition: 'border 0.2s' }}
                >
                  <div style={{ fontSize: '22px', marginBottom: '6px' }}>{icon}</div>
                  <div style={{ fontWeight: '800', fontSize: '22px', color }}>{s === 'All' ? orders.length : orders.filter(o => o.status === s).length}</div>
                  <div style={{ fontSize: '12px', color, fontWeight: '600', marginTop: '2px' }}>{s}</div>
                </div>
              ))}
            </div>

            {/* Order list */}
            {filteredOrders.length === 0 ? (
              <div style={{ ...C.card, textAlign: 'center', color: '#7a5c3a', padding: '48px' }}>No orders yet.</div>
            ) : filteredOrders.map(o => {
              const sc = STATUS_COLORS[o.status] || STATUS_COLORS.Placed;
              const next = nextStatus(o.status);
              return (
                <div key={o.id} style={{ ...C.card, borderLeft: `4px solid ${sc.border}` }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '10px', marginBottom: '14px' }}>
                    <div>
                      <div style={{ fontWeight: '800', fontSize: '16px', color: '#2d1a0e' }}>{o.orderName}</div>
                      <div style={{ fontSize: '13px', color: '#7a5c3a', marginTop: '2px' }}>{o.name} · {o.phone}</div>
                      <div style={{ fontSize: '12px', color: '#a08060', marginTop: '2px' }}>{o.address}</div>
                    </div>
                    <span style={{ background: sc.bg, color: sc.color, border: `1px solid ${sc.border}`, borderRadius: '20px', padding: '4px 14px', fontWeight: '700', fontSize: '13px' }}>
                      {o.status}
                    </span>
                  </div>

                  {/* Items */}
                  <div style={{ background: '#fdf6ec', borderRadius: '10px', padding: '12px 14px', marginBottom: '14px' }}>
                    {o.items.map(i => (
                      <div key={i.id} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', color: '#5a3e28', padding: '3px 0' }}>
                        <span>{i.emoji} {i.name} x{i.qty}</span>
                        <span>₹{i.price * i.qty}</span>
                      </div>
                    ))}
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: '700', color: '#2d1a0e', fontSize: '14px', borderTop: '1px solid #e0cdb8', marginTop: '8px', paddingTop: '8px' }}>
                      <span>Total</span><span>₹{o.total}</span>
                    </div>
                  </div>

                  {/* Timeline */}
                  <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap', marginBottom: '14px' }}>
                    {STATUS_FLOW.map(s => {
                      const done = STATUS_FLOW.indexOf(s) <= STATUS_FLOW.indexOf(o.status);
                      const ts = o[`${s.toLowerCase()}At`];
                      return (
                        <div key={s} style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                          <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: done ? STATUS_COLORS[s].color : '#e0cdb8', flexShrink: 0 }} />
                          <div>
                            <div style={{ fontSize: '11px', fontWeight: '700', color: done ? STATUS_COLORS[s].color : '#c0a080' }}>{s}</div>
                            {ts && <div style={{ fontSize: '10px', color: '#a08060' }}>{ts}</div>}
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Action button */}
                  {next && (
                    <button
                      onClick={() => updateOrderStatus(o.id, next)}
                      style={{
                        background: STATUS_COLORS[next].color, color: '#fff', border: 'none',
                        padding: '9px 22px', borderRadius: '8px', fontWeight: '700', fontSize: '13px', cursor: 'pointer',
                      }}
                    >
                      Mark as {next} →
                    </button>
                  )}
                  {!next && (
                    <span style={{ fontSize: '13px', color: STATUS_COLORS.Delivered.color, fontWeight: '700' }}>✓ Order Delivered</span>
                  )}
                </div>
              );
            })}
          </>
        )}

        {/* ── PRODUCTS TAB ── */}
        {tab === 'products' && (
          <>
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
                <label style={C.label}>Description</label>
                <input style={C.input} name="desc" placeholder="Short product description" value={form.desc} onChange={handle} />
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
                  <button onClick={() => removeProduct(p.id)} style={{ background: 'none', border: 'none', color: '#c0392b', cursor: 'pointer', fontSize: '18px' }}>🗑</button>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
