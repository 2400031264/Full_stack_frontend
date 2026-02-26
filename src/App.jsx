import { AppProvider, useApp } from "./context/AppContext.jsx";
import HomePage from "./pages/HomePage.jsx";
import LoginPage from "./pages/LoginPage.jsx";
import DashboardPage from "./pages/DashboardPage.jsx";
import CityInfoPage from "./pages/CityInfoPage.jsx";
import PublicServicesPage from "./pages/PublicServicesPage.jsx";
import InfrastructurePage from "./pages/InfrastructurePage.jsx";
import AmenitiesPage from "./pages/AmenitiesPage.jsx";
import ReportIssuePage from "./pages/ReportIssuePage.jsx";
import FeedbackPage from "./pages/FeedbackPage.jsx";
import Navbar from "./components/Navbar.jsx";

// Admin imports
import AdminNavbar from "./components/AdminNavbar.jsx";
import AdminLoginPage from "./pages/admin/AdminLoginPage.jsx";
import AdminDashboard from "./pages/admin/AdminDashboard.jsx";
import AdminCityInfoPage from "./pages/admin/AdminCityInfoPage.jsx";
import AdminServicesPage from "./pages/admin/AdminServicesPage.jsx";
import AdminInfrastructurePage from "./pages/admin/AdminInfrastructurePage.jsx";
import AdminAmenitiesPage from "./pages/admin/AdminAmenitiesPage.jsx";
import AdminIssuesPage from "./pages/admin/AdminIssuesPage.jsx";
import AdminFeedbackPage from "./pages/admin/AdminFeedbackPage.jsx";
import AdminAnalyticsPage from "./pages/admin/AdminAnalyticsPage.jsx";

function AppContent() {
  const { currentUser, currentPage } = useApp();

  // Unauthenticated views
  if (!currentUser) {
    if (currentPage === "citizen-login") return <LoginPage userType="citizen" />;
    if (currentPage === "admin-login") return <AdminLoginPage />;
    return <HomePage />;
  }

  // Admin routes
  if (currentUser.type === "admin") {
    const adminPages = {
      "admin-dashboard": <AdminDashboard />,
      "admin-city-info": <AdminCityInfoPage />,
      "admin-services": <AdminServicesPage />,
      "admin-infrastructure": <AdminInfrastructurePage />,
      "admin-amenities": <AdminAmenitiesPage />,
      "admin-issues": <AdminIssuesPage />,
      "admin-feedback": <AdminFeedbackPage />,
      "admin-analytics": <AdminAnalyticsPage />,
    };
    const activePage = adminPages[currentPage] || <AdminDashboard />;
    return (
      <div style={{ minHeight: "100vh", background: "#f8fafc", fontFamily: "'Segoe UI', system-ui, sans-serif" }}>
        <AdminNavbar />
        <main>{activePage}</main>
      </div>
    );
  }

  // Citizen routes
  const citizenPages = {
    dashboard: <DashboardPage />,
    "city-info": <CityInfoPage />,
    "public-services": <PublicServicesPage />,
    infrastructure: <InfrastructurePage />,
    amenities: <AmenitiesPage />,
    "report-issue": <ReportIssuePage />,
    feedback: <FeedbackPage />,
  };
  const activePage = citizenPages[currentPage] || <DashboardPage />;

  return (
    <div style={{ minHeight: "100vh", background: "#f8fafc", fontFamily: "'Segoe UI', system-ui, sans-serif" }}>
      <Navbar />
      <main>{activePage}</main>
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
