// src/pages/ProductPage.tsx
import { useEffect, useState } from "react";
import axios from "axios";
import { API_CONFIG, API_ENDPOINTS } from "../config/config.ts";

const api = axios.create(API_CONFIG);

interface Product {
  id: string;
  name: string;
  price?: number;
}

export default function ProductPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [newName, setNewName] = useState("");
  const [newPrice, setNewPrice] = useState<number | "">("");
  const [loading, setLoading] = useState(false);

  // Lấy danh sách sản phẩm từ backend
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await api.get<Product[]>(API_ENDPOINTS.PRODUCTS);
        setProducts(res.data);
      } catch (err) {
        console.error("Lỗi khi load products:", err);
      }
    };

    fetchProducts();
  }, []);

  const handleAdd = async () => {
    if (!newName.trim()) {
      alert("Nhập tên sản phẩm trước đã.");
      return;
    }

    const payload = {
      name: newName.trim(),
      price: typeof newPrice === "number" ? newPrice : undefined,
    };

    setLoading(true);
    try {
      const res = await api.post<Product>(API_ENDPOINTS.PRODUCTS, payload);
      const saved = res.data;

      setProducts((prev) => [saved, ...prev]);
      setNewName("");
      setNewPrice("");
    } catch (err) {
      console.error("Lỗi khi thêm sản phẩm:", err);
      alert("Thêm sản phẩm thất bại (check backend).");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Xoá sản phẩm này?")) return;

    try {
      await api.delete(`${API_ENDPOINTS.PRODUCTS}/${id}`);
      setProducts((prev) => prev.filter((p) => p.id !== id));
    } catch (err) {
      console.error("Lỗi khi xoá sản phẩm:", err);
      alert("Xoá sản phẩm thất bại (check backend).");
    }
  };

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h1>Quản lý sản phẩm</h1>
          <p>Danh sách model điện thoại đang kinh doanh</p>
        </div>
      </div>

      <div className="import-grid">
        {/* Form thêm sản phẩm */}
        <div className="panel import-form">
          <h2 className="panel-header-title">➕ Thêm sản phẩm</h2>

          <label className="form-label">
            Tên sản phẩm
            <input
              className="form-input"
              type="text"
              placeholder="Ví dụ: iPhone 11"
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
            />
          </label>

          <label className="form-label">
            Giá (tuỳ chọn)
            <input
              className="form-input"
              type="number"
              min={0}
              placeholder="Ví dụ: 12000000"
              value={newPrice}
              onChange={(e) =>
                setNewPrice(
                  e.target.value === "" ? "" : Number(e.target.value)
                )
              }
            />
          </label>

          <button
            className="primary-btn"
            onClick={handleAdd}
            disabled={loading}
          >
            {loading ? "Đang lưu..." : "✓ Thêm"}
          </button>
        </div>

        {/* Bảng sản phẩm */}
        <div className="panel">
          <div className="panel-header">
            <h2>Danh sách sản phẩm</h2>
          </div>

          <table className="panel-table">
            <thead>
              <tr>
                <th style={{ width: "120px" }}>ID</th>
                <th>Tên sản phẩm</th>
                <th>Giá</th>
                <th style={{ width: "120px" }}>Hành động</th>
              </tr>
            </thead>
            <tbody>
              {products.length === 0 ? (
                <tr>
                  <td colSpan={4}>Chưa có sản phẩm.</td>
                </tr>
              ) : (
                products.map((p) => (
                  <tr key={p.id}>
                    <td>{p.id}</td>
                    <td>{p.name}</td>
                    <td>
                      {p.price
                        ? p.price.toLocaleString("vi-VN") + "₫"
                        : "-"}
                    </td>
                    <td>
                      <button
                        className="text-btn danger"
                        onClick={() => handleDelete(p.id)}
                      >
                        Xoá
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
