import { NavLink, Route, Routes } from "react-router-dom";
import { AppShell } from "./layouts/AppShell";
import { ProtectedRoute } from "./components/ProtectedRoute";
import { HomePage } from "./pages/HomePage";
import { LoginPage } from "./pages/LoginPage";
import { RegisterPage } from "./pages/RegisterPage";
import { DashboardPage } from "./pages/DashboardPage";
import { BookDetailsPage } from "./pages/BookDetailsPage";
import { AdminOverviewPage } from "./pages/admin/AdminOverviewPage";
import { AdminBooksPage } from "./pages/admin/AdminBooksPage";
import { AdminBorrowRecordsPage } from "./pages/admin/AdminBorrowRecordsPage";
import { NotFoundPage } from "./pages/NotFoundPage";

function AdminTabs() {
  return (
    <div className="subnav">
      <NavLink to="/admin">Overview</NavLink>
      <NavLink to="/admin/books">Books</NavLink>
      <NavLink to="/admin/records">Borrow Records</NavLink>
    </div>
  );
}

function AdminArea({ children }) {
  return (
    <ProtectedRoute role="admin">
      <section className="stack-lg">
        <AdminTabs />
        {children}
      </section>
    </ProtectedRoute>
  );
}

export default function App() {
  return (
    <Routes>
      <Route element={<AppShell />}>
        <Route index element={<HomePage />} />
        <Route path="/books/:bookId" element={<BookDetailsPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <DashboardPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin"
          element={
            <AdminArea>
              <AdminOverviewPage />
            </AdminArea>
          }
        />
        <Route
          path="/admin/books"
          element={
            <AdminArea>
              <AdminBooksPage />
            </AdminArea>
          }
        />
        <Route
          path="/admin/records"
          element={
            <AdminArea>
              <AdminBorrowRecordsPage />
            </AdminArea>
          }
        />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
