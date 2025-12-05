import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function LoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = () => {
    if (username === "admin" && password === "123456") {
      localStorage.setItem("loggedIn", "true");
      navigate("/"); // chuyển về trang Dashboard
    } else {
      alert("Sai username hoặc password!");
    }
  };

  return (
    <div style={wrapper}>
      <div style={box}>
        <h2 style={{ marginBottom: "20px" }}>🔐 Đăng nhập</h2>

        <input
          style={input}
          type="text"
          placeholder="Username: admin"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        <input
          style={input}
          type="password"
          placeholder="Password: 123456"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button style={btn} onClick={handleLogin}>
          Đăng nhập
        </button>
      </div>
    </div>
  );
}

/* CSS */
const wrapper: React.CSSProperties = {
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  height: "100vh",
  background: "#f5f5f5",
};

const box: React.CSSProperties = {
  background: "#fff",
  padding: "30px",
  borderRadius: "12px",
  boxShadow: "0px 2px 10px rgba(0,0,0,0.1)",
  width: "320px",
  textAlign: "center",
};

const input: React.CSSProperties = {
  width: "100%",
  padding: "12px",
  marginBottom: "12px",
  borderRadius: "8px",
  border: "1px solid #ccc",
};

const btn: React.CSSProperties = {
  width: "100%",
  padding: "12px",
  background: "#2e89ff",
  color: "#fff",
  border: "none",
  borderRadius: "8px",
  cursor: "pointer",
  fontWeight: 600,
};
