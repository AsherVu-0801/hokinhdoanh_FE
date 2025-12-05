import { BrowserRouter, Routes, Route } from "react-router-dom";
import RequireAuth from "./components/RequireAuth";

import Dashboard from "./pages/Dashboard";
import ImportPage from "./pages/ImportPage";
import ExportPage from "./pages/ExportPage";
import InventoryPage from "./pages/InventoryPage";
import ProductPage from "./pages/ProductPage";
import LoginPage from "./pages/LoginPage";
import Layout from "./components/Layout";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* PUBLIC ROUTE */}
        <Route path="/login" element={<LoginPage />} />

        {/* PROTECTED ROUTES */}
        <Route
          path="/"
          element={
            <RequireAuth>
              <Layout />
            </RequireAuth>
          }
        >
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="import" element={<ImportPage />} />
          <Route path="export" element={<ExportPage />} />
          <Route path="inventory" element={<InventoryPage />} />
          <Route path="products" element={<ProductPage />} />
        </Route>

      </Routes>
    </BrowserRouter>
  );
}
