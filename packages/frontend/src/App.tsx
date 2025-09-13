import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Provider, useDispatch, useSelector } from 'react-redux';
import { RootState, AppDispatch } from './store';
import { logout } from './store/slices/authSlice';
import { store } from './store';
import Dashboard from './pages/Dashboard';
import Login from './pages/Login';
import QuoteManager from './pages/QuoteManager';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import './assets/styles/index.css';

// Protected route component
const ProtectedRoute: React.FC<{ element: React.ReactNode }> = ({ element }) => {
  const { isAuthenticated } = useSelector((state: RootState) => state.auth);
  
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  
  return <>{element}</>;
};

const App: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { user, isAuthenticated } = useSelector((state: RootState) => state.auth);
  
  // Setup axios interceptors for authentication
  useEffect(() => {
    // Check if token is still valid on app start
    // You could implement a verification endpoint in your backend
    // and call it here
  }, []);
  
  const handleLogout = () => {
    dispatch(logout());
  };
  
  return (
    <Provider store={store}>
      <Router>
        {/* Navigation */}
        {isAuthenticated && (
          <nav className="bg-primary-700 text-white shadow-md">
            <div className="container mx-auto px-4 py-4 flex items-center justify-between">
              <div className="flex items-center space-x-8">
                <h1 className="text-xl font-bold">Quotes App</h1>
                <div className="hidden md:flex space-x-4">
                  <a href="/dashboard" className="hover:text-primary-200 transition-colors">
                    Dashboard
                  </a>
                  <a href="/manage" className="hover:text-primary-200 transition-colors">
                    Manage Quotes
                  </a>
                </div>
              </div>
              
              <div className="flex items-center space-x-4">
                {user && (
                  <span className="text-sm hidden md:inline-block">
                    Logged in as {user.username} ({user.role})
                  </span>
                )}
                <button
                  onClick={handleLogout}
                  className="px-3 py-1 bg-primary-800 rounded hover:bg-primary-900 text-sm"
                >
                  Logout
                </button>
              </div>
            </div>
          </nav>
        )}
        
        {/* Main Content */}
        <main className="min-h-screen bg-gray-50">
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route 
              path="/dashboard" 
              element={<ProtectedRoute element={<Dashboard />} />} 
            />
            <Route 
              path="/manage" 
              element={<ProtectedRoute element={<QuoteManager />} />} 
            />
            <Route path="/" element={<Navigate to={isAuthenticated ? "/dashboard" : "/login"} />} />
          </Routes>
        </main>
        
        {/* Toast notifications */}
        <ToastContainer position="bottom-right" />
      </Router>
    </Provider>
  );
};

export default App;