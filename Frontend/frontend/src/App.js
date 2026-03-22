import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import User from "./pages/User";
import UserHistory from "./pages/UserHistory";
import Admin from "./pages/Admin";
import AdminHistory from "./pages/AdminHistory";

import UserLayout from "./components/Layout/UserLayout";
import AdminLayout from "./components/Layout/AdminLayout";

function PrivateRoute({ children, adminOnly = false }) {
  const userId = localStorage.getItem("userId");
  const role   = localStorage.getItem("userRole");

  if (!userId) return <Navigate to="/" />;

  // admin-only route
  if (adminOnly && role !== "ADMIN") return <Navigate to="/user" />;

  // user-only route
  if (!adminOnly && role === "ADMIN") return <Navigate to="/admin" />;

  return children;
}

function App() {
  return (
    <Router>
      <Routes>

        {/* 🔓 Public routes */}
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* 👨‍🎓 USER ROUTES (WITH LAYOUT) */}
        <Route
          path="/user"
          element={
            <PrivateRoute adminOnly={false}>
              <UserLayout />
            </PrivateRoute>
          }
        >
          {/* default → /user */}
          <Route index element={<User/>} />

          {/* /user/history */}
          <Route path="history" element={<UserHistory />} />
        </Route>

        {/* 👨‍💼 ADMIN ROUTES (WITH LAYOUT) */}
        <Route
          path="/admin"
          element={
            <PrivateRoute adminOnly={true}>
              <AdminLayout />
            </PrivateRoute>
          }
        >
          {/* default → /admin */}
          <Route index element={<Admin />} />

          {/* /admin/history */}
          <Route path="history" element={<AdminHistory />} />
        </Route>

        {/* 🔁 Catch-all */}
        <Route path="*" element={<Navigate to="/" />} />

      </Routes>
    </Router>
  );
}

export default App;