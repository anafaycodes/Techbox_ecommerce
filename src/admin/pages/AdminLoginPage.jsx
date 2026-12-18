import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";

export default function AdminLoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);

    // Uses live Railway URL on Vercel, or localhost:5012 on your PC
   const baseUrl = import.meta.env.VITE_API_BASE_URL || "http://localhost:5012";

    try {
      const res = await fetch(`${baseUrl}/api/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      if (!res.ok) throw new Error("Invalid email or password");

      const data = await res.json();

      localStorage.setItem("techbox_admin", "true");
      localStorage.setItem("techbox_token", data.token);

      navigate("/admin");
    } catch (error) {
      alert(`Login Failed: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="tb-login">
      <div className="tb-login__card">
        <div className="tb-login__brand" style={{ display: "flex", justifyContent: "center", marginBottom: "var(--space-6)" }}>
          <img src="/logo.png.png" alt="Techbox" style={{ height: "70px", width: "auto" }} />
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

          <div className="tb-login__field">
            <label>Password</label>
            <div style={{ position: "relative" }}>
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                required
                style={{ width: "100%", paddingRight: "40px" }}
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
                  alignItems: "center",
                }}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="tb-btn tb-btn--primary tb-btn--md"
            disabled={loading}
            style={{ width: "100%", marginTop: "var(--space-2)" }}
          >
            {loading ? "Signing in..." : "Sign In"}
          </button>
        </form>
      </div>
    </div>
  );
}