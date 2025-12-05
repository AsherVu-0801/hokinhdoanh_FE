/**
 * Frontend API Configuration
 * Định nghĩa các cấu hình chính cho Frontend kết nối với Backend
 */

export const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || "http://localhost:4000";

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

  // Auth
  LOGIN: "/api/auth/login",
  LOGOUT: "/api/auth/logout",
};
