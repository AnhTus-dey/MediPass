import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, Link } from 'react-router-dom';

// Auth pages
import Login from './pages/Login';
import Register from './pages/Register';

// Common pages
import Home from './pages/Home';

// Patient pages
import Dashboard from './pages/Dashboard';
import PatientRegistration from './pages/PatientRegistration';
import SymptomChecker from './pages/SymptomChecker';
import Appointments from './pages/Appointments';
import Doctors from './pages/Doctors';
import Prescriptions from './pages/Prescriptions';
import LabTests from './pages/LabTests';
import MedicalRecords from './pages/MedicalRecords';
import Profile from './pages/Profile';
import Payments from './pages/Payments';
import Notifications from './pages/Notifications';

// Admin pages
import AdminDashboard from './pages/AdminDashboard';
import CameraMonitoring from './pages/CameraMonitoring';

// Doctor pages
import DoctorDashboard from './pages/DoctorDashboard';

// 404 Page (simple)
const NotFound = () => (
  <div className="min-h-screen flex items-center justify-center bg-gray-50">
    <div className="text-center">
      <h1 className="text-6xl font-bold text-gray-800 mb-4">404</h1>
      <p className="text-xl text-gray-600 mb-8">Page not found</p>
      <Link to="/" className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700">
        Back to Home
      </Link>
    </div>
  </div>
);

