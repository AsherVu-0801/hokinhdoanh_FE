import { useEffect, useState } from "react";
import axios from "axios";
import { API_CONFIG, API_ENDPOINTS } from "../config/config.ts";

const api = axios.create(API_CONFIG);

interface DashboardSummary {
  todayRevenue?: number;
  yesterdayRevenue?: number;
  ordersToday?: number;
  totalProducts?: number;
  lowStockCount?: number;
}

export default function Dashboard() {
  const [summary, setSummary] = useState<DashboardSummary>({});
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        // Nếu BE trả khác shape thì chỉ là số bị undefined, không crash
        const res = await api.get<DashboardSummary>(API_ENDPOINTS.DASHBOARD);
        setSummary(res.data);
      } catch (err) {
        console.error("Lỗi load dashboard:", err);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const todayRevenue = summary.todayRevenue ?? 0;
  const yesterdayRevenue = summary.yesterdayRevenue ?? 0;
  const ordersToday = summary.ordersToday ?? 0;
  const totalProducts = summary.totalProducts ?? 0;
  const lowStockCount = summary.lowStockCount ?? 0;

  const diff =
    yesterdayRevenue > 0
      ? ((todayRevenue - yesterdayRevenue) / yesterdayRevenue) * 100
      : 0;

  const diffLabel =
    diff === 0
      ? "Không đổi so với hôm qua"
      : diff > 0
      ? `+${diff.toFixed(1)}% so với hôm qua`
      : `${diff.toFixed(1)}% so với hôm qua`;

  return (
    <div className="page">
      {/* HERO */}
      <section className="hero">
        <div className="hero-bg" />
        <div className="hero-content">
          <h1>Cửa hàng điện thoại Hộ Kinh Doanh</h1>
          <p>
            Theo dõi doanh thu, đơn hàng và tồn kho của tất cả model chỉ trong
            một màn hình.
          </p>

          <div className="hero-search">
            <input
              placeholder="Tìm model: iPhone 15 Pro Max, Galaxy A55, Oppo Reno..."
            />
            <button>Tìm kiếm</button>
          </div>

          <div className="hero-tags">
            <button className="hero-chip">iphone 15 pro max</button>
            <button className="hero-chip">galaxy a55</button>
            <button className="hero-chip">oppo reno 11</button>
          </div>
        </div>
      </section>

      {/* SUMMARY CARDS */}
      <section className="summary-grid">
        <div className="summary-card">
          <div className="summary-label">Doanh thu hôm nay</div>
          <div className="summary-value">
            {todayRevenue.toLocaleString("vi-VN")}₫
          </div>
          <div className="summary-sub">{diffLabel}</div>
        </div>

        <div className="summary-card">
          <div className="summary-label">Đơn hàng hôm nay</div>
          <div className="summary-value">{ordersToday}</div>
          <div className="summary-sub">Số lượng máy đã bán</div>
        </div>

        <div className="summary-card">
          <div className="summary-label">Sản phẩm đang kinh doanh</div>
          <div className="summary-value">{totalProducts}</div>
          <div className="summary-sub">Tổng số model điện thoại</div>
        </div>

        <div className="summary-card">
          <div className="summary-label">Model sắp hết hàng</div>
          <div className="summary-value">{lowStockCount}</div>
          <div className="summary-sub">Cần nhập thêm trong hôm nay</div>
        </div>
      </section>

      {/* LOWER GRID: CHART PLACEHOLDER + ACTIVITY */}
      <section className="dashboard-grid">
        <div className="panel">
          <div className="panel-header">
            <h2>Biểu đồ doanh thu (demo)</h2>
            <span className="pill">Hôm nay</span>
          </div>
          <div className="chart-placeholder">
            <div className="chart-line" />
            <div className="chart-line chart-line-2" />
            <div className="chart-line chart-line-3" />
            <p>Chưa cắm thư viện chart – dùng layout này để sau nối dữ liệu.</p>
          </div>
        </div>

        <div className="panel">
          <div className="panel-header">
            <h2>Hoạt động gần đây</h2>
          </div>
          <ul className="activity-list">
            <li>
              <span className="dot dot-green" />
              Bán 1 máy iPhone 15 Pro Max cho khách lẻ
              <span className="activity-time">3 phút trước</span>
            </li>
            <li>
              <span className="dot dot-blue" />
              Nhập 10 máy Samsung Galaxy A55 từ nhà cung cấp Minh Tâm
              <span className="activity-time">25 phút trước</span>
            </li>
            <li>
              <span className="dot dot-orange" />
              Thêm model mới: Oppo Reno 11
              <span className="activity-time">1 giờ trước</span>
            </li>
          </ul>
        </div>
      </section>

      {loading && <div className="page-loading">Đang tải dữ liệu...</div>}
    </div>
  );
}
