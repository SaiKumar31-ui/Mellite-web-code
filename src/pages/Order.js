import { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';

const C = {
  page: { background: '#fdf6ec', minHeight: '100vh', padding: '60px 20px', fontFamily: "'Segoe UI',sans-serif" },
  wrap: { maxWidth: '640px', margin: '0 auto' },
  heading: { color: '#2d1a0e', fontSize: '32px', fontWeight: '800', marginBottom: '4px' },
  sub: { color: '#7a5c3a', marginBottom: '28px', fontSize: '14px' },
  card: { background: '#fff', borderRadius: '16px', padding: '32px', boxShadow: '0 4px 24px rgba(45,26,14,0.1)', marginBottom: '20px' },
  label: { display: 'block', color: '#5a3e28', fontWeight: '600', fontSize: '13px', marginBottom: '6px' },
  input: { width: '100%', padding: '11px 14px', borderRadius: '8px', border: '1px solid #e0cdb8', fontSize: '15px', marginBottom: '4px', background: '#fdf6ec', boxSizing: 'border-box', outline: 'none' },
  textarea: { width: '100%', padding: '11px 14px', borderRadius: '8px', border: '1px solid #e0cdb8', fontSize: '15px', marginBottom: '4px', background: '#fdf6ec', boxSizing: 'border-box', resize: 'vertical', outline: 'none' },
  err: { color: '#e74c3c', fontSize: '12px', marginBottom: '12px', fontWeight: '600' },
  btn: { width: '100%', background: '#5a3e28', color: '#e8c97a', border: 'none', padding: '14px', borderRadius: '10px', fontSize: '16px', fontWeight: '700', cursor: 'pointer', marginTop: '8px' },
  itemRow: { display: 'flex', justifyContent: 'space-between', fontSize: '14px', color: '#5a3e28', padding: '6px 0', borderBottom: '1px solid #f5ede0' },
  totalRow: { display: 'flex', justifyContent: 'space-between', fontWeight: '700', color: '#2d1a0e', fontSize: '16px', paddingTop: '10px', marginTop: '4px' },
};

export default function Order() {
  const { cart, total, setCart, saveOrder } = useCart();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', phone: '', email: '', address: '', notes: '' });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [savedOrder, setSavedOrder] = useState(null);

  const handle = (e) => {
    const { name, value } = e.target;
    if (name === 'name' && value && !/^[a-zA-Z\s]*$/.test(value)) return;
    if (name === 'phone' && value && !/^\d*$/.test(value)) return;
    if (name === 'phone' && value.length > 10) return;
    setForm(f => ({ ...f, [name]: value }));
    setErrors(er => ({ ...er, [name]: '' }));
  };

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Name is required.';
    else if (!/^[a-zA-Z\s]+$/.test(form.name)) e.name = 'Name must contain only letters.';
    if (!form.phone) e.phone = 'Phone number is required.';
    else if (form.phone.length < 10) e.phone = 'Phone must be exactly 10 digits.';
    if (!form.email) e.email = 'Email is required.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Enter a valid email (e.g. name@example.com).';
    if (!form.address.trim()) e.address = 'Delivery address is required.';
    return e;
  };

  const submit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    const snapshot = [...cart];
    const snapTotal = total;
    saveOrder(form, snapshot, snapTotal);
    setSavedOrder({ form, items: snapshot, total: snapTotal });
    setSubmitted(true);
    setTimeout(() => setCart([]), 100);
  };

  // ── SUCCESS SCREEN ──
  if (submitted && savedOrder) return (
    <div style={C.page}>
      <div style={{ ...C.wrap, textAlign: 'center', paddingTop: '60px' }}>
        <div style={{ fontSize: '64px', marginBottom: '16px' }}>🎉</div>
        <div style={{ color: '#2d1a0e', fontSize: '28px', fontWeight: '800', marginBottom: '8px' }}>Order Placed!</div>
        <div style={{ color: '#7a5c3a', fontSize: '15px', marginBottom: '24px' }}>
          Thank you, <strong>{savedOrder.form.name}</strong>! We'll call you at <strong>{savedOrder.form.phone}</strong>.
        </div>
        {/* Order summary on success */}
        <div style={{ ...C.card, textAlign: 'left' }}>
          <div style={{ fontWeight: '700', color: '#2d1a0e', marginBottom: '12px', fontSize: '15px' }}>Order Summary</div>
          {savedOrder.items.map(i => (
            <div key={i.id} style={C.itemRow}>
              <span>{i.emoji} {i.name} x{i.qty}</span>
              <span>Rs.{i.price * i.qty}</span>
            </div>
          ))}
          <div style={C.totalRow}><span>Total</span><span>Rs.{savedOrder.total}</span></div>
        </div>
        <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <button onClick={() => navigate('/')} style={{ background: '#5a3e28', color: '#e8c97a', padding: '12px 24px', borderRadius: '10px', border: 'none', fontWeight: '700', cursor: 'pointer' }}>Back to Home</button>
          <button onClick={() => navigate('/order-history')} style={{ background: '#3a6e20', color: '#fff', padding: '12px 24px', borderRadius: '10px', border: 'none', fontWeight: '700', cursor: 'pointer' }}>View Order History</button>
        </div>
      </div>
    </div>
  );

  // ── ORDER FORM ──
  return (
    <div style={C.page}>
      <div style={C.wrap}>
        <h1 style={C.heading}>Place Your Order</h1>
        <p style={C.sub}>Fresh millet products delivered to your door.</p>

        {/* Cart empty warning */}
        {cart.length === 0 && (
          <div style={{ background: '#fff3f3', border: '1px solid #e74c3c', borderRadius: '12px', padding: '16px 20px', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '12px' }}>
            <span style={{ fontSize: '24px' }}>🛒</span>
            <div style={{ flex: 1 }}>
              <div style={{ color: '#c0392b', fontWeight: '700', fontSize: '14px' }}>Your cart is empty!</div>
              <div style={{ color: '#e74c3c', fontSize: '13px', marginTop: '2px' }}>Please add items before placing an order.</div>
            </div>
            <button
              onClick={() => { navigate('/'); setTimeout(() => document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' }), 300); }}
              style={{ background: '#c0392b', color: '#fff', border: 'none', padding: '8px 16px', borderRadius: '8px', fontWeight: '700', fontSize: '13px', cursor: 'pointer', whiteSpace: 'nowrap' }}
            >
              Add Items
            </button>
          </div>
        )}

        {/* Cart items summary */}
        {cart.length > 0 && (
          <div style={C.card}>
            <div style={{ fontWeight: '700', color: '#2d1a0e', marginBottom: '12px', fontSize: '15px' }}>Your Cart Items</div>
            {cart.map(i => (
              <div key={i.id} style={C.itemRow}>
                <span>{i.emoji} {i.name} x{i.qty}</span>
                <span>Rs.{i.price * i.qty}</span>
              </div>
            ))}
            <div style={C.totalRow}><span>Total</span><span>Rs.{total}</span></div>
          </div>
        )}

        {/* Form */}
        <div style={C.card}>
          <form onSubmit={submit}>
            <label style={C.label}>Full Name</label>
            <input style={{ ...C.input, borderColor: errors.name ? '#e74c3c' : '#e0cdb8' }} name="name" placeholder="Letters only" value={form.name} onChange={handle} />
            {errors.name && <div style={C.err}>{errors.name}</div>}

            <label style={{ ...C.label, marginTop: '10px' }}>Phone Number</label>
            <input style={{ ...C.input, borderColor: errors.phone ? '#e74c3c' : '#e0cdb8' }} name="phone" placeholder="10-digit mobile number" value={form.phone} onChange={handle} maxLength={10} />
            {errors.phone && <div style={C.err}>{errors.phone}</div>}

            <label style={{ ...C.label, marginTop: '10px' }}>Email Address</label>
            <input style={{ ...C.input, borderColor: errors.email ? '#e74c3c' : '#e0cdb8' }} name="email" placeholder="name@example.com" value={form.email} onChange={handle} />
            {errors.email && <div style={C.err}>{errors.email}</div>}

            <label style={{ ...C.label, marginTop: '10px' }}>Delivery Address</label>
            <textarea style={{ ...C.textarea, borderColor: errors.address ? '#e74c3c' : '#e0cdb8' }} name="address" placeholder="Full address with pincode" rows={3} value={form.address} onChange={handle} />
            {errors.address && <div style={C.err}>{errors.address}</div>}

            <label style={{ ...C.label, marginTop: '10px' }}>Special Notes (optional)</label>
            <textarea style={C.textarea} name="notes" placeholder="e.g. 2x Ragi Laddu, extra spicy..." rows={2} value={form.notes} onChange={handle} />

            <button
              style={{ ...C.btn, opacity: cart.length === 0 ? 0.5 : 1, cursor: cart.length === 0 ? 'not-allowed' : 'pointer' }}
              type="submit"
              disabled={cart.length === 0}
            >
              {cart.length === 0 ? 'Add Items to Cart First' : 'Confirm Order'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
