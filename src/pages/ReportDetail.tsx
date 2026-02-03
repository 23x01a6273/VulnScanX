import React, { useEffect, useState } from 'react';
import DashboardLayout from '../layouts/DashboardLayout';
import { useParams, Link } from 'react-router-dom';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../firebase';
import { ChevronLeft, AlertTriangle, Shield, ExternalLink } from 'lucide-react';

const ReportDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [report, setReport] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchReport = async () => {
      if (!id) return;
      try {
        const docSnap = await getDoc(doc(db, "scans", id));
        if (docSnap.exists()) {
          setReport(docSnap.data());
        }
      } catch (error) {
        console.error("Error fetching report:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchReport();
  }, [id]);

  if (loading) return <DashboardLayout><div className="text-white">Loading report...</div></DashboardLayout>;
  if (!report) return <DashboardLayout><div className="text-white">Report not found</div></DashboardLayout>;

  return (
    <DashboardLayout title={`Report: ${report.target}`}>
      <div className="space-y-8">
        <Link to="/reports" className="text-gray-400 hover:text-white flex items-center gap-2 mb-4">
          <ChevronLeft size={16} /> Back to Reports
        </Link>

        {/* Executive Summary */}
        <div className="card">
          <h2 className="text-xl font-bold text-white mb-4">Executive Summary</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-4 bg-black/30 rounded border border-gray-800">
              <div className="text-sm text-gray-500 mb-1">Scan Date</div>
              <div className="text-white font-mono">{report.createdAt?.toDate().toLocaleString()}</div>
            </div>
            <div className="p-4 bg-black/30 rounded border border-gray-800">
              <div className="text-sm text-gray-500 mb-1">Total Issues</div>
              <div className="text-white font-mono">{report.findings?.length || 0} Vulnerabilities</div>
            </div>
            <div className="p-4 bg-black/30 rounded border border-gray-800">
              <div className="text-sm text-gray-500 mb-1">Security Grade</div>
              <div className={`text-xl font-bold ${report.riskScore > 50 ? 'text-red-500' : 'text-green-500'}`}>
                {report.riskScore > 75 ? 'F' : report.riskScore > 50 ? 'D' : report.riskScore > 25 ? 'B' : 'A'}
              </div>
            </div>
          </div>
        </div>

        {/* Detailed Findings */}
        <div className="space-y-6">
          <h2 className="text-xl font-bold text-white">Detailed Findings</h2>
          {report.findings?.map((finding: any, idx: number) => (
            <div key={idx} id={finding.id} className="card border-l-4 border-l-red-500">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-lg font-bold text-white flex items-center gap-3">
                    {finding.name}
                    <span className="text-xs px-2 py-0.5 rounded bg-red-500/10 text-red-500 border border-red-500/20 uppercase">{finding.severity}</span>
                  </h3>
                  <p className="text-gray-400 text-sm mt-1 font-mono">{finding.id}</p>
                </div>
                <div className="text-red-500">
                  <AlertTriangle size={24} />
                </div>
              </div>
              
              <div className="space-y-4">
                <div>
                  <h4 className="text-sm font-bold text-gray-300 uppercase tracking-wider mb-1">Description</h4>
                  <p className="text-gray-400 text-sm leading-relaxed">{finding.description}</p>
                </div>
                
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="text-sm font-bold text-gray-300 uppercase tracking-wider mb-1">Impact</h4>
                    <p className="text-gray-400 text-sm">High. Could allow unauthorized access to sensitive data.</p>
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-gray-300 uppercase tracking-wider mb-1">Remediation</h4>
                    <p className="text-gray-400 text-sm">Update to the latest version immediately.</p>
                  </div>
                </div>

                <div className="pt-4 border-t border-gray-800">
                  <a href={`https://nvd.nist.gov/vuln/detail/${finding.id}`} target="_blank" rel="noopener noreferrer" className="text-green-500 hover:underline text-sm flex items-center gap-1">
                    View CVE Reference <ExternalLink size={12} />
                  </a>
                </div>
              </div>
            </div>
          ))}
          
          {(!report.findings || report.findings.length === 0) && (
             <div className="card flex flex-col items-center justify-center py-12 text-center">
               <Shield size={48} className="text-green-500 mb-4" />
               <h3 className="text-xl font-bold text-white">System Secure</h3>
               <p className="text-gray-400 mt-2">No vulnerabilities were detected during this scan.</p>
             </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
};

export default ReportDetail;
