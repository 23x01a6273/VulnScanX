import React, { useEffect, useState } from 'react';
import DashboardLayout from '../layouts/DashboardLayout';
import { useAuth } from '../contexts/AuthContext';
import { Activity, Shield, AlertTriangle, Target } from 'lucide-react';

const Home: React.FC = () => {
  const { currentUser } = useAuth();
  const [stats, setStats] = useState({
    totalScans: 0,
    openPorts: 0,
    vulnerabilities: 0,
    riskScore: 0
  });

  useEffect(() => {
    // In a real app, we would fetch these stats from Firestore aggregation
    // For now, we'll mock them or fetch recent scans to calculate
    const fetchStats = async () => {
      if (currentUser) {
        // Mock data for demonstration as requested
        setStats({
          totalScans: 12,
          openPorts: 45,
          vulnerabilities: 8,
          riskScore: 72
        });
      }
    };
    fetchStats();
  }, [currentUser]);

  return (
    <DashboardLayout title={`Welcome, ${currentUser?.displayName || 'User'}`}>
      <p className="text-gray-400 -mt-6 mb-8">Ready to run your first scan?</p>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="card group hover:border-green-500/50 transition-colors">
          <div className="flex justify-between items-start mb-4">
            <div className="p-3 bg-blue-500/10 rounded-lg text-blue-500">
              <Activity size={24} />
            </div>
            <span className="text-xs text-gray-500 font-mono">LAST 30 DAYS</span>
          </div>
          <h3 className="text-3xl font-bold text-white mb-1">{stats.totalScans}</h3>
          <p className="text-gray-400 text-sm">Total Scans</p>
        </div>

        <div className="card group hover:border-green-500/50 transition-colors">
          <div className="flex justify-between items-start mb-4">
            <div className="p-3 bg-yellow-500/10 rounded-lg text-yellow-500">
              <Target size={24} />
            </div>
            <span className="text-xs text-gray-500 font-mono">DETECTED</span>
          </div>
          <h3 className="text-3xl font-bold text-white mb-1">{stats.openPorts}</h3>
          <p className="text-gray-400 text-sm">Open Ports</p>
        </div>

        <div className="card group hover:border-green-500/50 transition-colors">
          <div className="flex justify-between items-start mb-4">
            <div className="p-3 bg-red-500/10 rounded-lg text-red-500">
              <AlertTriangle size={24} />
            </div>
            <span className="text-xs text-gray-500 font-mono">CRITICAL</span>
          </div>
          <h3 className="text-3xl font-bold text-white mb-1">{stats.vulnerabilities}</h3>
          <p className="text-gray-400 text-sm">Vulnerabilities</p>
        </div>

        <div className="card group hover:border-green-500/50 transition-colors">
          <div className="flex justify-between items-start mb-4">
            <div className="p-3 bg-green-500/10 rounded-lg text-green-500">
              <Shield size={24} />
            </div>
            <span className="text-xs text-gray-500 font-mono">SECURITY SCORE</span>
          </div>
          <h3 className="text-3xl font-bold text-white mb-1">{100 - stats.riskScore}/100</h3>
          <p className="text-gray-400 text-sm">Risk Level: <span className="text-orange-500">Moderate</span></p>
        </div>
      </div>

      {/* Recent Activity Section could go here */}
      <div className="grid lg:grid-cols-3 gap-8 mt-8">
        <div className="lg:col-span-2 card">
          <h3 className="text-lg font-bold text-white mb-6">Recent Scans</h3>
          <div className="space-y-4">
             {/* Placeholder for list */}
             <div className="p-4 bg-black/30 rounded-lg border border-gray-800 flex items-center justify-between">
               <div className="flex items-center gap-4">
                 <div className="w-2 h-2 rounded-full bg-green-500"></div>
                 <div>
                   <p className="font-mono text-white">192.168.1.1</p>
                   <p className="text-xs text-gray-500">Completed 2 hours ago</p>
                 </div>
               </div>
               <span className="px-2 py-1 bg-green-500/10 text-green-500 text-xs rounded border border-green-500/20">Secure</span>
             </div>
             <div className="p-4 bg-black/30 rounded-lg border border-gray-800 flex items-center justify-between">
               <div className="flex items-center gap-4">
                 <div className="w-2 h-2 rounded-full bg-red-500"></div>
                 <div>
                   <p className="font-mono text-white">prod-db-01</p>
                   <p className="text-xs text-gray-500">Completed 5 hours ago</p>
                 </div>
               </div>
               <span className="px-2 py-1 bg-red-500/10 text-red-500 text-xs rounded border border-red-500/20">3 Critical</span>
             </div>
          </div>
        </div>
        <div className="card bg-gradient-to-br from-green-900/20 to-black border-green-900/50">
           <h3 className="text-lg font-bold text-white mb-4">Quick Actions</h3>
           <div className="space-y-3">
             <button className="w-full btn-primary justify-between">
               New Scan <Target size={16} />
             </button>
             <button className="w-full btn-secondary justify-between">
               View Reports <Shield size={16} />
             </button>
           </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Home;
