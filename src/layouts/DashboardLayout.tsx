import React from 'react';
import Sidebar from '../components/Sidebar';

interface DashboardLayoutProps {
  children: React.ReactNode;
  title?: string;
}

const DashboardLayout: React.FC<DashboardLayoutProps> = ({ children, title }) => {
  return (
    <div className="min-h-screen bg-background text-white flex">
      <Sidebar />
      <main className="flex-1 ml-64 p-8 overflow-y-auto h-screen">
        <div className="max-w-7xl mx-auto space-y-8">
          {title && (
            <header className="mb-8">
              <h1 className="text-3xl font-bold tracking-tight text-white font-mono">{title}</h1>
              <div className="h-1 w-20 bg-green-500 mt-2 rounded-full shadow-[0_0_10px_rgba(34,197,94,0.5)]"></div>
            </header>
          )}
          {children}
        </div>
      </main>
    </div>
  );
};

export default DashboardLayout;
