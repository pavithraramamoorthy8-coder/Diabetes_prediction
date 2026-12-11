
import React from 'react';
import { Navigate, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import Navbar from './Navbar';
import Sidebar from './Sidebar';
import { ShieldAlert } from 'lucide-react';

const AdminRoute = () => {
  const { user, loading, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  // 1. Loading / Authentication Verification
  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50">
        <p className="text-slate-500">
          Verifying administrative security credentials...
        </p>
      </div>
    );
  }

  // 2. Redirect unauthenticated users
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  // 3. Block users without ADMIN role
  if (user?.role !== 'ADMIN') {
    return (
      <div className="flex min-h-screen bg-slate-50 text-slate-900">
        <Sidebar />

        <div className="flex flex-1 min-w-0 flex-col">
          <Navbar />

          <main className="flex-1 p-4 sm:p-6 lg:p-8">
            <div
              className="bg-white rounded-xl shadow-sm border border-slate-200 text-center p-8 sm:p-12 max-w-xl mx-auto mt-8"
            >
              <ShieldAlert
                size={56}
                className="text-red-500 mx-auto mb-4"
              />

              <h1 className="text-2xl font-bold text-slate-900 mb-2">
                403 Forbidden — Admin Access Required
              </h1>

              <p className="text-slate-500 mb-6">
                Your patient account does not have permission to view
                administrative controls.
              </p>

              <button
                className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold transition-colors"
                onClick={() => navigate('/dashboard')}
              >
                Return to Patient Dashboard
              </button>
            </div>
          </main>
        </div>
      </div>
    );
  }

  // 4. ADMIN Dashboard Layout
  return (
    <div className="flex min-h-screen bg-slate-50 text-slate-900">

      {/* Left Sidebar */}
      <Sidebar />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">

        {/* Top Navbar */}
        <Navbar />

        {/* Admin Dashboard Content */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 w-full max-w-7xl mx-auto">
          <Outlet />
        </main>

      </div>
    </div>
  );
};

export default AdminRoute;
