import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import AdminSidebar from '../components/admin/AdminSidebar';
import DashboardOverview from '../components/admin/DashboardOverview';
import EnquiriesManager from '../components/admin/EnquiriesManager';
import ServicesManager from '../components/admin/ServicesManager';
import ProductsManager from '../components/admin/ProductsManager';
import OrganizationsManager from '../components/admin/OrganizationsManager';
import JobsManager from '../components/admin/JobsManager';
import SettingsManager from '../components/admin/SettingsManager';
import AdminLoginPage from './AdminLoginPage';

export default function AdminDashboardPage() {
  const { isAuthenticated, loading } = useAuth();
  const [activeTab, setActiveTab] = useState('dashboard');

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center text-slate-700 text-xs font-semibold">
        Verifying Session Authentication...
      </div>
    );
  }

  if (!isAuthenticated) {
    return <AdminLoginPage />;
  }

  const renderActiveTab = () => {
    switch (activeTab) {
      case 'dashboard':
        return <DashboardOverview setActiveTab={setActiveTab} />;
      case 'enquiries':
        return <EnquiriesManager />;
      case 'services':
        return <ServicesManager />;
      case 'products':
        return <ProductsManager />;
      case 'organizations':
        return <OrganizationsManager />;
      case 'jobs':
        return <JobsManager />;
      case 'settings':
        return <SettingsManager />;
      default:
        return <DashboardOverview setActiveTab={setActiveTab} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex text-slate-900 font-sans">
      <AdminSidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      <main className="flex-1 p-6 md:p-8 overflow-y-auto max-h-screen bg-slate-50/60">
        <div className="max-w-6xl mx-auto">
          {renderActiveTab()}
        </div>
      </main>
    </div>
  );
}
