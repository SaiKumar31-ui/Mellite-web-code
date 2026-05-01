function Contact() {
  return (
    <div style={{ background: '#fff', borderRadius: '12px', padding: '40px', boxShadow: '0 2px 12px rgba(0,0,0,0.08)' }}>
      <h1 style={{ color: '#1a1a2e', marginBottom: '24px' }}>Contact Us 📬</h1>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', maxWidth: '400px' }}>
        <input placeholder="Your Name" style={{ padding: '10px 14px', borderRadius: '8px', border: '1px solid #ddd', fontSize: '15px' }} />
        <input placeholder="Your Email" style={{ padding: '10px 14px', borderRadius: '8px', border: '1px solid #ddd', fontSize: '15px' }} />
        <textarea placeholder="Your Message" rows={4} style={{ padding: '10px 14px', borderRadius: '8px', border: '1px solid #ddd', fontSize: '15px', resize: 'none' }} />
        <button style={{ background: '#e94560', color: '#fff', padding: '10px', borderRadius: '8px', border: 'none', fontWeight: 'bold', fontSize: '15px', cursor: 'pointer' }}>Send Message</button>
      </div>
    </div>
  );
}
export default Contact;
