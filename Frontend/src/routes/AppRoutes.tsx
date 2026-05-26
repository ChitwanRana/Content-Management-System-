import { Routes, Route } from 'react-router-dom';
import GuardedRoute from './GaurdedRoute';
import AdminRoute from './AdminRoute';
import FeedPage from '../pages/public/FeedPage';
import LoginPage from '../pages/public/LoginPage';

// Stubs for visual validation until forms are fully written
const CanvasEditorPlaceholder = () => <div className="p-10 font-semibold text-slate-700">Author Canvas Page Workspace</div>;
const AdminDashboardPlaceholder = () => <div className="p-10 font-semibold text-slate-700">Closed-Door Admin Command Suite</div>;

const AppRoutes = () => {
  return (
    <Routes>
      {/* Openly Accessible Public Pages */}
      <Route path="/" element={<FeedPage />} />
      <Route path="/login" element={<LoginPage />} />

      {/* Protected Author Workspace Shell */}
      <Route element={<GuardedRoute />}>
        <Route path="/editor/:id" element={<CanvasEditorPlaceholder />} />
      </Route>

      {/* Strict Administrative Control Suite Shell */}
      <Route element={<AdminRoute />}>
        <Route path="/admin" element={<AdminDashboardPlaceholder />} />
      </Route>

      {/* Catch-all Fallback */}
      <Route 
        path="*" 
        element={<div className="p-10 text-sm font-bold text-slate-600">404 - Resource Context Invalid</div>} 
      />
    </Routes>
  );
};

export default AppRoutes;
