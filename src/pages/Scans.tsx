import React, { useEffect, useState } from 'react';
import DashboardLayout from '../layouts/DashboardLayout';
import { Link } from 'react-router-dom';
import { collection, query, where, getDocs, orderBy } from 'firebase/firestore';
import { db } from '../firebase';
import { useAuth as useAuthContext } from '../contexts/AuthContext';
import { Clock, CheckCircle, ChevronRight, Search } from 'lucide-react';

interface ScanHistoryItem {
  id: string;
  target: string;
  status: string;
  riskScore: number;
  createdAt: any;
  type: string;
}

const Scans: React.FC = () => {
  const { currentUser } = useAuthContext();
  const [scans, setScans] = useState<ScanHistoryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const fetchScans = async () => {
      if (!currentUser) return;
      try {
        const q = query(
          collection(db, "scans"),
          where("userId", "==", currentUser.uid),
          orderBy("createdAt", "desc")
        );
        const querySnapshot = await getDocs(q);
        const scanData = querySnapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        })) as ScanHistoryItem[];
        setScans(scanData);
      } catch (error) {
        console.error("Error fetching scan history:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchScans();
  }, [currentUser]);

  const filteredScans = scans.filter(scan => 
    scan.target.toLowerCase().includes(searchTerm.toLowerCase()) ||
    scan.status.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <DashboardLayout title="Scan History">
      <div className="space-y-6">
        
        {/* Filter Bar */}
        <div className="flex flex-col md:flex-row gap-4 justify-between items-center">
          <div className="relative w-full md:w-96">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500" size={18} />
            <input 
              type="text" 
              placeholder="Search scans..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-black/50 border border-gray-800 rounded-lg pl-10 pr-4 py-2 text-white focus:border-green-500 focus:outline-none"
            />
          </div>
          <Link to="/scan/new" className="btn-primary whitespace-nowrap">
            New Scan
          </Link>
        </div>

        {/* Scans List */}
        <div className="space-y-4">
          {loading ? (
            <div className="text-center text-gray-500 py-12">Loading history...</div>
          ) : filteredScans.length > 0 ? (
            filteredScans.map((scan) => (
              <div key={scan.id} className="card p-0 hover:border-green-500/50 transition-colors group">
                <Link to={`/scans/${scan.id}/results`} className="block p-6">
                  <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                    
                    {/* Left: Info */}
                    <div className="flex items-center gap-4 flex-1">
                      <div className={`p-3 rounded-full ${scan.status === 'completed' ? 'bg-green-500/10 text-green-500' : 'bg-yellow-500/10 text-yellow-500'}`}>
                        {scan.status === 'completed' ? <CheckCircle size={24} /> : <Clock size={24} />}
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-white group-hover:text-green-500 transition-colors">{scan.target}</h3>
                        <div className="flex items-center gap-3 text-sm text-gray-400 mt-1">
                          <span className="uppercase font-mono text-xs border border-gray-700 rounded px-1.5 py-0.5">{scan.type}</span>
                          <span>{scan.createdAt?.toDate().toLocaleString()}</span>
                        </div>
                      </div>
                    </div>

                    {/* Right: Stats & Arrow */}
                    <div className="flex items-center gap-8">
                      <div className="text-right hidden md:block">
                        <div className="text-sm text-gray-400">Risk Score</div>
                        <div className={`text-xl font-bold ${scan.riskScore > 50 ? 'text-red-500' : 'text-green-500'}`}>
                          {scan.riskScore}
                        </div>
                      </div>
                      <ChevronRight className="text-gray-600 group-hover:text-green-500 transition-colors" />
                    </div>

                  </div>
                </Link>
              </div>
            ))
          ) : (
            <div className="text-center py-12 card border-dashed border-gray-800">
              <div className="w-16 h-16 bg-gray-800/50 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="text-gray-600" size={32} />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">No scans found</h3>
              <p className="text-gray-400 mb-6">Start your first vulnerability scan to see results here.</p>
              <Link to="/scan/new" className="btn-primary">Start New Scan</Link>
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Scans;
