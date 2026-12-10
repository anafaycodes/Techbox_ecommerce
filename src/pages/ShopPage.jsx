import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { getProducts } from "../services/apiClient";
import ProductCard from "../components/product/ProductCard";
import { useCart } from "../context/CartContext";

export default function ShopPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { addToCart } = useCart();
  
  const urlSearch = searchParams.get("q") || "";
  const urlBrand = searchParams.get("brand") || "All";
  const urlCategory = searchParams.get("category") || "All";
  const urlStorage = searchParams.get("storage") || "All";

  const [searchInput, setSearchInput] = useState(urlSearch);
  const [sort, setSort] = useState("relevance");
  const [products, setProducts] = useState([]);

  useEffect(() => {
    getProducts().then(data => setProducts(data)).catch(console.error);
  }, []);

  const availableBrands = ["All", ...new Set(products.map(p => p.brand))];

  useEffect(() => {
    setSearchInput(urlSearch);
  }, [urlSearch]);

  const updateFilters = (key, val) => {
    const newParams = new URLSearchParams(searchParams);
    if (val && val !== "All" && val !== "") {
      newParams.set(key, val);
    } else {
      newParams.delete(key);
    }
    setSearchParams(newParams);
  };

  let filtered = products.filter((p) => {
    const matchSearch = p.name.toLowerCase().includes(urlSearch.toLowerCase()) || p.description.toLowerCase().includes(urlSearch.toLowerCase());
    const matchBrand = urlBrand === "All" || p.brand === urlBrand;
    const matchCategory = urlCategory === "All" || p.category === urlCategory;
    const matchStorage = urlStorage === "All" || p.name.toLowerCase().includes(urlStorage.toLowerCase()) || p.description.toLowerCase().includes(urlStorage.toLowerCase());
    return matchSearch && matchBrand && matchCategory && matchStorage;
  });

  if (sort === "price-asc") filtered.sort((a, b) => a.price - b.price);
  if (sort === "price-desc") filtered.sort((a, b) => b.price - a.price);

    return (
    <div className="tb-container" style={{ paddingTop: "var(--space-7)", paddingBottom: "var(--space-9)" }}>
      
      <h1 className="tb-section-heading__title" style={{ marginBottom: "var(--space-6)" }}>
        {urlCategory === "All" ? "All Phones" : `${urlCategory}s`}
      </h1>
      
      {/* Grid Layout: Sidebar Left, Products Right */}
      <div className="shop-layout" style={{ display: "grid", gridTemplateColumns: "280px 1fr", gap: "var(--space-7)", alignItems: "start" }}>
        
        {/* LEFT SIDE: STICKY SIDEBAR */}
        <aside className="shop-sidebar" style={{ 
          position: "sticky", 
          top: "100px", 
          background: "var(--color-white)", 
          padding: "var(--space-5)", 
          borderRadius: "var(--radius-lg)", 
          border: "1px solid var(--border-light)", 
          boxShadow: "var(--shadow-soft)",
          display: "flex",
          flexDirection: "column",
          gap: "var(--space-4)"
        }}>
          <h3 style={{ fontSize: "var(--fs-lg)", fontWeight: 600, borderBottom: "1px solid var(--border-light)", paddingBottom: "12px" }}>Filters</h3>

          <div>
            <label style={{ display: "block", fontSize: "var(--fs-sm)", fontWeight: 500, marginBottom: "6px", color: "var(--color-charcoal)" }}>Search</label>
            <input 
              type="text" placeholder="Search models..." value={searchInput}
              onChange={(e) => { setSearchInput(e.target.value); updateFilters("q", e.target.value); }}
              style={{ width: "100%", padding: "10px 12px", borderRadius: "var(--radius-md)", border: "1px solid var(--border-light)", fontSize: "var(--fs-sm)", outline: "none" }}
            />
          </div>

          <div>
            <label style={{ display: "block", fontSize: "var(--fs-sm)", fontWeight: 500, marginBottom: "6px", color: "var(--color-charcoal)" }}>Brand</label>
            <select value={urlBrand} onChange={(e) => updateFilters("brand", e.target.value)} className="tb-filter-select" style={{ width: "100%" }}>
              {availableBrands.map(b => <option key={b} value={b}>{b === "All" ? "All Brands" : b}</option>)}
            </select>
          </div>

          <div>
            <label style={{ display: "block", fontSize: "var(--fs-sm)", fontWeight: 500, marginBottom: "6px", color: "var(--color-charcoal)" }}>Category</label>
            <select value={urlCategory} onChange={(e) => updateFilters("category", e.target.value)} className="tb-filter-select" style={{ width: "100%" }}>
              <option value="All">All Categories</option>
              <option value="iPhone">iPhone</option>
              <option value="Android">Android</option>
            </select>
          </div>

          <div>
            <label style={{ display: "block", fontSize: "var(--fs-sm)", fontWeight: 500, marginBottom: "6px", color: "var(--color-charcoal)" }}>Storage</label>
            <select value={urlStorage} onChange={(e) => updateFilters("storage", e.target.value)} className="tb-filter-select" style={{ width: "100%" }}>
              <option value="All">Any Storage</option>
              <option value="64GB">64GB</option>
              <option value="128GB">128GB</option>
              <option value="256GB">256GB</option>
              <option value="512GB">512GB</option>
              <option value="1TB">1TB</option>
            </select>
          </div>

          <div>
            <label style={{ display: "block", fontSize: "var(--fs-sm)", fontWeight: 500, marginBottom: "6px", color: "var(--color-charcoal)" }}>Sort By</label>
            <select value={sort} onChange={(e) => setSort(e.target.value)} className="tb-filter-select" style={{ width: "100%" }}>
              <option value="relevance">Relevance</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
          
          <button onClick={() => { setSearchParams({}); setSearchInput(""); }} className="tb-btn tb-btn--outline tb-btn--md" style={{ marginTop: "12px", width: "100%" }}>
            Clear All Filters
          </button>
        </aside>

        {/* RIGHT SIDE: PRODUCTS */}
        <div>
          {filtered.length === 0 ? (
            <div className="tb-placeholder" style={{ minHeight: "40vh" }}>
              <h2>No phones found</h2>
              <p>Try clearing your filters or searching for something else.</p>
            </div>
          ) : (
            <div className="tb-lineup__grid" style={{ gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))" }}>
              {filtered.map((p) => (
                <ProductCard key={p.id} product={{...p, image: p.imageUrl}} onAdd={() => addToCart({...p, image: p.imageUrl})} />
              ))}
            </div>
          )}
        </div>

      </div>
    </div>
  );
}