import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";

export default function Layout() {
  return (
    <div
      style={{
        background: "#fafafa",
        minHeight: "100vh",
      }}
    >
      <Navbar />

      <div
        style={{
          maxWidth: "1100px",
          margin: "20px auto",
          background: "#fff",
          padding: "20px",
          borderRadius: "10px",
          boxShadow: "0 2px 6px rgba(0,0,0,0.05)",
        }}
      >
        <Outlet />
      </div>
    </div>
  );
}
