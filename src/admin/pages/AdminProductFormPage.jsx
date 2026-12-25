import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Upload, Trash2 } from "lucide-react";
import { createProduct, uploadImage } from "../../services/apiClient";

export default function AdminProductFormPage() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    brand: "Apple",
    category: "iPhone",
    storage: "128GB",
    description: "",
    price: "",
  });

  const [imageFiles, setImageFiles] = useState([]);
  const [imagePreviews, setImagePreviews] = useState([]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleImagesChange = (e) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;

    const updatedFiles = [...imageFiles, ...files];
    setImageFiles(updatedFiles);
    setImagePreviews(updatedFiles.map((file) => URL.createObjectURL(file)));
    e.target.value = "";
  };

  const removeImageAt = (index) => {
    const updated = imageFiles.filter((_, i) => i !== index);
    setImageFiles(updated);
    setImagePreviews(updated.map((file) => URL.createObjectURL(file)));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      let uploadedUrls = [];

      for (const file of imageFiles) {
        const uploadRes = await uploadImage(file);
        if (uploadRes?.url) uploadedUrls.push(uploadRes.url);
      }

      if (uploadedUrls.length === 0) {
        uploadedUrls = ["https://images.unsplash.com/photo-1592750475338-74b7b21085ab"];
      }

      const productData = {
        name: formData.name,
        brand: formData.brand,
        category: formData.category,
        storage: formData.storage,
        description: formData.description,
        price: parseFloat(formData.price) || 0,
        stockQuantity: 9999,
        sku: `SKU-${Date.now()}`,
        imageUrl: uploadedUrls[0],
        imageUrls: JSON.stringify(uploadedUrls),
        isActive: true,
      };

      await createProduct(productData);
      alert("Product and Images saved successfully!");
      navigate("/admin/products");
    } catch (error) {
      alert(`Error saving product:\n${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-5)" }}>
      <button
        onClick={() => navigate("/admin/products")}
        style={{ display: "flex", alignItems: "center", gap: "8px", color: "var(--color-muted)", fontSize: "var(--fs-sm)", width: "fit-content" }}
      >
        <ArrowLeft size={16} /> Back to Products
      </button>

      <form onSubmit={handleSubmit} className="tb-admin-card" style={{ display: "flex", flexDirection: "column", gap: "var(--space-5)" }}>
        <h2 style={{ fontSize: "var(--fs-lg)", borderBottom: "1px solid var(--border-light)", paddingBottom: "var(--space-3)" }}>
          Add New Product
        </h2>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "var(--space-4)" }}>
          <div className="tb-admin-field">
            <label>Product Name</label>
            <input type="text" name="name" value={formData.name} onChange={handleChange} placeholder="e.g. iPhone 13 128GB" required />
          </div>

          <div className="tb-admin-field">
            <label>Brand</label>
            <input type="text" name="brand" value={formData.brand} onChange={handleChange} required list="brand-options" />
            <datalist id="brand-options">
              <option value="Apple" /><option value="Samsung" /><option value="Google" />
              <option value="OnePlus" /><option value="Xiaomi" /><option value="Tecno" /><option value="Infinix" />
            </datalist>
          </div>

          <div className="tb-admin-field">
            <label>Category</label>
            <select name="category" value={formData.category} onChange={handleChange} required className="tb-filter-select" style={{ width: "100%", padding: "12px 16px" }}>
              <option value="iPhone">iPhone</option>
              <option value="Android">Android</option>
              <option value="Accessories">Accessories</option>
            </select>
          </div>

          <div className="tb-admin-field">
            <label>Storage</label>
            <select name="storage" value={formData.storage} onChange={handleChange} required className="tb-filter-select" style={{ width: "100%", padding: "12px 16px" }}>
              <option value="32GB">32GB</option>
              <option value="64GB">64GB</option>
              <option value="128GB">128GB</option>
              <option value="256GB">256GB</option>
              <option value="512GB">512GB</option>
              <option value="1TB">1TB</option>
              <option value="N/A">N/A</option>
            </select>
          </div>

          <div className="tb-admin-field">
            <label>Price (PKR)</label>
            <input type="number" name="price" value={formData.price} onChange={handleChange} placeholder="e.g. 105000" required />
          </div>
        </div>

        <div className="tb-admin-field">
          <label>Description</label>
          <textarea rows="3" name="description" value={formData.description} onChange={handleChange} placeholder="Enter product description..." required></textarea>
        </div>

        <div className="tb-admin-field">
          <label>Product Images (Select multiple photos from different angles)</label>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", marginTop: "8px" }}>
            {imagePreviews.map((src, index) => (
              <div key={index} style={{ position: "relative", width: "80px", height: "80px", borderRadius: "var(--radius-md)", overflow: "hidden", border: "1px solid var(--border-light)" }}>
                <img src={src} alt={`Preview ${index + 1}`} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                <button
                  type="button"
                  onClick={() => removeImageAt(index)}
                  style={{ position: "absolute", top: "2px", right: "2px", background: "rgba(0,0,0,0.7)", color: "#fff", borderRadius: "50%", padding: "4px", display: "flex" }}
                >
                  <Trash2 size={12} />
                </button>
              </div>
            ))}
            <label style={{ width: "80px", height: "80px", borderRadius: "var(--radius-md)", background: "#F4F6F8", border: "1px dashed var(--border-light)", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
              <Upload size={24} style={{ color: "var(--color-muted)" }} />
              <input type="file" accept="image/*" multiple onChange={handleImagesChange} style={{ display: "none" }} />
            </label>
          </div>
          <small style={{ color: "var(--color-muted)", fontSize: "12px", marginTop: "6px" }}>
            First selected image will be the main thumbnail. Add front, back, and side photos.
          </small>
        </div>

        <div style={{ display: "flex", justifyContent: "flex-end", gap: "var(--space-3)", marginTop: "var(--space-4)" }}>
          <button type="button" className="tb-btn tb-btn--outline tb-btn--md" onClick={() => navigate("/admin/products")}>Cancel</button>
          <button type="submit" className="tb-btn tb-btn--primary tb-btn--md" disabled={loading}>
            {loading ? "Uploading & Saving..." : "Save Product"}
          </button>
        </div>
      </form>
    </div>
  );
}