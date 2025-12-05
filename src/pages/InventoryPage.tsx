import { useEffect, useState } from "react";
import { getInventory } from "../api/api";
import * as XLSX from "xlsx"; // <-- thêm thư viện

type InventoryItem = {
  productid: number;
  name: string;
  stock: number;
};

export default function InventoryPage() {
  const [items, setItems] = useState<InventoryItem[]>([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [sort, setSort] = useState<"asc" | "desc" | "none">("none");
  const [selectedItem, setSelectedItem] = useState<InventoryItem | null>(null);

  useEffect(() => {
    getInventory().then((data) => setItems(data));
  }, []);

  /* ========================== FILTER ========================== */
  const filtered = items
    .filter((i) => i.name.toLowerCase().includes(search.toLowerCase()))
    .filter((i) => {
      if (filter === "low") return i.stock < 10;
      if (filter === "ok") return i.stock >= 10;
      return true;
    });

  /* ========================== SORT ========================== */
  const sorted = [...filtered].sort((a, b) => {
    if (sort === "asc") return a.stock - b.stock;
    if (sort === "desc") return b.stock - a.stock;
    return 0;
  });

  /* ========================== EXPORT EXCEL ========================== */

  const exportToExcel = () => {
    const dataToExport = sorted.map((i) => ({
      ID: i.productid,
      "Tên sản phẩm": i.name,
      "Tồn kho": i.stock,
      "Trạng thái": i.stock < 10 ? "Sắp hết" : "Ổn",
    }));

    const worksheet = XLSX.utils.json_to_sheet(dataToExport);
    const workbook = XLSX.utils.book_new();

    XLSX.utils.book_append_sheet(workbook, worksheet, "Tồn kho");

    XLSX.writeFile(workbook, "TonKho.xlsx");
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>📦 Tồn kho</h2>

      {/* NÚT XUẤT EXCEL */}
      <button onClick={exportToExcel} style={exportBtn}>
        📤 Xuất Excel
      </button>

      {/* SEARCH + FILTER + SORT */}
      <div style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
        <input
          type="text"
          placeholder="Tìm tên sản phẩm..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={searchBox}
        />

        <select value={filter} onChange={(e) => setFilter(e.target.value)} style={dropdown}>
          <option value="all">Tất cả</option>
          <option value="low">Sắp hết (&lt;10)</option>
          <option value="ok">Ổn (&ge;10)</option>
        </select>

        <select value={sort} onChange={(e) => setSort(e.target.value as any)} style={dropdown}>
          <option value="none">Không sắp xếp</option>
          <option value="asc">Tồn kho tăng dần</option>
          <option value="desc">Tồn kho giảm dần</option>
        </select>
      </div>

      {/* TABLE */}
      <table style={tableStyle}>
        <thead>
          <tr>
            <th>Sản phẩm</th>
            <th>Tồn kho</th>
            <th>Trạng thái</th>
          </tr>
        </thead>

        <tbody>
          {sorted.map((i) => (
            <tr key={i.productid} style={rowStyle(i.stock)} onClick={() => setSelectedItem(i)}>
              <td>{i.name}</td>
              <td>{i.stock}</td>
              <td>{i.stock < 10 ? "❗ Sắp hết" : "✔ Ổn"}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {sorted.length === 0 && <p>Không tìm thấy sản phẩm.</p>}

      {/* MODAL DETAIL */}
      {selectedItem && (
        <div style={modalOverlay} onClick={() => setSelectedItem(null)}>
          <div style={modalBox} onClick={(e) => e.stopPropagation()}>
            <h3>📌 Chi tiết sản phẩm</h3>
            <p><b>Tên:</b> {selectedItem.name}</p>
            <p><b>Tồn kho:</b> {selectedItem.stock}</p>
            <p><b>Trạng thái:</b> {selectedItem.stock < 10 ? "❗ Sắp hết" : "✔ Ổn"}</p>

            <button style={closeBtn} onClick={() => setSelectedItem(null)}>Đóng</button>
          </div>
        </div>
      )}
    </div>
  );
}

/* ========================== CSS ========================== */

const exportBtn: React.CSSProperties = {
  padding: "10px 15px",
  background: "#2e89ff",
  color: "#fff",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer",
  marginBottom: "15px",
  fontWeight: "bold",
};

const searchBox: React.CSSProperties = {
  padding: "10px",
  width: "250px",
  borderRadius: "6px",
  border: "1px solid #ccc",
};

const dropdown: React.CSSProperties = {
  padding: "10px",
  borderRadius: "6px",
  border: "1px solid #ccc",
};

const tableStyle: React.CSSProperties = {
  width: "100%",
  background: "#fff",
  borderCollapse: "collapse",
  boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
};

const rowStyle = (stock: number): React.CSSProperties => ({
  background: stock < 10 ? "#ffecec" : "#f8f8f8",
  color: stock < 10 ? "#b50000" : "#333",
  cursor: "pointer",
});

const modalOverlay: React.CSSProperties = {
  position: "fixed",
  top: 0,
  left: 0,
  width: "100vw",
  height: "100vh",
  background: "rgba(0,0,0,0.5)",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
};

const modalBox: React.CSSProperties = {
  background: "#fff",
  padding: "20px",
  width: "300px",
  borderRadius: "10px",
  textAlign: "center",
};

const closeBtn: React.CSSProperties = {
  padding: "10px 15px",
  background: "#444",
  color: "#fff",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer",
  marginTop: "15px",
};
