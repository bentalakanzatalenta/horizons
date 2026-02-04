
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { LayoutDashboard, Heart, HeartHandshake as Handshake, Users, LogOut, Menu, X, Bell, Inbox, PenTool } from 'lucide-react';
import { dataService } from '@/lib/dataService';
import { supabase } from '@/lib/customSupabaseClient';
import { Button } from '@/components/ui/button';
import { Helmet } from 'react-helmet';

// Sections
import DonationsSection from '@/components/admin/DonationsSection';
import PartnershipsSection from '@/components/admin/PartnershipsSection';
import VolunteersSection from '@/components/admin/VolunteersSection';
import DonationRequestsSection from '@/components/admin/DonationRequestsSection';
import WebsiteContentSettings from '@/components/admin/WebsiteContentSettings';

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('requests');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [kpiData, setKpiData] = useState({
    donations: 0,
    partnerships: 0,
    volunteers: 0,
    requests: 0
  });
  const navigate = useNavigate();

  const handleLogout = async () => {
    await dataService.logout();
    navigate('/admin/login');
  };

  const fetchKpiData = async () => {
    console.log('AdminDashboard: Fetching KPI Data...');
    try {
      // Parallel fetching for "on progress" count for badges
      const [donations, partnerships, volunteers, requests] = await Promise.all([
        supabase.from('donations').select('*', { count: 'exact', head: true }).eq('donation_type', 'Donasi').eq('status', 'on progress'),
        supabase.from('donations').select('*', { count: 'exact', head: true }).eq('donation_type', 'Partnership').eq('status', 'on progress'),
        supabase.from('donations').select('*', { count: 'exact', head: true }).eq('donation_type', 'Volunteer').eq('status', 'on progress'),
        supabase.from('donations').select('*', { count: 'exact', head: true }).in('donation_type', ['Pertanyaan', 'Lainnya']).eq('status', 'on progress')
      ]);

      console.log('AdminDashboard: KPI Data fetched successfully.', {
        donations: donations.count,
        partnerships: partnerships.count,
        volunteers: volunteers.count,
        requests: requests.count
      });

      setKpiData({
        donations: donations.count || 0,
        partnerships: partnerships.count || 0,
        volunteers: volunteers.count || 0,
        requests: requests.count || 0
      });
    } catch (error) {
      console.error('AdminDashboard: Error fetching KPI data', error);
    }
  };

  useEffect(() => {
    const checkAuthAndInit = async () => {
      console.log('AdminDashboard: Mounted. Verifying User...');
      const user = await dataService.getCurrentUser();
      if (!user) {
        console.warn('AdminDashboard: No user found! Redirecting to login...');
        navigate('/admin/login');
        return;
      }
      console.log('AdminDashboard: User verified:', user.email);
      fetchKpiData();
    };

    checkAuthAndInit();

    // Subscribe to all changes to update counts
    const channel = supabase.channel('dashboard_stats')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'donations' }, (payload) => {
        console.log('AdminDashboard: Real-time update for KPI stats:', payload);
        fetchKpiData();
      })
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [navigate]);

  const navItems = [
    { id: 'requests', label: 'Inbox / Lainnya', icon: Inbox, count: kpiData.requests },
    { id: 'donations', label: 'Data Donasi', icon: Heart, count: kpiData.donations },
    { id: 'partnerships', label: 'Kemitraan', icon: Handshake, count: kpiData.partnerships },
    { id: 'volunteers', label: 'Relawan', icon: Users, count: kpiData.volunteers },
    { id: 'settings', label: 'Tampilan Website', icon: PenTool, count: 0 },
  ];

  const renderContent = () => {
    console.log('AdminDashboard: Rendering content for tab:', activeTab);
    switch (activeTab) {
      case 'requests': return <DonationRequestsSection />;
      case 'donations': return <DonationsSection />;
      case 'partnerships': return <PartnershipsSection />;
      case 'volunteers': return <VolunteersSection />;
      case 'settings': return <WebsiteContentSettings />;
      default: return <DonationRequestsSection />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <Helmet>
        <title>Dashboard Admin - Yayasan Bentala</title>
      </Helmet>

      {/* Sidebar - Desktop */}
      <aside
        className={`fixed lg:relative z-30 h-screen bg-white border-r border-gray-200 transition-all duration-300 flex flex-col ${isSidebarOpen ? 'w-64 translate-x-0' : 'w-0 -translate-x-full lg:w-20 lg:translate-x-0'
          }`}
      >
        <div className="h-16 flex items-center justify-center border-b border-gray-100">
          <img
            src="https://horizons-cdn.hostinger.com/afac8d79-9a42-4ad0-9162-193f0a4e344f/syakila-logo-9-4M0uv.png"
            alt="Logo"
            className={`h-8 transition-opacity duration-300 ${isSidebarOpen ? 'opacity-100' : 'opacity-0 lg:hidden'}`}
          />
          {!isSidebarOpen && <span className="hidden lg:block font-bold text-orange-600 text-xl">B</span>}
        </div>

        <nav className="flex-1 py-6 px-3 space-y-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center justify-between p-3 rounded-lg transition-all duration-200 ${activeTab === item.id
                  ? 'bg-orange-50 text-orange-700 font-medium shadow-sm'
                  : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                  }`}
              >
                <div className="flex items-center">
                  <Icon className={`w-5 h-5 ${isSidebarOpen ? 'mr-3' : 'mx-auto'}`} />
                  {isSidebarOpen && <span>{item.label}</span>}
                </div>
                {isSidebarOpen && item.count > 0 && (
                  <span className="text-xs px-2 py-0.5 rounded-full bg-red-100 text-red-600">
                    {item.count}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t border-gray-100">
          <button
            onClick={handleLogout}
            className={`w-full flex items-center p-2 text-red-600 hover:bg-red-50 rounded-lg transition-all ${!isSidebarOpen && 'justify-center'
              }`}
          >
            <LogOut className={`w-5 h-5 ${isSidebarOpen ? 'mr-3' : ''}`} />
            {isSidebarOpen && <span>Keluar</span>}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Header */}
        <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-4 lg:px-8 shadow-sm z-20">
          <div className="flex items-center">
            <button
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="p-2 rounded-lg text-gray-500 hover:bg-gray-100 lg:hidden"
            >
              {isSidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
            <button
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="p-2 rounded-lg text-gray-500 hover:bg-gray-100 hidden lg:block"
            >
              <Menu className="w-5 h-5" />
            </button>
            <h1 className="ml-4 text-xl font-bold text-gray-800 capitalize">
              {navItems.find(i => i.id === activeTab)?.label}
            </h1>
          </div>

          <div className="flex items-center space-x-4">
            <button className="relative p-2 text-gray-500 hover:bg-gray-100 rounded-full">
              <Bell className="w-5 h-5" />
              {(kpiData.donations + kpiData.partnerships + kpiData.volunteers + kpiData.requests) > 0 && (
                <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>
              )}
            </button>
            <div className="flex items-center space-x-3 border-l border-gray-200 pl-4">
              <div className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center text-orange-700 font-bold text-sm">
                A
              </div>
              <div className="hidden md:block">
                <p className="text-sm font-medium text-gray-700">Admin Bentala</p>
                <p className="text-xs text-gray-500">Administrator</p>
              </div>
            </div>
          </div>
        </header>

        {/* Content Area */}
        <div className="flex-1 overflow-auto p-4 lg:p-8">
          <div className="max-w-7xl mx-auto">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
              >
                {renderContent()}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </main>
    </div>
  );
};

export default AdminDashboard;
