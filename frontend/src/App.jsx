import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ProtectedRoute } from './components/ProtectedRoute';
import { Navbar } from './components/Navbar';
import { LoginPage } from './pages/LoginPage';
import { RegisterPage } from './pages/RegisterPage';
import { DashboardPage } from './pages/DashboardPage';
import { ToolsPage } from './pages/ToolsPage';
import { MyLoansPage } from './pages/MyLoansPage';
import CategoriesPage from './pages/CategoriesPage';
import LoansManagementPage from './pages/LoansManagementPage';
import ReturnsPage from './pages/ReturnsPage';
import UsersPage from './pages/UsersPage';

function AppRoutes() {
    const { user } = useAuth();

    return (
        <div className="min-h-screen bg-gray-50">
            {user && <Navbar />}

            <Routes>
                <Route path="/login" element={
                    user ? <Navigate to="/" replace /> : <LoginPage />
                } />

                <Route path="/register" element={
                    user ? <Navigate to="/" replace /> : <RegisterPage />
                } />

                <Route path="/" element={
                    <ProtectedRoute>
                        <DashboardPage />
                    </ProtectedRoute>
                } />

                <Route path="/tools" element={
                    <ProtectedRoute>
                        <ToolsPage />
                    </ProtectedRoute>
                } />

                <Route path="/my-loans" element={
                    <ProtectedRoute allowedRoles={['peminjam']}>
                        <MyLoansPage />
                    </ProtectedRoute>
                } />

                <Route path="/loans" element={
                    <ProtectedRoute allowedRoles={['admin', 'petugas']}>
                        <LoansManagementPage />
                    </ProtectedRoute>
                } />

                <Route path="/returns" element={
                    <ProtectedRoute allowedRoles={['admin', 'petugas']}>
                        <ReturnsPage />
                    </ProtectedRoute>
                } />

                <Route path="/categories" element={
                    <ProtectedRoute allowedRoles={['admin']}>
                        <CategoriesPage />
                    </ProtectedRoute>
                } />

                <Route path="/users" element={
                    <ProtectedRoute allowedRoles={['admin']}>
                        <UsersPage />
                    </ProtectedRoute>
                } />

                <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
        </div>
    );
}

function App() {
    return (
        <BrowserRouter>
            <AuthProvider>
                <AppRoutes />
            </AuthProvider>
        </BrowserRouter>
    );
}

export default App;
