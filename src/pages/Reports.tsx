import React, { useEffect, useState } from 'react';
import DashboardLayout from '../layouts/DashboardLayout';
import { FileText, Download, Calendar } from 'lucide-react';
import { collection, query, where, getDocs, orderBy } from 'firebase/firestore';
import { db } from '../firebase';
import { useAuth } from '../contexts/AuthContext';
import { Link } from 'react-router-dom';

const Reports: React.FC = () => {
  const { currentUser } = useAuth();
  const [reports, setReports] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchReports = async () => {
      if (!currentUser) return;
      try {
        // Fetch completed scans as reports
        const q = query(
          collection(db, "scans"),
          where("userId", "==", currentUser.uid),
          where("status", "==", "completed"),
          orderBy("createdAt", "desc")
        );
        const querySnapshot = await getDocs(q);
        const data = querySnapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        }));
        setReports(data);
      } catch (error) {
        console.error("Error fetching reports:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchReports();
  }, [currentUser]);

  return (
    <DashboardLayout title="Security Reports">
      <div className="grid gap-6">
        {loading ? (
          <div className="text-gray-500">Loading reports...</div>
        ) : reports.length > 0 ? (
          reports.map((report) => (
            <div key={report.id} className="card flex flex-col md:flex-row items-center justify-between gap-6 hover:border-green-500/50 transition-colors">
              <div className="flex items-center gap-4 flex-1 w-full">
                <div className="p-4 bg-gray-800 rounded-lg">
                  <FileText className="text-gray-400" size={24} />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white mb-1">{report.target} Report</h3>
                  <div className="flex items-center gap-4 text-sm text-gray-400">
                    <span className="flex items-center gap-1">
                      <Calendar size={14} /> {report.createdAt?.toDate().toLocaleDateString()}
                    </span>
                    <span className="bg-gray-800 px-2 py-0.5 rounded text-xs font-mono uppercase">{report.type} Scan</span>
                  </div>
                </div>
              </div>
              
              <div className="flex items-center gap-3 w-full md:w-auto">
                <Link to={`/scans/${report.id}/results`} className="btn-secondary flex-1 md:flex-none justify-center">
                  View Online
                </Link>
                <button className="btn-primary flex-1 md:flex-none justify-center">
                  <Download size={18} className="mr-2" /> PDF
                </button>
              </div>
            </div>
          ))
        ) : (
          <div className="text-center py-12">
            <p className="text-gray-400">No reports generated yet.</p>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};

export default Reports;
