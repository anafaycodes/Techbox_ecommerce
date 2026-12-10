import { Link } from "react-router-dom";

export default function InfoLayout({ title, children }) {
  return (
    <div className="tb-container" style={{ paddingTop: "var(--space-8)", paddingBottom: "var(--space-9)", maxWidth: "800px" }}>
      {/* The DRAFT banner was removed from here */}
      
      <h1 className="tb-section-heading__title" style={{ marginBottom: "var(--space-5)" }}>{title}</h1>
      <div className="tb-prose">
        {children}
      </div>
      <div style={{ marginTop: "var(--space-8)", paddingTop: "var(--space-5)", borderTop: "1px solid var(--border-light)" }}>
        <Link to="/shop" className="tb-btn tb-btn--outline tb-btn--md">Back to Shop</Link>
      </div>
    </div>
  );
}