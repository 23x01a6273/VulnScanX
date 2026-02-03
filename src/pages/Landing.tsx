import React from 'react';
import { Link } from 'react-router-dom';
import { Shield, CheckCircle, Activity, Server, FileText } from 'lucide-react';
import { motion } from 'framer-motion';

const Landing: React.FC = () => {
  return (
    <div className="min-h-screen bg-background text-white selection:bg-green-500 selection:text-black">
      {/* Sticky Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-md border-b border-white/5">
        <div className="container mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Shield className="w-8 h-8 text-green-500" />
            <span className="text-xl font-bold font-mono tracking-tighter">VulnScanX</span>
          </div>
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-400">
            <a href="#features" className="hover:text-green-500 transition-colors">Features</a>
            <a href="#about" className="hover:text-green-500 transition-colors">About</a>
            <a href="#contact" className="hover:text-green-500 transition-colors">Contact</a>
          </nav>
          <div className="flex items-center gap-4">
            <Link to="/login" className="text-sm font-medium text-white hover:text-green-500 transition-colors">Login</Link>
            <Link to="/signup" className="btn-primary py-2 px-4 text-xs">Get Started</Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-32 pb-20 relative overflow-hidden">
        <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8 relative z-10">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6">
                Scan. <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-green-600">Detect.</span> Secure.
              </h1>
              <p className="text-xl text-gray-400 max-w-lg leading-relaxed">
                Enterprise-grade vulnerability scanning powered by Nmap & OpenVAS. Secure your infrastructure with automated detection and real-time reporting.
              </p>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <Link to="/signup" className="btn-primary text-base px-8 py-4">
                Start Scanning
              </Link>
              <button className="btn-secondary text-base px-8 py-4">
                View Demo
              </button>
            </motion.div>
            
            <p className="text-sm text-gray-500 flex items-center gap-2">
              <CheckCircle size={14} className="text-green-500" /> No credit card required 
              <span className="mx-2">•</span> 
              <CheckCircle size={14} className="text-green-500" /> 14-day free trial
            </p>
          </div>

          {/* Terminal Animation */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="absolute -inset-1 bg-gradient-to-r from-green-500 to-teal-500 rounded-lg blur opacity-20"></div>
            <div className="relative bg-[#0c1014] rounded-lg border border-gray-800 shadow-2xl overflow-hidden font-mono text-sm">
              <div className="bg-[#1a202c] px-4 py-3 flex items-center gap-2 border-b border-gray-800">
                <div className="w-3 h-3 rounded-full bg-red-500"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                <div className="w-3 h-3 rounded-full bg-green-500"></div>
                <div className="ml-4 text-gray-500 text-xs">root@vulnscanx:~</div>
              </div>
              <div className="p-6 text-gray-300 space-y-2 h-[400px] overflow-hidden">
                <div className="flex gap-2">
                  <span className="text-green-500">➜</span>
                  <span>nmap -sV -p- 192.168.1.10</span>
                </div>
                <div className="text-gray-500">Starting Nmap 7.92 ( https://nmap.org ) at 2024-03-15 10:24 UTC</div>
                <div>Nmap scan report for target-server (192.168.1.10)</div>
                <div>Host is up (0.00042s latency).</div>
                <br />
                <div className="grid grid-cols-[80px_100px_1fr] gap-4 font-bold text-gray-400 border-b border-gray-800 pb-2 mb-2">
                  <span>PORT</span><span>STATE</span><span>SERVICE</span>
                </div>
                <div className="grid grid-cols-[80px_100px_1fr] gap-4">
                  <span className="text-green-400">22/tcp</span><span className="text-green-500">open</span><span>ssh OpenSSH 8.2p1</span>
                </div>
                <div className="grid grid-cols-[80px_100px_1fr] gap-4">
                  <span className="text-green-400">80/tcp</span><span className="text-green-500">open</span><span>http nginx 1.18.0</span>
                </div>
                <div className="grid grid-cols-[80px_100px_1fr] gap-4">
                  <span className="text-green-400">443/tcp</span><span className="text-green-500">open</span><span>ssl/http nginx 1.18.0</span>
                </div>
                <br />
                <div className="text-yellow-500">[!] VULNERABILITY DETECTED: CVE-2021-23017</div>
                <div className="text-red-500 font-bold">[!!] CRITICAL: CVE-2021-31166 (Score: 9.8)</div>
                <div className="text-gray-500 animate-pulse">Scanning in progress...</div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Core Capabilities */}
      <section id="features" className="py-20 bg-black/30">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="card group hover:border-green-500/50 transition-colors">
              <div className="w-12 h-12 bg-green-500/10 rounded-lg flex items-center justify-center mb-6 group-hover:bg-green-500/20 transition-colors">
                <Activity className="text-green-500" size={24} />
              </div>
              <h3 className="text-xl font-bold mb-3 text-white">Nmap Port Scanning</h3>
              <p className="text-gray-400">Comprehensive port discovery and service fingerprinting to map your attack surface instantly.</p>
            </div>
            <div className="card group hover:border-green-500/50 transition-colors">
              <div className="w-12 h-12 bg-green-500/10 rounded-lg flex items-center justify-center mb-6 group-hover:bg-green-500/20 transition-colors">
                <Server className="text-green-500" size={24} />
              </div>
              <h3 className="text-xl font-bold mb-3 text-white">OpenVAS Detection</h3>
              <p className="text-gray-400">Integrated OpenVAS engine checks for over 50,000 known vulnerabilities and CVEs.</p>
            </div>
            <div className="card group hover:border-green-500/50 transition-colors">
              <div className="w-12 h-12 bg-green-500/10 rounded-lg flex items-center justify-center mb-6 group-hover:bg-green-500/20 transition-colors">
                <FileText className="text-green-500" size={24} />
              </div>
              <h3 className="text-xl font-bold mb-3 text-white">Automated Reporting</h3>
              <p className="text-gray-400">Generate detailed PDF and JSON reports with remediation steps for your security team.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32">
        <div className="container mx-auto px-6 max-w-4xl text-center">
          <div className="bg-gradient-to-b from-gray-900 to-black border border-gray-800 rounded-2xl p-12 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-green-500 to-transparent"></div>
            <h2 className="text-4xl font-bold mb-6 text-white">Ready to secure your infrastructure?</h2>
            <p className="text-gray-400 mb-8 text-lg">Join thousands of security professionals using VulnScanX to monitor their assets.</p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input type="email" placeholder="Enter your work email" className="bg-black/50 border-gray-700" />
              <button className="btn-primary whitespace-nowrap">Get Early Access</button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-800 py-12 bg-black">
        <div className="container mx-auto px-6 grid md:grid-cols-4 gap-12">
          <div className="col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <Shield className="w-6 h-6 text-green-500" />
              <span className="text-lg font-bold font-mono">VulnScanX</span>
            </div>
            <p className="text-gray-500 text-sm">
              Advanced vulnerability scanning platform for the modern web.
            </p>
          </div>
          <div>
            <h4 className="font-bold text-white mb-4">Product</h4>
            <ul className="space-y-2 text-sm text-gray-500">
              <li><a href="#" className="hover:text-green-500">Features</a></li>
              <li><a href="#" className="hover:text-green-500">Pricing</a></li>
              <li><a href="#" className="hover:text-green-500">Integrations</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-white mb-4">Resources</h4>
            <ul className="space-y-2 text-sm text-gray-500">
              <li><a href="#" className="hover:text-green-500">Documentation</a></li>
              <li><a href="#" className="hover:text-green-500">API Reference</a></li>
              <li><a href="#" className="hover:text-green-500">Blog</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-white mb-4">Legal</h4>
            <ul className="space-y-2 text-sm text-gray-500">
              <li><a href="#" className="hover:text-green-500">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-green-500">Terms of Service</a></li>
            </ul>
          </div>
        </div>
        <div className="container mx-auto px-6 mt-12 pt-8 border-t border-gray-900 text-center text-gray-600 text-sm">
          © 2024 VulnScanX. All rights reserved.
        </div>
      </footer>
    </div>
  );
};

export default Landing;
