function DetailSection({ label, title, children }) {
  return (
    <section className="detail-section-card">
      <span className="detail-section-label">{label}</span>
      <h2 className="detail-section-title">{title}</h2>
      <div className="detail-section-body">{children}</div>
    </section>
  );
}

export default DetailSection;
