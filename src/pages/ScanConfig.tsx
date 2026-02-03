import React, { useState } from 'react';
import DashboardLayout from '../layouts/DashboardLayout';
import { useNavigate } from 'react-router-dom';
import { Target, Zap, Search, Shield, Server, Activity } from 'lucide-react';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../firebase'; // Need to make sure useAuth is imported from context
import { useAuth as useAuthContext } from '../contexts/AuthContext';

const ScanConfig: React.FC = () => {
  const navigate = useNavigate();
  const { currentUser } = useAuthContext();
  const [target, setTarget] = useState('');
  const [scanType, setScanType] = useState<'quick' | 'full'>('quick');
  const [options, setOptions] = useState({
    versionDetection: true,
    osDetection: false,
    openvas: false,
    aggressive: false
  });
  const [permission, setPermission] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleStartScan = async () => {
    if (!permission || !target || !currentUser) return;
    
    try {
      setLoading(true);
      setError(null);

      // Create a timeout promise
      const timeoutPromise = new Promise((_, reject) => 
        setTimeout(() => reject(new Error("Connection timeout. Please check your internet or Firebase rules.")), 10000)
      );

      // Create scan document in Firestore with timeout
      const docRef = await Promise.race([
        addDoc(collection(db, "scans"), {
          userId: currentUser.uid,
          target: target,
          type: scanType,
          options: options,
          status: "initializing",
          progress: 0,
          createdAt: serverTimestamp(),
          riskScore: 0,
          findings: []
        }),
        timeoutPromise
      ]) as any;

      // Navigate to progress page
      navigate(`/scans/${docRef.id}/progress`, { state: { target, type: scanType, options } });
    } catch (error: any) {
      console.error("Error starting scan:", error);
      setError(error.message || "Failed to start scan. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <DashboardLayout title="New Vulnerability Scan">
      <div className="max-w-3xl mx-auto">
        {error && (
          <div className="mb-6 p-4 bg-red-500/10 border border-red-500/50 rounded-lg text-red-500 flex items-center gap-2">
            <Activity size={20} />
            <span>{error}</span>
          </div>
        )}
        <div className="card space-y-8">
          
          {/* Target Input */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <label className="text-sm font-bold text-gray-400 uppercase tracking-wider flex items-center gap-2">
                <Target size={16} className="text-green-500" />
                Target Infrastructure
              </label>
              <span className="text-xs text-gray-500 font-mono">IPv4 / IPv6 / Hostname</span>
            </div>
            <div className="relative">
              <input
                type="text"
                value={target}
                onChange={(e) => setTarget(e.target.value)}
                placeholder="e.g., 192.168.1.1 or example.com"
                className="w-full bg-black/50 border border-gray-800 rounded-lg pl-4 pr-4 py-4 text-lg text-white font-mono focus:border-green-500 focus:ring-1 focus:ring-green-500 focus:outline-none transition-all"
              />
              <div className="absolute right-4 top-1/2 transform -translate-y-1/2">
                {target && <span className="text-green-500 text-xs font-bold uppercase tracking-wide">Ready</span>}
              </div>
            </div>
          </div>

          {/* Scan Type Selection */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div 
              onClick={() => setScanType('quick')}
              className={`cursor-pointer p-6 rounded-xl border-2 transition-all relative overflow-hidden ${
                scanType === 'quick' 
                  ? 'border-green-500 bg-green-500/5' 
                  : 'border-gray-800 bg-black/30 hover:border-gray-600'
              }`}
            >
              <div className="flex items-start justify-between mb-4">
                <Zap className={scanType === 'quick' ? 'text-green-500' : 'text-gray-500'} size={24} />
                {scanType === 'quick' && <div className="w-3 h-3 rounded-full bg-green-500 shadow-[0_0_10px_#22c55e]"></div>}
              </div>
              <h3 className="text-lg font-bold text-white mb-2">Quick Scan</h3>
              <p className="text-sm text-gray-400">Fast network discovery and port scanning. Ideal for initial reconnaissance.</p>
            </div>

            <div 
              onClick={() => setScanType('full')}
              className={`cursor-pointer p-6 rounded-xl border-2 transition-all relative overflow-hidden ${
                scanType === 'full' 
                  ? 'border-green-500 bg-green-500/5' 
                  : 'border-gray-800 bg-black/30 hover:border-gray-600'
              }`}
            >
              <div className="flex items-start justify-between mb-4">
                <Activity className={scanType === 'full' ? 'text-green-500' : 'text-gray-500'} size={24} />
                {scanType === 'full' && <div className="w-3 h-3 rounded-full bg-green-500 shadow-[0_0_10px_#22c55e]"></div>}
              </div>
              <h3 className="text-lg font-bold text-white mb-2">Full Diagnostic</h3>
              <p className="text-sm text-gray-400">Comprehensive vulnerability assessment including service enumeration.</p>
            </div>
          </div>

          {/* Advanced Options */}
          <div className="space-y-4 pt-4 border-t border-gray-800">
            <h4 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-4">Advanced Configuration</h4>
            
            <div className="grid gap-3">
              <label className="flex items-center justify-between p-4 rounded-lg bg-black/30 border border-gray-800 cursor-pointer hover:border-gray-700 transition-colors">
                <div className="flex items-center gap-3">
                  <Search size={18} className="text-gray-400" />
                  <div>
                    <span className="text-white font-medium block">Service Version Detection</span>
                    <span className="text-xs text-gray-500">Probe open ports to determine service/version info (-sV)</span>
                  </div>
                </div>
                <input 
                  type="checkbox" 
                  checked={options.versionDetection}
                  onChange={(e) => setOptions({...options, versionDetection: e.target.checked})}
                  className="w-5 h-5 accent-green-500"
                />
              </label>

              <label className="flex items-center justify-between p-4 rounded-lg bg-black/30 border border-gray-800 cursor-pointer hover:border-gray-700 transition-colors">
                <div className="flex items-center gap-3">
                  <Server size={18} className="text-gray-400" />
                  <div>
                    <span className="text-white font-medium block">OS Detection</span>
                    <span className="text-xs text-gray-500">Attempt to determine the operating system (-O)</span>
                  </div>
                </div>
                <input 
                  type="checkbox" 
                  checked={options.osDetection}
                  onChange={(e) => setOptions({...options, osDetection: e.target.checked})}
                  className="w-5 h-5 accent-green-500"
                />
              </label>

              <label className="flex items-center justify-between p-4 rounded-lg bg-black/30 border border-gray-800 cursor-pointer hover:border-gray-700 transition-colors">
                <div className="flex items-center gap-3">
                  <Shield size={18} className="text-gray-400" />
                  <div>
                    <span className="text-white font-medium block">OpenVAS Vulnerability Scan</span>
                    <span className="text-xs text-gray-500">Run full CVE analysis against detected services</span>
                  </div>
                </div>
                <input 
                  type="checkbox" 
                  checked={options.openvas}
                  onChange={(e) => setOptions({...options, openvas: e.target.checked})}
                  className="w-5 h-5 accent-green-500"
                />
              </label>
            </div>
          </div>

          {/* Authorization */}
          <div className="pt-6 border-t border-gray-800">
            <label className="flex items-start gap-3 cursor-pointer group">
              <div className="relative flex items-center">
                <input 
                  type="checkbox" 
                  checked={permission}
                  onChange={(e) => setPermission(e.target.checked)}
                  className="peer sr-only" 
                />
                <div className="w-5 h-5 border-2 border-gray-600 rounded peer-checked:bg-green-500 peer-checked:border-green-500 transition-all"></div>
                <svg className="absolute w-3 h-3 text-black left-1 top-1 opacity-0 peer-checked:opacity-100 pointer-events-none" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="20 6 9 17 4 12"></polyline>
                </svg>
              </div>
              <span className="text-sm text-gray-400 group-hover:text-gray-300 transition-colors leading-tight">
                I certify that I am authorized to scan this target and accept the <span className="text-green-500 underline">Rules of Engagement</span>.
                Unauthorized scanning is a violation of the Computer Fraud and Abuse Act.
              </span>
            </label>
          </div>

          <button
            onClick={handleStartScan}
            disabled={!target || !permission || loading}
            className="w-full btn-primary py-4 text-lg shadow-[0_0_30px_rgba(34,197,94,0.2)]"
          >
            {loading ? "Initializing..." : "Initiate Sequence"}
          </button>

        </div>
      </div>
    </DashboardLayout>
  );
};

export default ScanConfig;
