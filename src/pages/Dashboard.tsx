import { useEffect, useState } from "react";
import { getDashboard } from "../api/api";

type TopProduct = {
  productid: number;
  name: string;
  total_export: number;
};

type DashboardData = {
  total_import: number;
  total_export: number;
  gross_profit: number;
  net_profit: number;
  top_products: TopProduct[];
};

export default function Dashboard() {
  const [data, setData] = useState<DashboardData | null>(null);

  useEffect(() => {
    getDashboard(12, 2024).then((d) => setData(d));
  }, []);

  if (!data) return <p>Đang tải dữ liệu...</p>;

  return (
    <div style={{ padding: "20px" }}>
      <h2>📊 Dashboard tổng quan</h2>

      {/* ===================== SUMMARY BOXES ===================== */}
      <div style={{
        display: "flex",
        gap: "20px",
        marginTop: "20px"
      }}>
        <div style={boxStyle}>
          <h3>💰 Tổng nhập</h3>
          <p>{data.total_import.toLocaleString()} đ</p>
        </div>

        <div style={boxStyle}>
          <h3>📦 Tổng bán</h3>
          <p>{data.total_export.toLocaleString()} đ</p>
        </div>

        <div style={boxStyle}>
          <h3>📈 Lợi nhuận gộp</h3>
          <p>{data.gross_profit.toLocaleString()} đ</p>
        </div>

        <div style={boxStyle}>
          <h3>💹 Lợi nhuận ròng</h3>
          <p>{data.net_profit.toLocaleString()} đ</p>
        </div>
      </div>

      {/* ===================== TOP PRODUCTS ===================== */}
      <h3 style={{ marginTop: "40px" }}>🔥 Sản phẩm bán chạy</h3>

      <table style={tableStyle}>
        <thead>
          <tr>
            <th>Tên sản phẩm</th>
            <th>SL bán ra</th>
          </tr>
        </thead>
        <tbody>
          {data.top_products.map((item) => (
            <tr key={item.productid}>
              <td>{item.name}</td>
              <td>{item.total_export}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/* ========================= CSS ========================= */

const boxStyle: React.CSSProperties = {
  flex: 1,
  background: "#f5f5f5",
  padding: "15px",
  borderRadius: "10px",
  textAlign: "center",
  boxShadow: "0 2px 5px rgba(0,0,0,0.1)"
};

const tableStyle: React.CSSProperties = {
  width: "100%",
  marginTop: "10px",
  borderCollapse: "collapse",
};

