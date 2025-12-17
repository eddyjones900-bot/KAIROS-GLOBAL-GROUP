import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from '@mui/material/styles';
import { CssBaseline } from '@mui/material';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { theme } from './styles/theme';

// Contextes
import { AuthProvider } from './contexts/AuthContext';
import { OrgProvider } from './contexts/OrgContext';
import { PermissionProvider } from './contexts/PermissionContext';

// Composants de layout
import AppLayout from './components/layout/AppLayout';
import ProtectedRoute from './components/common/ProtectedRoute';

// Pages (à créer dans l'itération suivante)
import LoginPage from './pages/LoginPage';
import DashboardPage from './pages/DashboardPage';
import DriversPage from './pages/vtc/DriversPage';
import VehiclesPage from './pages/vtc/VehiclesPage';
import PaymentsPage from './pages/vtc/PaymentsPage';
import ExpensesVtcPage from './pages/vtc/ExpensesVtcPage';
import ReportsVtcPage from './pages/vtc/ReportsVtcPage';
import ProjectsPage from './pages/construction/ProjectsPage';
import ExpensesConstructionPage from './pages/construction/ExpensesConstructionPage';
import IncomesConstructionPage from './pages/construction/IncomesConstructionPage';
import ReportsConstructionPage from './pages/construction/ReportsConstructionPage';
import SettingsPage from './pages/SettingsPage';

// Client React Query
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 1,
      staleTime: 5 * 60 * 1000, // 5 minutes
    },
  },
});

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <QueryClientProvider client={queryClient}>
        <AuthProvider>
          <OrgProvider>
            <PermissionProvider>
              <Router>
                <Routes>
                  {/* Route publique */}
                  <Route path="/login" element={
                    <ProtectedRoute requireAuth={false}>
                      <LoginPage />
                    </ProtectedRoute>
                  } />
                  
                  {/* Routes protégées */}
                  <Route path="/" element={
                    <ProtectedRoute>
                      <AppLayout />
                    </ProtectedRoute>
                  }>
                    <Route index element={<DashboardPage />} />
                    
                    {/* Module VTC */}
                    <Route path="vtc">
                      <Route path="chauffeurs" element={<DriversPage />} />
                      <Route path="vehicules" element={<VehiclesPage />} />
                      <Route path="versements" element={<PaymentsPage />} />
                      <Route path="depenses" element={<ExpensesVtcPage />} />
                      <Route path="rapports" element={<ReportsVtcPage />} />
                    </Route>
                    
                    {/* Module Construction */}
                    <Route path="construction">
                      <Route path="chantiers" element={<ProjectsPage />} />
                      <Route path="depenses" element={<ExpensesConstructionPage />} />
                      <Route path="entrees" element={<IncomesConstructionPage />} />
                      <Route path="rapports" element={<ReportsConstructionPage />} />
                    </Route>
                    
                    {/* Paramètres */}
                    <Route path="parametres" element={<SettingsPage />} />
                  </Route>
                </Routes>
              </Router>
            </PermissionProvider>
          </OrgProvider>
        </AuthProvider>
      </QueryClientProvider>
    </ThemeProvider>
  );
}

export default App;
