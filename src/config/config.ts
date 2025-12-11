/**
 * Frontend API Configuration
 * Định nghĩa các cấu hình chính cho Frontend kết nối với Backend
 */

// ✅ Dùng import.meta.env + prefix VITE_ (chuẩn Vite)
export const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "https://hokinhdoanh-be.onrender.com/";

// Cấu hình chung cho axios
export const API_CONFIG = {
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
};

// API Endpoints
export const API_ENDPOINTS = {
  // Reports
  DASHBOARD: "/api/reports/dashboard",
  REVENUE: "/api/reports/revenue",

  // Transactions
  TRANSACTIONS: "/api/transactions",
  INVENTORY: "/api/transactions/inventory",
  IMPORT: "/api/transactions?type=IMPORT",
  EXPORT: "/api/transactions?type=EXPORT",

  // Products
  PRODUCTS: "/api/products",

  // Auth
  LOGIN: "/api/auth/login",
  LOGOUT: "/api/auth/logout",
};
