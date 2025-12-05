import { useEffect, useState } from "react";
import { getExportData } from "../api/api";

type ExportItem = {
  id: number;
  productname: string;
  quantity: number;
  totalamount: number;
};

export default function ExportPage() {
  const [items, setItems] = useState<ExportItem[]>([]);

  useEffect(() => {
    getExportData().then((data) => setItems(data));
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2>📤 Lịch sử bán hàng</h2>

      <table style={tableStyle}>
        <thead>
          <tr>
            <th>Sản phẩm</th>
            <th>Số lượng bán</th>
            <th>Thành tiền</th>
          </tr>
        </thead>

        <tbody>
          {items.map((t) => (
            <tr key={t.id}>
              <td>{t.productname}</td>
              <td>{t.quantity}</td>
              <td>{t.totalamount.toLocaleString()} đ</td>
            </tr>
          ))}
        </tbody>
      </table>

      {items.length === 0 && (
        <p style={{ marginTop: "10px" }}>Không có dữ liệu bán hàng.</p>
      )}
    </div>
  );
}

/* ========================= CSS ========================= */

const tableStyle: React.CSSProperties = {
  width: "100%",
  marginTop: "20px",
  borderCollapse: "collapse",
  background: "#fafafa",
  boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
};
