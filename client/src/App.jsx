import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import { AuthProvider } from "./context/AuthContext";
import ThemeContext from "./context/ThemeContext";
import HouseholdContext from "./context/HouseholdContext";
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";
import ForgotPassword from "./pages/auth/ForgotPassword";
import Dashboard from "./pages/Dashboard";
import Expenses from "./pages/Expenses";
import Inventory from "./pages/Inventory";
import AddGrocery from "./pages/AddGrocery";
import EditGrocery from "./pages/EditGrocery";
import ProductDetails from "./pages/ProductDetails";
import ShoppingList from "./pages/ShoppingList";
import SmartRestock from "./pages/SmartRestock";
import ExpiryMonitor from "./pages/ExpiryMonitor";
import LowStockAlerts from "./pages/LowStockAlerts";
import Notifications from "./pages/Notifications";
import Categories from "./pages/Categories";
import Recipes from "./pages/Recipes";
import Analytics from "./pages/Analytics";
import Household from "./pages/Household";
import BarcodeScanner from "./pages/BarcodeScanner";
import ReceiptScanner from "./pages/ReceiptScanner";
import Reports from "./pages/Reports";
import Settings from "./pages/Settings";
import NotFound from "./pages/NotFound";
import Unauthorized from "./pages/Unauthorized";
import AppLayout from "./components/layout/AppLayout";
import ProtectedRoute from "./components/common/ProtectedRoute";

function App() {
  return (
    <AuthProvider>
      <ThemeContext.Provider>
        <HouseholdContext.Provider>
          <Toaster position="top-right" />
          <BrowserRouter>
              <Routes>
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/forgot-password" element={<ForgotPassword />} />
                <Route
                  element={
                    <ProtectedRoute>
                      <AppLayout />
                    </ProtectedRoute>
                  }
                >
                  <Route path="/" element={<Dashboard />} />
                  <Route path="dashboard" element={<Dashboard />} />
                  <Route path="expenses" element={<Expenses />} />
                  <Route path="inventory" element={<Inventory />} />
                  <Route path="inventory/add" element={<AddGrocery />} />
                  <Route path="inventory/edit/:id" element={<EditGrocery />} />
                  <Route path="inventory/:id" element={<ProductDetails />} />
                  <Route path="shopping-list" element={<ShoppingList />} />
                  <Route path="smart-restock" element={<SmartRestock />} />
                  <Route path="expiry" element={<ExpiryMonitor />} />
                  <Route path="alerts/low-stock" element={<LowStockAlerts />} />
                  <Route path="notifications" element={<Notifications />} />
                  <Route path="categories" element={<Categories />} />
                  <Route path="recipes" element={<Recipes />} />
                  <Route path="analytics" element={<Analytics />} />
                  <Route path="household" element={<Household />} />
                  <Route path="barcode-scanner" element={<BarcodeScanner />} />
                  <Route path="receipt-scanner" element={<ReceiptScanner />} />
                  <Route path="reports" element={<Reports />} />
                  <Route path="settings" element={<Settings />} />
                  <Route path="unauthorized" element={<Unauthorized />} />
                  <Route path="*" element={<NotFound />} />
                </Route>
              </Routes>
            </BrowserRouter>
          </HouseholdContext.Provider>
      </ThemeContext.Provider>
    </AuthProvider>
  );
}

export default App;
