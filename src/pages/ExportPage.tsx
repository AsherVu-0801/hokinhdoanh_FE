import { useEffect, useMemo, useState } from "react";
import axios from "axios";
import { API_CONFIG, API_ENDPOINTS } from "../config/config.ts";

const api = axios.create(API_CONFIG);

interface Product {
  id: string;
  name: string;
  price?: number;
}

interface ExportRecord {
  id: string;
  productId: string;
  productName: string;
  quantity: number;
  totalPrice: number;
  createdAt: string;
}

export default function ExportPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [exports, setExports] = useState<ExportRecord[]>([]);
  const [selectedProductId, setSelectedProductId] = useState("");
  const [quantity, setQuantity] = useState<number>(1);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [pRes, eRes] = await Promise.all([
          api.get<Product[]>(API_ENDPOINTS.PRODUCTS),
          api.get<ExportRecord[]>(API_ENDPOINTS.EXPORT),
        ]);
        setProducts(pRes.data);
        setExports(eRes.data);
      } catch (err) {
        console.error("Lỗi khi load data xuất hàng:", err);
      }
    };

    fetchData();
  }, []);

  const selectedProduct = useMemo(
    () => products.find((p) => p.id === selectedProductId) || null,
    [products, selectedProductId]
  );

  const totalPrice =
    selectedProduct && selectedProduct.price
      ? quantity * selectedProduct.price
      : 0;

  const totalExportQty = exports.reduce((sum, i) => sum + i.quantity, 0);
  const totalExportValue = exports.reduce(
    (sum, i) => sum + i.totalPrice,
    0
  );

  const handleExport = async () => {
    if (!selectedProductId) {
      alert("Chọn sản phẩm trước đã.");
      return;
    }
    if (!quantity || quantity <= 0) {
      alert("Số lượng phải > 0.");
      return;
    }

    const payload = {
      productId: selectedProductId,
      quantity,
      type: "EXPORT",
    };

    setLoading(true);
    try {
      const res = await api.post<ExportRecord>(API_ENDPOINTS.EXPORT, payload);
      setExports((prev) => [res.data, ...prev]);
    } catch (err) {
      console.error("Lỗi khi tạo phiếu xuất:", err);
      alert("Xuất hàng thất bại (check backend).");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h1>Xuất hàng</h1>
          <p>Bán máy / xuất kho cho khách.</p>
        </div>
        <div className="page-header-metrics">
          <div className="metric-pill">
            <span>Tổng số lượng xuất</span>
            <strong>{totalExportQty}</strong>
          </div>
          <div className="metric-pill">
            <span>Tổng giá trị xuất</span>
            <strong>{totalExportValue.toLocaleString("vi-VN")}₫</strong>
          </div>
        </div>
      </div>

      <div className="page-split">
        {/* Form */}
        <div className="panel import-form">
          <h2 className="panel-header-title">Tạo phiếu xuất</h2>

          <label className="form-label">
            Sản phẩm
            <select
              className="form-select"
              value={selectedProductId}
              onChange={(e) => setSelectedProductId(e.target.value)}
            >
              <option value="">-- Chọn sản phẩm --</option>
              {products.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name}
                </option>
              ))}
            </select>
          </label>

          <label className="form-label">
            Số lượng
            <input
              className="form-input"
              type="number"
              min={1}
              value={quantity}
              onChange={(e) => setQuantity(Number(e.target.value))}
            />
          </label>

          <div className="import-total">
            Thành tiền (ước tính):{" "}
            <strong>{totalPrice.toLocaleString("vi-VN")}₫</strong>
          </div>

          <button
            className="primary-btn"
            onClick={handleExport}
            disabled={loading}
          >
            {loading ? "Đang lưu..." : "Xuất hàng"}
          </button>
        </div>

        {/* History */}
        <div className="panel history-panel">
          <div className="panel-header">
            <h2>Lịch sử xuất hàng</h2>
          </div>
          <div className="history-table-wrapper">
            <table className="panel-table">
              <thead>
                <tr>
                  <th>Thời gian</th>
                  <th>Sản phẩm</th>
                  <th>SL</th>
                  <th>Thành tiền</th>
                </tr>
              </thead>
              <tbody>
                {exports.length === 0 ? (
                  <tr>
                    <td colSpan={4}>Chưa có lịch sử xuất hàng.</td>
                  </tr>
                ) : (
                  exports.map((h) => (
                    <tr key={h.id}>
                      <td>
                        {new Date(h.createdAt).toLocaleTimeString("vi-VN", {
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </td>
                      <td>{h.productName}</td>
                      <td>{h.quantity}</td>
                      <td>{h.totalPrice.toLocaleString("vi-VN")}₫</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
