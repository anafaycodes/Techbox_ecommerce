import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react"; // <-- 1. Import the icons

export default function AdminLoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  
  // 2. Add the state for toggling the password visibility
  const [showPassword, setShowPassword] = useState(false); 
  
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch("http://localhost:5012/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password })
      });

      if (!res.ok) throw new Error("Invalid credentials");
      
      const data = await res.json();
      
      localStorage.setItem("techbox_admin", "true"); 
      localStorage.setItem("techbox_token", data.token); 
      
      navigate("/admin");
    } catch (error) {
      alert("Invalid email or password");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="tb-login">
      <div className="tb-login__card">
        <div className="tb-login__brand" style={{ display: "flex", justifyContent: "center", marginBottom: "var(--space-6)" }}>
          <img src="/logo.png" alt="Techbox" style={{ height: "70px", width: "auto" }} />
        </div>
        
        <h1 className="tb-login__title">Admin Portal</h1>
        <p className="tb-login__desc">Sign in to manage your store.</p>

        <form onSubmit={handleLogin} className="tb-login__form">
          <div className="tb-login__field">
            <label>Email</label>
            <input 
              type="email" 
              value={email} 
              onChange={(e) => setEmail(e.target.value)} 
              placeholder="admin@techbox.pk"
              required 
            />
          </div>
          
          {/* 3. This is the updated password field block */}
          <div className="tb-login__field">
            <label>Password</label>
            <div style={{ position: "relative" }}>
              <input 
                type={showPassword ? "text" : "password"} 
                value={password} 
                onChange={(e) => setPassword(e.target.value)} 
                placeholder="••••••••"
                required 
                style={{ width: "100%", paddingRight: "40px" }} // Make room for the icon
              />
              <button 
                type="button" 
                onClick={() => setShowPassword(!showPassword)}
                style={{ 
                  position: "absolute", 
                  right: "10px", 
                  top: "50%", 
                  transform: "translateY(-50%)", 
                  background: "none", 
                  border: "none", 
                  cursor: "pointer", 
                  color: "var(--color-muted)",
                  display: "flex",
                  alignItems: "center"
                }}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          <button type="submit" className="tb-btn tb-btn--primary tb-btn--md" disabled={loading} style={{ width: "100%", marginTop: "var(--space-2)" }}>
            {loading ? "Signing in..." : "Sign In"}
          </button>
        </form>
      </div>
    </div>
  );
}