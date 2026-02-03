import React, { useEffect, useState } from 'react';
import DashboardLayout from '../layouts/DashboardLayout';
import { useAuth } from '../contexts/AuthContext';
import { db } from '../firebase';
import { collection, getDocs, updateDoc, doc, query, orderBy, limit } from 'firebase/firestore';
import { Users, Activity, Shield, Ban, CheckCircle, Search } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface UserData {
  id: string;
  email: string;
  displayName: string;
  role: string;
  disabled: boolean;
  createdAt: any;
}

interface LogData {
  id: string;
  action: string;
  user: string;
  timestamp: any;
}

const Admin: React.FC = () => {
  const { userRole, currentUser } = useAuth();
  const navigate = useNavigate();
  const [users, setUsers] = useState<UserData[]>([]);
  const [logs, setLogs] = useState<LogData[]>([]);
  const [stats, setStats] = useState({ totalUsers: 0, totalScans: 0, activeIncidents: 0 });
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    // Simple role check
    if (!loading && userRole !== 'admin') {
      // navigate('/dashboard'); // Uncomment to enforce redirect
    }
  }, [userRole, loading, navigate]);

  useEffect(() => {
    const fetchData = async () => {
      if (!currentUser) return;
      
      try {
        // Fetch Users
        const usersSnap = await getDocs(collection(db, "users"));
        const usersData = usersSnap.docs.map(doc => ({ id: doc.id, ...doc.data() })) as UserData[];
        setUsers(usersData);

        // Fetch Logs (simulated from scans for now)
        const scansSnap = await getDocs(query(collection(db, "scans"), orderBy("createdAt", "desc"), limit(10)));
        const logsData = scansSnap.docs.map(doc => ({
          id: doc.id,
          action: `Scan initiated: ${doc.data().type}`,
          user: doc.data().userId, // In real app, resolve to name
          timestamp: doc.data().createdAt
        })) as LogData[];
        setLogs(logsData);

        // Stats
        setStats({
          totalUsers: usersSnap.size,
          totalScans: scansSnap.size, // This is just a sample, real count would need aggregation
          activeIncidents: 3 // Mocked
        });

      } catch (error) {
        console.error("Error fetching admin data:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [currentUser]);

  const toggleUserStatus = async (userId: string, currentStatus: boolean) => {
    try {
      await updateDoc(doc(db, "users", userId), {
        disabled: !currentStatus
      });
      setUsers(users.map(u => u.id === userId ? { ...u, disabled: !currentStatus } : u));
    } catch (error) {
      console.error("Error updating user:", error);
    }
  };

  const filteredUsers = users.filter(u => 
    u.email.toLowerCase().includes(searchTerm.toLowerCase()) || 
    u.displayName?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) return <DashboardLayout><div className="text-white">Loading admin panel...</div></DashboardLayout>;

  // If not admin (and not loading), show access denied
  if (userRole !== 'admin') {
    return (
      <DashboardLayout>
        <div className="flex flex-col items-center justify-center h-[60vh] text-center">
          <Shield size={64} className="text-red-500 mb-4" />
          <h1 className="text-3xl font-bold text-white mb-2">Access Denied</h1>
          <p className="text-gray-400">You do not have permission to view this page.</p>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout title="Admin Console">
      <div className="space-y-8">
        
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="card bg-gradient-to-br from-green-900/20 to-black border-green-500/30">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-green-500/20 rounded-lg text-green-500">
                <Users size={24} />
              </div>
              <div>
                <p className="text-gray-400 text-sm uppercase">Total Users</p>
                <h3 className="text-2xl font-bold text-white">{stats.totalUsers}</h3>
              </div>
            </div>
          </div>
          <div className="card bg-gradient-to-br from-blue-900/20 to-black border-blue-500/30">
             <div className="flex items-center gap-4">
              <div className="p-3 bg-blue-500/20 rounded-lg text-blue-500">
                <Activity size={24} />
              </div>
              <div>
                <p className="text-gray-400 text-sm uppercase">Total Scans</p>
                <h3 className="text-2xl font-bold text-white">{stats.totalScans}</h3>
              </div>
            </div>
          </div>
          <div className="card bg-gradient-to-br from-red-900/20 to-black border-red-500/30">
             <div className="flex items-center gap-4">
              <div className="p-3 bg-red-500/20 rounded-lg text-red-500">
                <Shield size={24} />
              </div>
              <div>
                <p className="text-gray-400 text-sm uppercase">Active Incidents</p>
                <h3 className="text-2xl font-bold text-white">{stats.activeIncidents}</h3>
              </div>
            </div>
          </div>
        </div>

        {/* User Management */}
        <div className="card p-0 overflow-hidden">
          <div className="p-6 border-b border-gray-800 flex flex-col md:flex-row justify-between items-center gap-4">
            <h3 className="font-bold text-lg text-white">User Management</h3>
            <div className="relative w-full md:w-64">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500" size={14} />
              <input 
                type="text" 
                placeholder="Search users..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-black/50 border border-gray-800 rounded text-sm pl-9 pr-3 py-1.5 text-white focus:border-green-500 focus:outline-none"
              />
            </div>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-black/30 text-gray-400 text-xs uppercase font-mono">
                <tr>
                  <th className="p-4">User</th>
                  <th className="p-4">Role</th>
                  <th className="p-4">Status</th>
                  <th className="p-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-800">
                {filteredUsers.map((user) => (
                  <tr key={user.id} className="hover:bg-white/5 transition-colors">
                    <td className="p-4">
                      <div className="font-medium text-white">{user.displayName || 'No Name'}</div>
                      <div className="text-xs text-gray-500">{user.email}</div>
                    </td>
                    <td className="p-4">
                      <span className={`px-2 py-0.5 rounded text-xs font-mono uppercase ${user.role === 'admin' ? 'bg-purple-500/20 text-purple-400 border border-purple-500/30' : 'bg-gray-800 text-gray-400'}`}>
                        {user.role || 'user'}
                      </span>
                    </td>
                    <td className="p-4">
                      <span className={`flex items-center gap-1 text-xs font-bold ${user.disabled ? 'text-red-500' : 'text-green-500'}`}>
                        {user.disabled ? <Ban size={12} /> : <CheckCircle size={12} />}
                        {user.disabled ? 'Disabled' : 'Active'}
                      </span>
                    </td>
                    <td className="p-4 text-right">
                      <button 
                        onClick={() => toggleUserStatus(user.id, user.disabled)}
                        className={`text-xs px-3 py-1 rounded border transition-colors ${
                          user.disabled 
                            ? 'border-green-500/30 text-green-500 hover:bg-green-500/10' 
                            : 'border-red-500/30 text-red-500 hover:bg-red-500/10'
                        }`}
                      >
                        {user.disabled ? 'Enable' : 'Disable'}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* System Logs */}
        <div className="card">
          <h3 className="font-bold text-lg text-white mb-4">Recent System Activity</h3>
          <div className="space-y-4 font-mono text-sm">
            {logs.map((log, idx) => (
              <div key={idx} className="flex items-start gap-3 pb-3 border-b border-gray-800 last:border-0 last:pb-0">
                <div className="text-green-500 mt-1">➜</div>
                <div>
                  <div className="text-gray-300">{log.action}</div>
                  <div className="text-gray-600 text-xs">
                    User: {log.user} • {log.timestamp?.toDate().toLocaleString()}
                  </div>
                </div>
              </div>
            ))}
            {logs.length === 0 && <div className="text-gray-500 italic">No recent logs.</div>}
          </div>
        </div>

      </div>
    </DashboardLayout>
  );
};

export default Admin;
