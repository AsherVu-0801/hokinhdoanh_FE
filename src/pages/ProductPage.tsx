import { useEffect, useState } from "react";

type Product = {
  id: number;
  name: string;
  // cho phép API trả thêm field mà FE không dùng
  [key: string]: any;
};

export default function ProductPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [name, setName] = useState("");
  const [editId, setEditId] = useState<number | null>(null);

  /* ================= FETCH PRODUCTS ================= */
  const loadProducts = async () => {
    const res = await fetch("http://localhost:4000/products");
    const data = await res.json();

    // SORT A → Z
    const sorted = data.sort((a: Product, b: Product) =>
      a.name.localeCompare(b.name)
    );

    setProducts(sorted);
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/exhaustive-deps
 
    void loadProducts();
  }, []);

  /* ================= ADD PRODUCT ================= */
  const handleAdd = async () => {
    if (!name.trim()) return alert("Tên sản phẩm không được trống");

    const res = await fetch("http://localhost:4000/products", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name }),
    });

    const newItem = await res.json();

    // SORT lại sau khi thêm
    setProducts((prev) =>
      [...prev, newItem].sort((a, b) => a.name.localeCompare(b.name))
    );

    setName("");
  };

  /* ================= UPDATE PRODUCT ================= */
  const handleUpdate = async () => {
    if (!name.trim() || editId === null) return;

    const res = await fetch(`http://localhost:4000/products/${editId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name }),
    });

    const updated = await res.json();

    setProducts((prev) =>
      prev
        .map((p) => (p.id === editId ? updated : p))
        .sort((a, b) => a.name.localeCompare(b.name))
    );

    setEditId(null);
    setName("");
  };

  /* ================= DELETE PRODUCT ================= */
  const handleDelete = async (id: number) => {
    if (!confirm("Bạn có chắc muốn xoá sản phẩm này?")) return;

    await fetch(`http://localhost:4000/products/${id}`, {
      method: "DELETE",
    });

    // SORT lại sau xoá
    setProducts((prev) =>
      prev.filter((p) => p.id !== id).sort((a, b) => a.name.localeCompare(b.name))
    );
  };

  /* ================= EDIT MODE ================= */
  const startEdit = (item: Product) => {
    setEditId(item.id);
    setName(item.name);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>🛒 Quản lý sản phẩm</h2>

      {/* FORM ADD/EDIT */}
      <div style={formBox}>
        <h3>{editId ? "✏ Sửa sản phẩm" : "➕ Thêm sản phẩm"}</h3>

        <input
          type="text"
          placeholder="Tên sản phẩm"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={inputStyle}
        />

        {editId ? (
          <>
            <button style={btnPrimary} onClick={handleUpdate}>✔ Lưu</button>
            <button
              style={btnCancel}
              onClick={() => {
                setEditId(null);
                setName("");
              }}
            >
              ✖ Huỷ
            </button>
          </>
        ) : (
          <button style={btnPrimary} onClick={handleAdd}>
            ✔ Thêm
          </button>
        )}
      </div>

      {/* PRODUCT TABLE */}
      <table style={tableStyle}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Tên sản phẩm</th>
            <th>Hành động</th>
          </tr>
        </thead>

        <tbody>
          {products.map((p) => (
            <tr key={p.id}>
              <td>{p.id}</td>
              <td>{p.name}</td>
              <td>
                <button style={btnSmall} onClick={() => startEdit(p)}>✏ Sửa</button>
                <button style={btnDanger} onClick={() => handleDelete(p.id)}>🗑 Xoá</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {products.length === 0 && <p>Chưa có sản phẩm.</p>}
    </div>
  );
}

/* CSS */
const formBox: React.CSSProperties = {
  width: "300px",
  background: "#f5f5f5",
  padding: "15px",
  borderRadius: "10px",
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

const btnPrimary: React.CSSProperties = {
  width: "100%",
  padding: "10px",
  background: "#2e89ff",
  color: "#fff",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer",
  marginBottom: "8px",
};

const btnCancel: React.CSSProperties = {
  width: "100%",
  padding: "10px",
  background: "#999",
  color: "#fff",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer",
};

const btnSmall: React.CSSProperties = {
  padding: "5px 10px",
  marginRight: "5px",
  background: "#ffc107",
  border: "none",
  borderRadius: "5px",
  cursor: "pointer",
};

const btnDanger: React.CSSProperties = {
  padding: "5px 10px",
  background: "#ff4d4d",
  color: "#fff",
  border: "none",
  borderRadius: "5px",
  cursor: "pointer",
};

const tableStyle: React.CSSProperties = {
  width: "100%",
  background: "#fff",
  marginTop: "10px",
  borderCollapse: "collapse",
  boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
};
