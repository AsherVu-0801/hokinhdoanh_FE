import { NavLink, useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("loggedIn");
    navigate("/login", { replace: true });
  };

  const linkStyle: React.CSSProperties = {
    padding: "10px 15px",
    textDecoration: "none",
    color: "#333",
    fontWeight: 500,
  };

  const activeStyle: React.CSSProperties = {
    ...linkStyle,
    background: "#2e89ff",
    color: "#fff",
    borderRadius: "6px",
  };

  return (
    <div
      style={{
        background: "#f0f4ff",
        padding: "12px 20px",
        display: "flex",
        gap: "15px",
        alignItems: "center",
        borderBottom: "1px solid #ddd",
      }}
    >
      <NavLink
        to="/dashboard"
        style={({ isActive }) => (isActive ? activeStyle : linkStyle)}
      >
        Dashboard
      </NavLink>

      <NavLink
        to="/import"
        style={({ isActive }) => (isActive ? activeStyle : linkStyle)}
      >
        Nhập hàng
      </NavLink>

      <NavLink
        to="/export"
        style={({ isActive }) => (isActive ? activeStyle : linkStyle)}
      >
        Xuất hàng
      </NavLink>

      <NavLink
        to="/inventory"
        style={({ isActive }) => (isActive ? activeStyle : linkStyle)}
      >
        Tồn kho
      </NavLink>

      <NavLink
        to="/products"
        style={({ isActive }) => (isActive ? activeStyle : linkStyle)}
      >
        Sản phẩm
      </NavLink>

      <div style={{ flexGrow: 1 }}></div>

      <button
        onClick={handleLogout}
        style={{
          background: "#ff4d4d",
          color: "#fff",
          border: "none",
          padding: "8px 14px",
          borderRadius: "6px",
          cursor: "pointer",
        }}
      >
        Đăng xuất
      </button>
    </div>
  );
}
