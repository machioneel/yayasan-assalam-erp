import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useAuthStore } from './store/auth.store';
import { useEffect } from 'react';

// Pages
import LoginPage from './pages/auth/LoginPage';
import DashboardPage from './pages/dashboard/DashboardPage';
import MainLayout from './layouts/MainLayout';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 1,
    },
  },
});

function PrivateRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated } = useAuthStore();
  return isAuthenticated ? <>{children}</> : <Navigate to="/login" replace />;
}

function App() {
  const { initAuth } = useAuthStore();

  useEffect(() => {
    initAuth();
  }, [initAuth]);

  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          
          <Route
            path="/"
            element={
              <PrivateRoute>
                <MainLayout />
              </PrivateRoute>
            }
          >
            <Route index element={<DashboardPage />} />
            <Route path="dashboard" element={<DashboardPage />} />
            
            {/* Student Routes */}
            <Route path="students" element={<div className="p-6"><h1 className="text-2xl font-bold">Students - Coming Soon</h1></div>} />
            
            {/* Finance Routes */}
            <Route path="finance/*" element={<div className="p-6"><h1 className="text-2xl font-bold">Finance - Coming Soon</h1></div>} />
            
            {/* HR Routes */}
            <Route path="employees" element={<div className="p-6"><h1 className="text-2xl font-bold">Employees - Coming Soon</h1></div>} />
            
            {/* Asset Routes */}
            <Route path="assets" element={<div className="p-6"><h1 className="text-2xl font-bold">Assets - Coming Soon</h1></div>} />
            
            {/* Inventory Routes */}
            <Route path="inventory" element={<div className="p-6"><h1 className="text-2xl font-bold">Inventory - Coming Soon</h1></div>} />
          </Route>
          
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </QueryClientProvider>
  );
}

export default App;
