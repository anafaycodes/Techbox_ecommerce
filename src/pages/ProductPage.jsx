import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, ShieldCheck, Truck, Headset, ChevronLeft, ChevronRight } from "lucide-react";
import { formatPKR } from "../data/demoProducts";
import { getProducts } from "../services/apiClient";
import { useCart } from "../context/CartContext";

function parseGallery(product) {
  if (!product) return [];
  let urls = [];

  if (product.imageUrls) {
    try {
      const parsed = JSON.parse(product.imageUrls);
      if (Array.isArray(parsed)) {
        urls = parsed.filter(Boolean);
      }
    } catch {
      // If comma-separated fallback
      urls = product.imageUrls.split(",").map((s) => s.trim()).filter(Boolean);
    }
  }

  if (product.imageUrl && !urls.includes(product.imageUrl)) {
    urls = [product.imageUrl, ...urls];
  }

  if (urls.length === 0 && product.imageUrl) {
    urls = [product.imageUrl];
  }

  return urls;
}

export default function ProductPage() {
  const { slug } = useParams();
  const { addToCart } = useCart();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeImg, setActiveImg] = useState(0);

  useEffect(() => {
    getProducts()
      .then((data) => {
        const found = data.find((p) => p.id === slug);
        setProduct(found);
        setActiveImg(0);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [slug]);

  if (loading) {
    return <div className="tb-container" style={{ padding: "var(--space-8) 0" }}><p>Loading...</p></div>;
  }

  if (!product) {
    return (
      <div className="tb-container" style={{ padding: "var(--space-8) 0" }}>
        <h1>Product not found</h1>
        <Link to="/shop" className="tb-btn tb-btn--primary tb-btn--md" style={{ marginTop: "var(--space-4)" }}>
          Back to shop
        </Link>
      </div>
    );
  }

  const gallery = parseGallery(product);
  const displayStorage = product.storage && product.storage !== "N/A" ? product.storage : null;

  const prevImage = () => setActiveImg((i) => (i - 1 + gallery.length) % gallery.length);
  const nextImage = () => setActiveImg((i) => (i + 1) % gallery.length);

  return (
    <div className="tb-container tb-product-detail-page" style={{ paddingTop: "var(--space-6)", paddingBottom: "var(--space-9)" }}>
      <Link
        to="/shop"
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: "8px",
          color: "var(--color-muted)",
          marginBottom: "var(--space-5)",
          fontSize: "var(--fs-sm)",
        }}
      >
        <ArrowLeft size={16} /> Back to Shop
      </Link>

      <div className="tb-product-detail-grid">
        {/* LEFT: GALLERY */}
        <div className="tb-product-image-box">
          <div className="tb-product-main-img-wrap">
            {gallery.length > 1 && (
              <button type="button" onClick={prevImage} className="tb-gallery-arrow tb-gallery-arrow--left" aria-label="Previous image">
                <ChevronLeft size={20} />
              </button>
            )}

            <img
              src={gallery[activeImg] || product.imageUrl}
              alt={product.name}
              className="tb-product-main-img"
            />

            {gallery.length > 1 && (
              <button type="button" onClick={nextImage} className="tb-gallery-arrow tb-gallery-arrow--right" aria-label="Next image">
                <ChevronRight size={20} />
              </button>
            )}
          </div>

          {gallery.length > 1 && (
            <div className="tb-gallery-thumbs">
              {gallery.map((url, index) => (
                <button
                  type="button"
                  key={`${url}-${index}`}
                  className={`tb-gallery-thumb ${activeImg === index ? "is-active" : ""}`}
                  onClick={() => setActiveImg(index)}
                >
                  <img src={url} alt={`${product.name} view ${index + 1}`} />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* RIGHT: DETAILS */}
        <div style={{ minWidth: 0 }}>
          <span className="tb-eyebrow">{product.brand}</span>
          <h1 style={{ fontSize: "var(--fs-2xl)", fontWeight: 600, margin: "var(--space-2) 0", overflowWrap: "break-word" }}>
            {product.name}
          </h1>
          <p style={{ fontSize: "var(--fs-2xl)", color: "var(--color-gold)", fontWeight: 600, marginBottom: "var(--space-4)" }}>
            {formatPKR(product.price)}
          </p>
          <p style={{ color: "var(--color-muted)", marginBottom: "var(--space-6)", lineHeight: 1.7, whiteSpace: "pre-wrap", overflowWrap: "break-word" }}>
            {product.description}
          </p>

          <div style={{ background: "var(--color-near-white)", padding: "var(--space-5)", borderRadius: "var(--radius-md)", marginBottom: "var(--space-6)" }}>
            <h3 style={{ fontSize: "var(--fs-lg)", marginBottom: "var(--space-3)" }}>Specifications</h3>

            <div style={{ display: "flex", justifyContent: "space-between", borderBottom: "1px solid var(--border-light)", padding: "10px 0" }}>
              <span style={{ color: "var(--color-muted)" }}>Brand</span>
              <span style={{ fontWeight: 500 }}>{product.brand}</span>
            </div>

            {displayStorage && (
              <div style={{ display: "flex", justifyContent: "space-between", borderBottom: "1px solid var(--border-light)", padding: "10px 0" }}>
                <span style={{ color: "var(--color-muted)" }}>Storage</span>
                <span style={{ fontWeight: 500 }}>{displayStorage}</span>
              </div>
            )}

            <div style={{ display: "flex", justifyContent: "space-between", padding: "10px 0" }}>
              <span style={{ color: "var(--color-muted)" }}>Category</span>
              <span style={{ fontWeight: 500 }}>{product.category}</span>
            </div>
          </div>

          <button
            className="tb-btn tb-btn--primary tb-btn--lg"
            style={{ width: "100%", marginBottom: "var(--space-6)" }}
            onClick={() => addToCart({ ...product, image: product.imageUrl })}
          >
            Add to Cart
          </button>

          <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-3)" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "var(--space-3)", fontSize: "var(--fs-sm)" }}>
              <ShieldCheck size={18} style={{ color: "var(--color-gold)", flexShrink: 0 }} />
              <span><strong>Genuine Product</strong> — PTA status confirmed at store.</span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "var(--space-3)", fontSize: "var(--fs-sm)" }}>
              <Truck size={18} style={{ color: "var(--color-gold)", flexShrink: 0 }} />
              <span><strong>Karachi Delivery</strong> — Out-of-city shipping available via Leopards.</span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "var(--space-3)", fontSize: "var(--fs-sm)" }}>
              <Headset size={18} style={{ color: "var(--color-gold)", flexShrink: 0 }} />
              <span><strong>Real Support</strong> — Visit us at Starcity Mall, Saddar.</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}