import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { LanguageProvider } from './context/LanguageContext';
import { OfflineProvider } from './context/OfflineContext';
import { AuthProvider } from './context/AuthContext';
import { BackendDataProvider } from './context/BackendDataContext';
import { Navbar } from './components/common/Navbar';
import { Footer } from './components/common/Footer';
import { OfflineBanner } from './components/common/OfflineBanner';
import { ProtectedRoute } from './components/auth/ProtectedRoute';

// Public & Role-Selection Pages
import { WelcomePage } from './pages/WelcomePage';
import { ChooseRolePage } from './pages/ChooseRolePage';

// Farmer Flow Pages
import { FarmerSignupPage } from './pages/FarmerSignupPage';
import { FarmerLoginPage } from './pages/FarmerLoginPage';
import { FarmerOnboardingFlow } from './pages/FarmerOnboardingFlow';
import { FarmerDashboardPage } from './pages/FarmerDashboardPage';
import { ScanPage } from './pages/ScanPage';
import { ResultPage } from './pages/ResultPage';
import { StorageFinderPage } from './pages/StorageFinderPage';
import { BookingPage } from './pages/BookingPage';
import { MyBatchesPage } from './pages/MyBatchesPage';

// Operator Flow Pages
import { OperatorSignupPage } from './pages/OperatorSignupPage';
import { OperatorLoginPage } from './pages/OperatorLoginPage';
import { OperatorOnboardingFlow } from './pages/OperatorOnboardingFlow';
import { OperatorDashboardPage } from './pages/OperatorDashboardPage';
import { AlertsPage } from './pages/AlertsPage';

// Verification & Privacy Pages
import { VerificationStatusPage } from './pages/VerificationStatusPage';
import { PrivacyConsentPage } from './pages/PrivacyConsentPage';

export const App: React.FC = () => {
  return (
    <LanguageProvider>
      <OfflineProvider>
        <AuthProvider>
          <BackendDataProvider>
            <BrowserRouter>
              <div className="flex flex-col min-h-screen bg-cream-100 text-gray-900 font-sans selection:bg-agri-200">
                <OfflineBanner />
                <Navbar />
                
                <main className="flex-grow max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-4 sm:pt-6">
                  <Routes>
                    {/* Public & Role Selection */}
                    <Route path="/" element={<WelcomePage />} />
                    <Route path="/welcome" element={<WelcomePage />} />
                    <Route path="/choose-role" element={<ChooseRolePage />} />

                    {/* Farmer Auth & Onboarding */}
                    <Route path="/farmer/signup" element={<FarmerSignupPage />} />
                    <Route path="/farmer/login" element={<FarmerLoginPage />} />
                    <Route path="/farmer/onboarding" element={<FarmerOnboardingFlow />} />
                    <Route
                      path="/farmer/dashboard"
                      element={
                        <ProtectedRoute allowedRoles={['farmer']}>
                          <FarmerDashboardPage />
                        </ProtectedRoute>
                      }
                    />

                    {/* Crop Risk & Booking Flows */}
                    <Route path="/scan" element={<ScanPage />} />
                    <Route path="/result/:batchId" element={<ResultPage />} />
                    <Route path="/storage" element={<StorageFinderPage />} />
                    <Route path="/booking/:storageId" element={<BookingPage />} />
                    <Route
                      path="/my-batches"
                      element={
                        <ProtectedRoute allowedRoles={['farmer']}>
                          <MyBatchesPage />
                        </ProtectedRoute>
                      }
                    />

                    {/* Operator Auth & Onboarding */}
                    <Route path="/operator/signup" element={<OperatorSignupPage />} />
                    <Route path="/operator/login" element={<OperatorLoginPage />} />
                    <Route path="/operator/onboarding" element={<OperatorOnboardingFlow />} />
                    <Route
                      path="/operator"
                      element={
                        <ProtectedRoute allowedRoles={['operator']}>
                          <OperatorDashboardPage />
                        </ProtectedRoute>
                      }
                    />
                    <Route
                      path="/alerts"
                      element={
                        <ProtectedRoute allowedRoles={['operator']}>
                          <AlertsPage />
                        </ProtectedRoute>
                      }
                    />

                    {/* Verification Status & Privacy Controls */}
                    <Route path="/verify-otp" element={<FarmerSignupPage />} />
                    <Route path="/verification-status" element={<VerificationStatusPage />} />
                    <Route path="/privacy-and-consent" element={<PrivacyConsentPage />} />

                    {/* Catch all */}
                    <Route path="*" element={<Navigate to="/" replace />} />
                  </Routes>
                </main>

                <Footer />
              </div>
            </BrowserRouter>
          </BackendDataProvider>
        </AuthProvider>
      </OfflineProvider>
    </LanguageProvider>
  );
};

export default App;