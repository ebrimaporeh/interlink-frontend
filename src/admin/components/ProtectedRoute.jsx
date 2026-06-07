import { Navigate, Outlet } from 'react-router-dom';
import { useMe } from '../hooks/useAuth';

export default function ProtectedRoute() {
  const token = localStorage.getItem('admin_access_token');
  const { data: user, isLoading, isError } = useMe();

  if (!token) return <Navigate to="/admin/login" replace />;
  if (isLoading) return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50">
      <div className="text-center">
        <div className="w-8 h-8 border-2 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-3" />
        <p className="text-sm text-slate-500">Verifying session…</p>
      </div>
    </div>
  );
  if (isError) return <Navigate to="/admin/login" replace />;

  const role = user?.profile?.role;
  if (user && role !== 'admin' && role !== 'staff' && !user.is_staff) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="bg-white rounded-xl p-8 shadow text-center max-w-sm">
          <p className="text-2xl mb-2">🚫</p>
          <h2 className="font-bold text-slate-800 mb-1">Access Denied</h2>
          <p className="text-sm text-slate-500">Your account does not have admin privileges.</p>
        </div>
      </div>
    );
  }

  return <Outlet />;
}
