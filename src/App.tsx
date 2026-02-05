import { Routes, Route, Navigate } from "react-router-dom";
import DashboardHome from "./pages/DashboardHome";
import UserList from "./components/users/UserList";
import UserForm from "./components/users/UserForm";

export default function App() {
  return (
    <div className="container py-4">
      <Routes>
        <Route path="/" element={<Navigate to="/dashboard" />} />
        <Route path="/dashboard" element={<DashboardHome totalUsers={0} />} />
        <Route path="/users" element={<UserList />} />
        <Route path="/add-user" element={<UserForm />} />
        <Route path="/edit-user/:id" element={<UserForm />} />
      </Routes>
    </div>
  );
}
