// src/pages/LoginPage.tsx
import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";

export default function LoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const location = useLocation();

  const from = (location.state as any)?.from?.pathname || "/";

  const handleLogin = () => {
    if (username === "admin" && password === "123456") {
      localStorage.setItem("loggedIn", "true");
      navigate(from, { replace: true });
    } else {
      alert("Sai username hoặc password!");
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-hero">
        <div className="auth-hero-inner">
          <div className="auth-logo">Hộ Kinh Doanh</div>
          <h1 className="auth-hero-title">
            Quản lý bán hàng <span>đơn giản</span> cho hộ kinh doanh
          </h1>
          <p className="auth-hero-text">
            Theo dõi sản phẩm, hóa đơn và doanh thu mỗi ngày. Giao diện gọn nhẹ,
            dễ dùng cho cả chủ và nhân viên.
          </p>

          <ul className="auth-hero-list">
            <li>📦 Quản lý hàng hóa & tồn kho</li>
            <li>🧾 Theo dõi hóa đơn, công nợ</li>
            <li>📊 Xem báo cáo doanh thu nhanh chóng</li>
          </ul>
        </div>
      </div>

      <div className="auth-panel">
        <div className="auth-card">
          <h1 className="auth-title">🔒 Đăng nhập</h1>

          <label className="auth-label">
            Username
            <input
              className="auth-input"
              type="text"
              placeholder="admin"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
          </label>

          <label className="auth-label">
            Password
            <input
              className="auth-input"
              type="password"
              placeholder="123456"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </label>

          <button className="auth-button" onClick={handleLogin}>
            Đăng nhập
          </button>

          <p className="auth-hint">
            Demo: <b>admin / 123456</b>
          </p>
        </div>
      </div>
    </div>
  );
}
