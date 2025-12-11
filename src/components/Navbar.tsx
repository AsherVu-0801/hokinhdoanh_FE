import { NavLink, useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("loggedIn");
    navigate("/login");
  };

  return (
    <header className="navbar">
      <div className="nav-inner">
        <div className="nav-brand" onClick={() => navigate("/")}>
          <span className="nav-logo">📱</span>
          <span className="nav-title">Hộ Kinh Doanh</span>
        </div>

        <nav className="nav-links">
          <NavLink to="/" end className="nav-link">
            Dashboard
          </NavLink>
          <NavLink to="/import" className="nav-link">
            Nhập hàng
          </NavLink>
          <NavLink to="/export" className="nav-link">
            Xuất hàng
          </NavLink>
          <NavLink to="/inventory" className="nav-link">
            Tồn kho
          </NavLink>
          <NavLink to="/products" className="nav-link">
            Sản phẩm
          </NavLink>
        </nav>

        <button className="nav-logout" onClick={handleLogout}>
          Đăng xuất
        </button>
      </div>
    </header>
  );
}