function App() {
  const [isAuthenticated, setIsAuthenticated] = React.useState(false);
  const [userRole, setUserRole] = React.useState<string | null>(null);
  const [isLoading, setIsLoading] = React.useState(true); // Thêm cái này
  const [user, setUser] = React.useState<any>(null);
  const [unreadCount, setUnreadCount] = React.useState(0);

  React.useEffect(() => {
  checkAuth();
  window.addEventListener('storage', checkAuth);
  return () => window.removeEventListener('storage', checkAuth);
}, []);

  const checkAuth = async () => {
  setIsLoading(true); // Bắt đầu loading

  const token = localStorage.getItem('token');
  const role = localStorage.getItem('role');
  const userData = localStorage.getItem('user');

  setIsAuthenticated(!!token);
  setUserRole(role);

  if (userData) {
    setUser(JSON.parse(userData));
  }

  if (token && role === 'patient') {
    await fetchUnreadCount(); // đợi xong mới set loading false
  }

  setIsLoading(false); // Kết thúc loading
};

  const fetchUnreadCount = async () => {
    try {
      const userData = JSON.parse(localStorage.getItem('user') || '{}');
      const token = localStorage.getItem('token');
      if (!userData.id || !token) return;

      const res = await fetch(`http://localhost:8000/api/notifications/unread-count/patient/${userData.id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      const data = await res.json();
      setUnreadCount(data.unread_count || 0);
    } catch (err) {
      console.error('Error fetching unread count:', err);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    localStorage.removeItem('role');
    localStorage.removeItem('isAuthenticated');
    setIsAuthenticated(false);
    setUserRole(null);
    setUser(null);
    window.location.href = '/login';
  };

  // Protected Route Component
  const ProtectedRoute = ({ children, allowedRoles }: { children: React.ReactNode; allowedRoles?: string[] }) => {
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Đang tải...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && userRole && !allowedRoles.includes(userRole)) {
    return <Navigate to={`/${userRole}/dashboard`} replace />;
  }

  return <>{children}</>;
};

  // Role-based Navigation
  const renderNavigation = () => {
    if (!isAuthenticated) return null;

    const commonLinks = (
      <div className="flex items-center space-x-4">
        <Link to="/profile" className="text-gray-700 hover:text-blue-600 transition">
          Profile
        </Link>
        <button
          onClick={handleLogout}
          className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition"
        >
          Logout
        </button>
      </div>
    );

    // Admin Navigation
    if (userRole === 'admin') {
      return (
        <nav className="bg-white shadow-lg">
          <div className="container mx-auto px-4">
            <div className="flex justify-between items-center py-4">
              <Link to="/admin/dashboard" className="text-2xl font-bold text-purple-600">
                🏥 MediPass AI - Admin
              </Link>

              <div className="hidden md:flex space-x-6">
                <Link to="/admin/dashboard" className="text-gray-700 hover:text-purple-600">
                  Dashboard
                </Link>
                <Link to="/camera-monitoring" className="text-gray-700 hover:text-purple-600">
                  Camera Monitoring
                </Link>
                <Link to="/doctors" className="text-gray-700 hover:text-purple-600">
                  Doctors
                </Link>
                <Link to="/appointments" className="text-gray-700 hover:text-purple-600">
                  Appointments
                </Link>
              </div>

              {commonLinks}
            </div>
          </div>
        </nav>
      );
    }

    // Doctor Navigation
    if (userRole === 'doctor') {
      return (
        <nav className="bg-white shadow-lg">
          <div className="container mx-auto px-4">
            <div className="flex justify-between items-center py-4">
              <Link to="/doctor/dashboard" className="text-2xl font-bold text-green-600">
                🏥 MediPass AI - Doctor
              </Link>

              <div className="hidden md:flex space-x-6">
                <Link to="/doctor/dashboard" className="text-gray-700 hover:text-green-600">
                  Dashboard
                </Link>
                <Link to="/appointments" className="text-gray-700 hover:text-green-600">
                  Appointments
                </Link>
                <Link to="/prescriptions" className="text-gray-700 hover:text-green-600">
                  Prescriptions
                </Link>
                <Link to="/lab-tests" className="text-gray-700 hover:text-green-600">
                  Lab Tests
                </Link>
              </div>

              {commonLinks}
            </div>
          </div>
        </nav>
      );
    }

    // Patient Navigation (default)
    return (
      <nav className="bg-white shadow-lg">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center py-4">
            <Link to="/patient/dashboard" className="text-2xl font-bold text-blue-600">
              🏥 MediPass AI
            </Link>

            <div className="hidden md:flex space-x-6">
              <Link to="/patient/dashboard" className="text-gray-700 hover:text-blue-600">
                Dashboard
              </Link>
              <Link to="/register-patient" className="text-gray-700 hover:text-blue-600">
                Đăng ký khám (eKYC)
              </Link>
              <Link to="/appointments" className="text-gray-700 hover:text-blue-600">
                Appointments
              </Link>
              <Link to="/doctors" className="text-gray-700 hover:text-blue-600">
                Doctors
              </Link>
              <Link to="/symptom-checker" className="text-gray-700 hover:text-blue-600">
                Symptom Checker
              </Link>
              <Link to="/prescriptions" className="text-gray-700 hover:text-blue-600">
                Prescriptions
              </Link>
              <Link to="/lab-tests" className="text-gray-700 hover:text-blue-600">
                Lab Tests
              </Link>
              <Link to="/medical-records" className="text-gray-700 hover:text-blue-600">
                Records
              </Link>
              <Link to="/payments" className="text-gray-700 hover:text-blue-600">
                Payments
              </Link>
              <Link to="/notifications" className="text-gray-700 hover:text-blue-600 relative">
                Notifications
                {unreadCount > 0 && (
                  <span className="absolute -top-2 -right-4 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center animate-pulse">
                    {unreadCount}
                  </span>
                )}
              </Link>
            </div>

            {commonLinks}
          </div>
        </div>
      </nav>
    );
  };

  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        {renderNavigation()}

        <Routes>
          {/* Public routes */}
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Patient specific routes */}
          <Route
            path="/register-patient"
            element={
              <ProtectedRoute allowedRoles={['patient', 'admin']}>
                <PatientRegistration />
              </ProtectedRoute>
            }
          />

          {/* Admin routes */}
          <Route
            path="/admin/dashboard"
            element={
              <ProtectedRoute allowedRoles={['admin']}>
                <AdminDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/camera-monitoring"
            element={
              <ProtectedRoute allowedRoles={['admin']}>
                <CameraMonitoring />
              </ProtectedRoute>
            }
          />

          {/* Doctor routes */}
          <Route
            path="/doctor/dashboard"
            element={
              <ProtectedRoute allowedRoles={['doctor']}>
                <DoctorDashboard />
              </ProtectedRoute>
            }
          />

          {/* Patient dashboard */}
          <Route
            path="/patient/dashboard"
            element={
              <ProtectedRoute allowedRoles={['patient']}>
                <Dashboard />
              </ProtectedRoute>
            }
          />

          {/* Generic dashboard redirect */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                {userRole === 'admin' && <Navigate to="/admin/dashboard" replace />}
                {userRole === 'doctor' && <Navigate to="/doctor/dashboard" replace />}
                {userRole === 'patient' && <Navigate to="/patient/dashboard" replace />}
                {!userRole && <Navigate to="/login" replace />}
              </ProtectedRoute>
            }
          />

          {/* Shared protected routes */}
          <Route
            path="/appointments"
            element={
              <ProtectedRoute>
                <Appointments />
              </ProtectedRoute>
            }
          />
          <Route
            path="/doctors"
            element={
              <ProtectedRoute>
                <Doctors />
              </ProtectedRoute>
            }
          />
          <Route
            path="/symptom-checker"
            element={
              <ProtectedRoute allowedRoles={['patient']}>
                <SymptomChecker />
              </ProtectedRoute>
            }
          />
          <Route
            path="/prescriptions"
            element={
              <ProtectedRoute>
                <Prescriptions />
              </ProtectedRoute>
            }
          />
          <Route
            path="/lab-tests"
            element={
              <ProtectedRoute>
                <LabTests />
              </ProtectedRoute>
            }
          />
          <Route
            path="/medical-records"
            element={
              <ProtectedRoute allowedRoles={['patient', 'doctor']}>
                <MedicalRecords />
              </ProtectedRoute>
            }
          />
          <Route
            path="/profile"
            element={
              <ProtectedRoute>
                <Profile />
              </ProtectedRoute>
            }
          />
          <Route
            path="/payments"
            element={
              <ProtectedRoute allowedRoles={['patient']}>
                <Payments />
              </ProtectedRoute>
            }
          />
          <Route
            path="/notifications"
            element={
              <ProtectedRoute allowedRoles={['patient']}>
                <Notifications />
              </ProtectedRoute>
            }
          />

          {/* 404 Fallback */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;