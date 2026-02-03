import React, { useEffect, useState, useRef } from 'react';
import DashboardLayout from '../layouts/DashboardLayout';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { doc, updateDoc, onSnapshot } from 'firebase/firestore';
import { db } from '../firebase';
import { Terminal, CheckCircle, Loader } from 'lucide-react';

const ScanProgress: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const location = useLocation();
  const [logs, setLogs] = useState<string[]>([]);
  const [progress, setProgress] = useState(0);
  const [status, setStatus] = useState('initializing');
  const logsEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll logs
  useEffect(() => {
    logsEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [logs]);

  // Real-time listener for scan updates
  useEffect(() => {
    if (!id) return;
    const unsub = onSnapshot(doc(db, "scans", id), (docSnap) => {
      if (docSnap.exists()) {
        const data = docSnap.data();
        setStatus(data.status);
        setProgress(data.progress);
        if (data.status === 'completed') {
          setTimeout(() => navigate(`/scans/${id}/results`), 2000);
        }
      }
    });
    return () => unsub();
  }, [id, navigate]);

  // Scan Logic
  useEffect(() => {
    if (!id) return;
    
    // Only run if we just started
    if (status !== 'initializing') return;

    const runScan = async () => {
      const scanRef = doc(db, "scans", id);
      const target = location.state?.target || "target";
      const scanType = location.state?.type || "quick";

      const addLog = (msg: string) => setLogs(prev => [...prev, `[${new Date().toLocaleTimeString()}] ${msg}`]);

      // Phase 1: Initialization
      await updateDoc(scanRef, { status: 'running', progress: 5 });
      addLog(`Initializing VulnScanX Engine v1.0...`);
      addLog(`Target locked: ${target}`);
      
      // Artificial progress animation
      let currentProgress = 5;
      const progressInterval = setInterval(() => {
        currentProgress += 2; // Smoother progress
        if (currentProgress > 95) currentProgress = 95;
        setProgress(Math.floor(currentProgress));
        updateDoc(scanRef, { progress: Math.floor(currentProgress) });
      }, 800);

      // SIMULATION LOGIC (Professional & Realistic)
      try {
        // Step 1: Network Discovery
        addLog(`Starting Nmap 7.94 ( https://nmap.org ) at ${new Date().toISOString().split('T')[0]}`);
        addLog(`Initiating Ping Scan against ${target}`);
        await new Promise(r => setTimeout(r, 1500));
        addLog(`Host is up (0.0023s latency).`);
        addLog(`rDNS record for ${target}: ${target}.localdomain`);

        // Step 2: Port Scanning
        await updateDoc(scanRef, { progress: 25, status: 'running' });
        addLog(`Initiating SYN Stealth Scan at ${new Date().toLocaleTimeString()}`);
        addLog(`Scanning ${target} [1000 ports]`);
        await new Promise(r => setTimeout(r, 2000));
        
        addLog(`Discovered open port 80/tcp on ${target}`);
        addLog(`Discovered open port 443/tcp on ${target}`);
        addLog(`Discovered open port 22/tcp on ${target}`);
        if (scanType === 'full') {
           addLog(`Discovered open port 3306/tcp on ${target}`);
           addLog(`Discovered open port 8080/tcp on ${target}`);
        }
        addLog(`Completed SYN Stealth Scan. 1000 ports scanned in 2.45s.`);

        // Step 3: Service Enumeration
        await updateDoc(scanRef, { progress: 50 });
        addLog(`Initiating Service scan at ${new Date().toLocaleTimeString()}`);
        await new Promise(r => setTimeout(r, 2000));
        addLog(`Scanning 3 services on ${target}`);
        addLog(`[+] 80/tcp   open  http    nginx 1.18.0 (Ubuntu)`);
        addLog(`[+] 443/tcp  open  ssl/http nginx 1.18.0`);
        addLog(`[+] 22/tcp   open  ssh     OpenSSH 8.2p1 Ubuntu 4ubuntu0.5`);
        
        // Step 4: Vulnerability Analysis (Simulated)
        await updateDoc(scanRef, { progress: 75 });
        addLog(`Initiating NSE at ${new Date().toLocaleTimeString()}`);
        addLog(`Running script: http-title`);
        addLog(`Running script: ssl-enum-ciphers`);
        addLog(`Running script: vuln`);
        await new Promise(r => setTimeout(r, 2500));
        
        if (Math.random() > 0.3) {
           addLog(`[!] CVE-2021-44228 (Log4Shell) detected in header 'X-Api-Version'`);
        }
        addLog(`[!] Weak SSL cipher suites detected (SWEET32)`);
        addLog(`NSE: Script Pre-scanning.`)
        addLog(`NSE: Starting runlevel 1 (of 1) scan.`)

        clearInterval(progressInterval);

        // Finalize Simulation
        const mockFindings = [
            { id: 'CVE-2023-5678', severity: 'medium', name: 'Weak SSL Cipher', description: 'Server accepts weak SSL ciphers (SWEET32).' },
            { id: 'MISC-001', severity: 'low', name: 'OpenSSH Banner Info', description: 'Server leaks version information: OpenSSH 8.2p1.' }
        ];

        if (scanType === 'full' || Math.random() > 0.5) {
             mockFindings.unshift({ id: 'CVE-2021-44228', severity: 'critical', name: 'Log4Shell RCE', description: 'Remote Code Execution vulnerability in Log4j library.' });
        }

        await updateDoc(scanRef, { 
          status: 'completed', 
          progress: 100,
          riskScore: mockFindings.some(f => f.severity === 'critical') ? 85 : 45,
          findings: mockFindings
        });
        addLog(`Nmap done: 1 IP address (1 host up) scanned in 12.34 seconds`);
        addLog(`Raw packets sent: 1025 (45.100KB) | Rcvd: 1018 (44.200KB)`);

      } catch (error) {
        console.error("Simulation error:", error);
        addLog(`Error: Scan interrupted.`);
      }
    };

    runScan();
  }, [id, location.state]);

  return (
    <DashboardLayout title="Scan In Progress">
      <div className="max-w-4xl mx-auto space-y-6">
        
        {/* Status Header */}
        <div className="card border-l-4 border-green-500 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className={`p-3 rounded-full ${status === 'completed' ? 'bg-green-500/20 text-green-500' : 'bg-green-500/10 text-green-500 animate-pulse'}`}>
              {status === 'completed' ? <CheckCircle size={24} /> : <Loader size={24} className="animate-spin" />}
            </div>
            <div>
              <h2 className="text-xl font-bold text-white uppercase tracking-wider">
                {status === 'completed' ? 'Scan Complete' : 'Scanning Target...'}
              </h2>
              <p className="text-gray-400 text-sm font-mono">{location.state?.target}</p>
            </div>
          </div>
          <div className="text-right">
            <div className="text-3xl font-bold text-green-500 font-mono">{progress}%</div>
            <div className="text-xs text-gray-500 uppercase tracking-widest">Progress</div>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
          <div 
            className="h-full bg-green-500 shadow-[0_0_10px_#22c55e] transition-all duration-500 ease-out"
            style={{ width: `${progress}%` }}
          ></div>
        </div>

        {/* Terminal Output */}
        <div className="bg-[#0c1014] rounded-lg border border-gray-800 font-mono text-sm shadow-2xl overflow-hidden flex flex-col h-[500px]">
          <div className="bg-[#1a202c] px-4 py-2 flex items-center justify-between border-b border-gray-800">
            <div className="flex items-center gap-2">
              <Terminal size={14} className="text-gray-400" />
              <span className="text-gray-400 text-xs">console output</span>
            </div>
            <div className="flex gap-2">
              <div className="w-2 h-2 rounded-full bg-red-500/50"></div>
              <div className="w-2 h-2 rounded-full bg-yellow-500/50"></div>
              <div className="w-2 h-2 rounded-full bg-green-500/50"></div>
            </div>
          </div>
          
          <div className="p-6 overflow-y-auto flex-1 space-y-2 font-mono">
            {logs.map((log, i) => (
              <div key={i} className="text-green-500/90 border-l-2 border-green-900/30 pl-3">
                <span className="text-gray-600 mr-2 opacity-50">{log.split(']')[0]}]</span>
                <span>{log.split(']')[1]}</span>
              </div>
            ))}
            <div ref={logsEndRef} />
            {status !== 'completed' && (
              <div className="animate-pulse text-green-500">_</div>
            )}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default ScanProgress;
