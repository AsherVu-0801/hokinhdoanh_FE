import { useEffect, useState } from "react";
import { getImportData } from "../api/api";

type ImportItem = {
  id: number;
  productname: string;
  quantity: number;
  totalamount: number;
};

export default function ImportPage() {
  const [items, setItems] = useState<ImportItem[]>([]);
  const [productId, setProductId] = useState<number>(0);
  const [quantity, setQuantity] = useState<number>(1);
  const [costPrice, setCostPrice] = useState<number>(0);
  const [products, setProducts] = useState<any[]>([]);

  // ================= FETCH DATA =================
  useEffect(() => {
    getImportData().then((data) => setItems(data));

    // Fetch danh sách sản phẩm
    fetch("http://localhost:4000/products")
      .then((res) => res.json())
      .then((data) => setProducts(data));
  }, []);

  // ================= HANDLE SUBMIT =================
  const handleImport = async () => {
    if (!productId || quantity <= 0 || costPrice <= 0) {
      alert("Vui lòng nhập đủ thông tin");
      return;
    }

    const payload = {
      productId,
      quantity,
      costPrice,
      date: new Date().toISOString().slice(0, 10),
    };

    const res = await fetch("http://localhost:4000/transactions/import", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    const newItem = await res.json();

    // Thêm vào bảng hiển thị
    setItems((prev) => [...prev, newItem]);

    // Reset form
    setQuantity(1);
    setCostPrice(0);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>📥 Nhập hàng</h2>

      {/* ================= FORM NHẬP HÀNG ================= */}
      <div style={formBox}>
        <h3>Thêm phiếu nhập</h3>

        {/* CHỌN SẢN PHẨM */}
        <select
          value={productId}
          onChange={(e) => setProductId(Number(e.target.value))}
          style={inputStyle}
        >
          <option value={0}>-- Chọn sản phẩm --</option>
          {products.map((p) => (
            <option key={p.id} value={p.id}>
              {p.name}
            </option>
          ))}
        </select>

        {/* SỐ LƯỢNG */}
        <input
          type="number"
          placeholder="Số lượng"
          value={quantity}
          onChange={(e) => setQuantity(Number(e.target.value))}
          style={inputStyle}
        />

        {/* GIÁ NHẬP */}
        <input
          type="number"
          placeholder="Giá nhập"
          value={costPrice}
          onChange={(e) => setCostPrice(Number(e.target.value))}
          style={inputStyle}
        />

        {/* TỔNG TIỀN */}
        <p><b>Thành tiền:</b> {(quantity * costPrice).toLocaleString()} đ</p>

        {/* NÚT SUBMIT */}
        <button onClick={handleImport} style={btnStyle}>
          ✔ Nhập hàng
        </button>
      </div>

      {/* ================= BẢNG LỊCH SỬ NHẬP ================= */}
      <h3 style={{ marginTop: "40px" }}>📄 Lịch sử nhập hàng</h3>

      <table style={tableStyle}>
        <thead>
          <tr>
            <th>Sản phẩm</th>
            <th>SL</th>
            <th>Tổng tiền</th>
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

      {items.length === 0 && <p>Chưa có lịch sử nhập hàng.</p>}
    </div>
  );
}

/* ====================== CSS ====================== */

const formBox: React.CSSProperties = {
  background: "#f7f7f7",
  padding: "15px",
  borderRadius: "10px",
  width: "300px",
  boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
  marginBottom: "20px",
};

const inputStyle: React.CSSProperties = {
  width: "100%",
  padding: "10px",
  marginBottom: "10px",
  borderRadius: "6px",
  border: "1px solid #ccc",
};

const btnStyle: React.CSSProperties = {
  width: "100%",
  padding: "10px",
  background: "#2e89ff",
  color: "#fff",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer",
  fontWeight: "bold",
};

const tableStyle: React.CSSProperties = {
  width: "100%",
  marginTop: "10px",
  borderCollapse: "collapse",
  background: "#fff",
  boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
};
