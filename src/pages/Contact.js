import { useState } from 'react';
import { CONTACT, SITE } from '../siteConfig';

const C = {
  page: { fontFamily: "'Segoe UI',sans-serif", background: '#faf6f0', minHeight: '100vh' },
  hero: { background: 'linear-gradient(135deg,#1a2e1a 0%,#2d1a0e 100%)', padding: '80px 64px', textAlign: 'center' },
  body: { maxWidth: '1000px', margin: '0 auto', padding: '60px 32px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '48px', alignItems: 'start' },
  card: { background: '#fff', borderRadius: '16px', padding: '36px', boxShadow: '0 4px 24px rgba(45,26,14,0.1)' },
  label: { display: 'block', color: '#5a3e28', fontWeight: '600', fontSize: '13px', marginBottom: '6px' },
  input: { width: '100%', padding: '11px 14px', borderRadius: '8px', border: '1px solid #e0cdb8', fontSize: '15px', marginBottom: '16px', background: '#fdf6ec', boxSizing: 'border-box', outline: 'none' },
  textarea: { width: '100%', padding: '11px 14px', borderRadius: '8px', border: '1px solid #e0cdb8', fontSize: '15px', marginBottom: '16px', background: '#fdf6ec', boxSizing: 'border-box', resize: 'vertical', outline: 'none' },
  btn: { width: '100%', background: '#5a3e28', color: '#e8c97a', border: 'none', padding: '13px', borderRadius: '10px', fontSize: '16px', fontWeight: '700', cursor: 'pointer' },
  infoRow: { display: 'flex', gap: '14px', alignItems: 'flex-start', marginBottom: '20px' },
  infoIcon: { fontSize: '22px', marginTop: '2px' },
  infoLabel: { color: '#a0856a', fontSize: '11px', letterSpacing: '1px', textTransform: 'uppercase', marginBottom: '2px' },
  infoVal: { color: '#2d1a0e', fontWeight: '600', fontSize: '14px' },
};

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);

  const handle = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const submit = (e) => { e.preventDefault(); setSent(true); };

  return (
    <div style={C.page}>
      <section style={C.hero}>
        <div style={{ color: '#c8960a', fontSize: '12px', letterSpacing: '3px', textTransform: 'uppercase', marginBottom: '16px' }}>Contact Us</div>
        <h1 style={{ color: '#fff', fontSize: 'clamp(28px,4vw,48px)', fontWeight: '800', margin: '0 0 16px' }}>
          Get in <span style={{ color: '#c8960a', fontStyle: 'italic' }}>touch</span>
        </h1>
        <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '16px', maxWidth: '480px', margin: '0 auto', lineHeight: '1.7' }}>
          Questions about our products? Want to place a bulk order? We'd love to hear from you.
        </p>
      </section>

      <div style={C.body}>
        {/* Form */}
        <div style={C.card}>
          {sent ? (
            <div style={{ textAlign: 'center', padding: '40px 0' }}>
              <div style={{ fontSize: '48px', marginBottom: '16px' }}>✅</div>
              <div style={{ color: '#2d1a0e', fontWeight: '800', fontSize: '20px', marginBottom: '8px' }}>Message Sent!</div>
              <div style={{ color: '#7a5c3a', fontSize: '14px' }}>We'll get back to you within 24 hours.</div>
            </div>
          ) : (
            <form onSubmit={submit}>
              <div style={{ fontWeight: '700', color: '#2d1a0e', fontSize: '16px', marginBottom: '24px' }}>Send us a message</div>
              <label style={C.label}>Your Name</label>
              <input style={C.input} name="name" placeholder="Full name" value={form.name} onChange={handle} required />
              <label style={C.label}>Email Address</label>
              <input style={C.input} name="email" type="email" placeholder="you@example.com" value={form.email} onChange={handle} required />
              <label style={C.label}>Message</label>
              <textarea style={C.textarea} name="message" placeholder="How can we help you?" rows={5} value={form.message} onChange={handle} required />
              <button style={C.btn} type="submit">Send Message →</button>
            </form>
          )}
        </div>

        {/* Contact Info */}
        <div>
          <div style={{ fontWeight: '700', color: '#2d1a0e', fontSize: '18px', marginBottom: '28px' }}>{SITE.name}</div>
          {[
            { icon: '📍', label: 'Address', val: CONTACT.address },
            { icon: '📱', label: 'Phone', val: CONTACT.phone },
            { icon: '✉️', label: 'Email', val: CONTACT.email },
            { icon: '🕐', label: 'Hours', val: CONTACT.hours },
          ].map(r => (
            <div key={r.label} style={C.infoRow}>
              <span style={C.infoIcon}>{r.icon}</span>
              <div>
                <div style={C.infoLabel}>{r.label}</div>
                <div style={C.infoVal}>{r.val}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
