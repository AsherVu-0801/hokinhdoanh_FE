import { API_BASE_URL, API_ENDPOINTS } from "../config/config";

export async function getDashboard(month: number, year: number) {
  const res = await fetch(
    `${API_BASE_URL}${API_ENDPOINTS.DASHBOARD}?month=${month}&year=${year}`
  );
  return await res.json();
}


export async function getInventory() {
  const res = await fetch(`${API_BASE_URL}${API_ENDPOINTS.INVENTORY}`);
  return await res.json();
}

export async function getImportData() {
  const res = await fetch(`${API_BASE_URL}${API_ENDPOINTS.IMPORT}`);
  return await res.json();
}

export async function getExportData() {
  const res = await fetch(`${API_BASE_URL}${API_ENDPOINTS.EXPORT}`);
  return await res.json();
}
