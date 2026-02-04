
import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { Toaster } from '@/components/ui/toaster';
import HomePage from '@/pages/HomePage';
import AboutPage from '@/pages/AboutPage';
import ProgramsPage from '@/pages/ProgramsPage';
import SekolahSyakila from '@/pages/SekolahSyakila';
import BentalaFoundation from '@/pages/BentalaFoundation';
import SyakilaInstitute from '@/pages/SyakilaInstitute';
import KanzaTrainingCenter from '@/pages/KanzaTrainingCenter';
import ImpactPage from '@/pages/ImpactPage';
import ContactPage from '@/pages/ContactPage';
import ContactJoinPage from '@/pages/ContactJoinPage';
import AnnualReportPage from '@/pages/AnnualReportPage';
import FinancialReportPage from '@/pages/FinancialReportPage';
import LegalPage from '@/pages/LegalPage';

// Admin Pages
import AdminLoginPage from '@/pages/AdminLoginPage';
import AdminDashboard from '@/pages/AdminDashboard';
import ProtectedRoute from '@/components/ProtectedRoute';

import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';

// Helper component to conditionally render Navigation and Footer
const Layout = ({ children }) => {
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith('/admin');

  return (
    <>
      {!isAdminRoute && <Navigation />}
      {children}
      {!isAdminRoute && <Footer />}
    </>
  );
};

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-beige-50">
        <Layout>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/tentang-kami" element={<AboutPage />} />
            <Route path="/program" element={<ProgramsPage />} />
            <Route path="/sekolah-syakila" element={<SekolahSyakila />} />
            <Route path="/bentala-foundation" element={<BentalaFoundation />} />
            <Route path="/syakila-institute" element={<SyakilaInstitute />} />
            <Route path="/kanza-training-center" element={<KanzaTrainingCenter />} />
            
            {/* Tata Kelola Routes */}
            <Route path="/tata-kelola" element={<ImpactPage />} />
            <Route path="/tata-kelola/financial-report" element={<FinancialReportPage />} />
            <Route path="/financial-report" element={<FinancialReportPage />} />
            
            {/* Legal Route */}
            <Route path="/tata-kelola/legal-formal" element={<LegalPage />} />
            <Route path="/legal" element={<LegalPage />} />
            
            <Route path="/tata-kelola/annual-report" element={<AnnualReportPage />} />
            <Route path="/annual-report" element={<AnnualReportPage />} />
            
            {/* Legacy/Fallback Routes */}
            <Route path="/dampak-transparansi" element={<ImpactPage />} />
            
            <Route path="/kontak-bergabung" element={<ContactJoinPage />} />
            <Route path="/contact-join" element={<ContactJoinPage />} />

            {/* Admin Routes */}
            {/* Explicit login route placed before protected routes */}
            <Route path="/admin/login" element={<AdminLoginPage />} />
            
            <Route 
              path="/admin/dashboard" 
              element={
                <ProtectedRoute>
                  <AdminDashboard />
                </ProtectedRoute>
              } 
            />
            
            {/* Redirect /admin to dashboard, protected */}
            <Route path="/admin" element={<ProtectedRoute><AdminDashboard /></ProtectedRoute>} />

          </Routes>
        </Layout>
        <Toaster />
      </div>
    </Router>
  );
}

export default App;
