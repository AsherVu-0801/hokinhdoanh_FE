import { useEffect, useState } from "react";
import axios from "axios";
import { API_CONFIG, API_ENDPOINTS } from "../config/config.ts";

const api = axios.create(API_CONFIG);

interface InventoryRow {
  productId: string;
  productName: string;
  price?: number;
  imported: number;
  exported: number;
  stock: number;
}

export default function InventoryPage() {
  const [rows, setRows] = useState<InventoryRow[]>([]);

  useEffect(() => {
    const fetchInventory = async () => {
      try {
        const res = await api.get<InventoryRow[]>(API_ENDPOINTS.INVENTORY);
        setRows(res.data);
      } catch (err) {
        console.error("Lỗi load tồn kho:", err);
      }
    };

    fetchInventory();
  }, []);

  const totalStock = rows.reduce((sum, r) => sum + r.stock, 0);

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h1>Tồn kho</h1>
          <p>Theo dõi số lượng máy còn lại theo từng model.</p>
        </div>
        <div className="page-header-metrics">
          <div className="metric-pill">
            <span>Tổng số máy còn trong kho</span>
            <strong>{totalStock}</strong>
          </div>
        </div>
      </div>

      <div className="panel">
        <div className="panel-header">
          <h2>Tổng hợp tồn kho theo model</h2>
        </div>

        <table className="panel-table">
          <thead>
            <tr>
              <th>Model</th>
              <th>Giá</th>
              <th>Đã nhập</th>
              <th>Đã xuất</th>
              <th>Tồn</th>
              <th>Trạng thái</th>
            </tr>
          </thead>
          <tbody>
            {rows.length === 0 ? (
              <tr>
                <td colSpan={6}>Chưa có dữ liệu tồn kho.</td>
              </tr>
            ) : (
              rows.map((r) => {
                let status = "Còn hàng";
                let badgeClass = "badge-green";

                if (r.stock <= 0) {
                  status = "Hết hàng";
                  badgeClass = "badge-red";
                } else if (r.stock <= 3) {
                  status = "Sắp hết";
                  badgeClass = "badge-orange";
                }

                return (
                  <tr key={r.productId}>
                    <td>{r.productName}</td>
                    <td>
                      {r.price
                        ? r.price.toLocaleString("vi-VN") + "₫"
                        : "-"}
                    </td>
                    <td>{r.imported}</td>
                    <td>{r.exported}</td>
                    <td>{r.stock}</td>
                    <td>
                      <span className={`badge ${badgeClass}`}>{status}</span>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
