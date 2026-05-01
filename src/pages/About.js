function About() {
  return (
    <div style={{ background: '#fff', borderRadius: '12px', padding: '40px', boxShadow: '0 2px 12px rgba(0,0,0,0.08)' }}>
      <h1 style={{ color: '#1a1a2e', marginBottom: '12px' }}>About Us 🚀</h1>
      <p style={{ color: '#555', fontSize: '16px', lineHeight: '1.7' }}>We are a passionate team building modern web applications with React.</p>
      <div style={{ marginTop: '24px', display: 'flex', gap: '16px' }}>
        {['React', 'JavaScript', 'CSS'].map(tag => (
          <span key={tag} style={{ background: '#1a1a2e', color: '#e94560', padding: '6px 16px', borderRadius: '20px', fontSize: '14px', fontWeight: 'bold' }}>{tag}</span>
        ))}
      </div>
    </div>
  );
}
export default About;
