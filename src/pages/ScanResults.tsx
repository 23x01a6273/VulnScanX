import React, { useEffect, useState } from 'react';
import DashboardLayout from '../layouts/DashboardLayout';
import { useParams, Link } from 'react-router-dom';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../firebase';
import { FileText, Download, ChevronRight, CheckCircle, AlertOctagon } from 'lucide-react';

interface Finding {
  id: string;
  severity: 'critical' | 'high' | 'medium' | 'low';
  name: string;
  description: string;
}

interface ScanData {
  target: string;
  status: string;
  progress: number;
  riskScore: number;
  createdAt: any;
  findings: Finding[];
}

const ScanResults: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [scan, setScan] = useState<ScanData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchScan = async () => {
      if (!id) return;
      try {
        const docSnap = await getDoc(doc(db, "scans", id));
        if (docSnap.exists()) {
          setScan(docSnap.data() as ScanData);
        }
      } catch (error) {
        console.error("Error fetching scan results:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchScan();
  }, [id]);

  if (loading) return <DashboardLayout><div className="text-white">Loading results...</div></DashboardLayout>;
  if (!scan) return <DashboardLayout><div className="text-white">Scan not found</div></DashboardLayout>;

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical': return 'text-red-500 bg-red-500/10 border-red-500/20';
      case 'high': return 'text-orange-500 bg-orange-500/10 border-orange-500/20';
      case 'medium': return 'text-yellow-500 bg-yellow-500/10 border-yellow-500/20';
      case 'low': return 'text-green-500 bg-green-500/10 border-green-500/20';
      default: return 'text-gray-500 bg-gray-500/10 border-gray-500/20';
    }
  };

  return (
    <DashboardLayout title="Scan Results">
      <div className="space-y-8">
        
        {/* Header Summary */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="col-span-2 card flex flex-col justify-center">
            <h2 className="text-2xl font-bold text-white mb-2">{scan.target}</h2>
            <div className="flex items-center gap-4 text-sm text-gray-400 font-mono">
              <span className="flex items-center gap-2">
                <CheckCircle size={14} className="text-green-500" /> 
                Completed on {scan.createdAt?.toDate().toLocaleDateString()}
              </span>
              <span className="w-1 h-1 bg-gray-600 rounded-full"></span>
              <span>Duration: 2m 14s</span>
            </div>
          </div>
          
          <div className="card flex items-center justify-between bg-gradient-to-br from-red-900/20 to-black border-red-900/50">
            <div>
              <p className="text-gray-400 text-sm font-mono uppercase">Risk Score</p>
              <div className="text-4xl font-bold text-white mt-1">{scan.riskScore}/100</div>
            </div>
            <div className="w-16 h-16 rounded-full border-4 border-red-500 flex items-center justify-center">
              <AlertOctagon size={32} className="text-red-500" />
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap gap-4">
          <Link to={`/reports/${id}`} className="btn-primary">
            <FileText size={18} className="mr-2" /> View Detailed Report
          </Link>
          <button className="btn-secondary">
            <Download size={18} className="mr-2" /> Download PDF
          </button>
          <button className="btn-secondary">
            <Download size={18} className="mr-2" /> Download JSON
          </button>
        </div>

        {/* Vulnerability Table */}
        <div className="card p-0 overflow-hidden">
          <div className="p-6 border-b border-gray-800 flex justify-between items-center">
            <h3 className="font-bold text-lg text-white">Detected Vulnerabilities</h3>
            <span className="bg-red-500 text-black text-xs font-bold px-2 py-1 rounded">{scan.findings.length} Issues Found</span>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-black/30 text-gray-400 text-xs uppercase font-mono">
                <tr>
                  <th className="p-4">Severity</th>
                  <th className="p-4">Vulnerability Name</th>
                  <th className="p-4">CVE ID</th>
                  <th className="p-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-800">
                {scan.findings.map((finding, idx) => (
                  <tr key={idx} className="hover:bg-white/5 transition-colors">
                    <td className="p-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-bold border ${getSeverityColor(finding.severity)} uppercase`}>
                        {finding.severity}
                      </span>
                    </td>
                    <td className="p-4">
                      <div className="font-medium text-white">{finding.name}</div>
                      <div className="text-xs text-gray-500 mt-1 truncate max-w-md">{finding.description}</div>
                    </td>
                    <td className="p-4 text-gray-400 font-mono text-sm">{finding.id}</td>
                    <td className="p-4 text-right">
                      <Link to={`/reports/${id}#${finding.id}`} className="text-green-500 hover:text-green-400 inline-flex items-center text-sm font-medium">
                        Details <ChevronRight size={14} />
                      </Link>
                    </td>
                  </tr>
                ))}
                {scan.findings.length === 0 && (
                  <tr>
                    <td colSpan={4} className="p-8 text-center text-gray-500">
                      <CheckCircle size={32} className="mx-auto mb-2 text-green-500" />
                      No vulnerabilities detected. Good job!
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default ScanResults;
