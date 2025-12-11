import { useEffect, useMemo, useState } from "react";
import axios from "axios";
import * as XLSX from "xlsx";
import { API_CONFIG, API_ENDPOINTS } from "../config/config.ts";

const api = axios.create(API_CONFIG);

interface Product {
  id: string;
  name: string;
  price?: number;
}

interface ImportRecord {
  id: string;
  productId: string;
  productName: string;
  quantity: number;
  totalPrice: number;
  createdAt: string;
}

interface ExcelRow {
  ProductName?: string;
  Quantity?: number;
  Price?: number;
}

export default function ImportPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [imports, setImports] = useState<ImportRecord[]>([]);
  const [selectedProductId, setSelectedProductId] = useState("");
  const [quantity, setQuantity] = useState<number>(1);
  const [loading, setLoading] = useState(false);
  const [excelLoading, setExcelLoading] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [pRes, iRes] = await Promise.all([
          api.get<Product[]>(API_ENDPOINTS.PRODUCTS),
          api.get<ImportRecord[]>(API_ENDPOINTS.IMPORT),
        ]);
        setProducts(pRes.data);
        setImports(iRes.data);
      } catch (err) {
        console.error("Lỗi khi load data nhập hàng:", err);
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

  const totalImportedQty = imports.reduce((sum, i) => sum + i.quantity, 0);
  const totalImportedValue = imports.reduce(
    (sum, i) => sum + i.totalPrice,
    0
  );

  const handleImport = async () => {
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
      type: "IMPORT",
    };

    setLoading(true);
    try {
      const res = await api.post<ImportRecord>(API_ENDPOINTS.IMPORT, payload);
      setImports((prev) => [res.data, ...prev]);
    } catch (err) {
      console.error("Lỗi khi tạo phiếu nhập:", err);
      alert("Nhập hàng thất bại (check backend).");
    } finally {
      setLoading(false);
    }
  };

  const handleExcelFileChange = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setExcelLoading(true);

    try {
      const data = await file.arrayBuffer();
      const workbook = XLSX.read(data, { type: "array" });
      const sheetName = workbook.SheetNames[0];
      const worksheet = workbook.Sheets[sheetName];

      const rows = XLSX.utils.sheet_to_json<ExcelRow>(worksheet, {
        defval: "",
      });

      const unmatched: string[] = [];
      const createdRecords: ImportRecord[] = [];

      for (const row of rows) {
        const name = (row.ProductName || "").toString().trim();
        const qty = Number(row.Quantity || 0);

        if (!name || !qty || Number.isNaN(qty) || qty <= 0) continue;

        const product = products.find(
          (p) => p.name.trim().toLowerCase() === name.toLowerCase()
        );

        if (!product) {
          unmatched.push(name);
          continue;
        }

        const payload = {
          productId: product.id,
          quantity: qty,
          type: "IMPORT",
        };

        try {
          const res = await api.post<ImportRecord>(
            API_ENDPOINTS.IMPORT,
            payload
          );
          createdRecords.push(res.data);
        } catch (err) {
          console.error("Lỗi khi import Excel:", name, err);
          unmatched.push(name + " (lỗi API)");
        }
      }

      if (createdRecords.length > 0) {
        setImports((prev) => [...createdRecords, ...prev]);
      }

      let msg = `Đã tạo ${createdRecords.length} phiếu nhập từ Excel.`;
      if (unmatched.length > 0) {
        msg += `\nKhông xử lý được ${unmatched.length} dòng:\n- ${unmatched
          .slice(0, 10)
          .join("\n- ")}${unmatched.length > 10 ? "\n..." : ""}`;
      }
      alert(msg);
    } catch (err) {
      console.error("Lỗi khi đọc file Excel:", err);
      alert("Không đọc được file Excel. Kiểm tra lại định dạng.");
    } finally {
      setExcelLoading(false);
      e.target.value = "";
    }
  };

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h1>Nhập hàng</h1>
          <p>Thêm phiếu nhập cho cửa hàng điện thoại.</p>
        </div>
        <div className="page-header-metrics">
          <div className="metric-pill">
            <span>Tổng số lượng nhập</span>
            <strong>{totalImportedQty}</strong>
          </div>
          <div className="metric-pill">
            <span>Tổng giá trị nhập</span>
            <strong>{totalImportedValue.toLocaleString("vi-VN")}₫</strong>
          </div>
        </div>
      </div>

      <div className="page-split">
        {/* Form + Excel */}
        <div className="panel import-form">
          <h2 className="panel-header-title">Tạo phiếu nhập</h2>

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
            onClick={handleImport}
            disabled={loading}
          >
            {loading ? "Đang lưu..." : "Nhập hàng"}
          </button>

          <div className="excel-import">
            <div className="excel-title">Hoặc nhập hàng từ file Excel</div>
            <p className="excel-hint">
              File cần có cột <b>ProductName</b>, <b>Quantity</b>, (tuỳ chọn{" "}
              <b>Price</b>). Tên sản phẩm phải trùng danh mục ở trang Sản phẩm.
            </p>
            <label className="excel-upload-btn">
              {excelLoading ? "Đang xử lý..." : "📥 Chọn file Excel"}
              <input
                type="file"
                accept=".xlsx,.xls"
                hidden
                onChange={handleExcelFileChange}
              />
            </label>
          </div>
        </div>

        {/* History */}
        <div className="panel history-panel">
          <div className="panel-header">
            <h2>Lịch sử nhập hàng</h2>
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
                {imports.length === 0 ? (
                  <tr>
                    <td colSpan={4}>Chưa có lịch sử nhập hàng.</td>
                  </tr>
                ) : (
                  imports.map((h) => (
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
