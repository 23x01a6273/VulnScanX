import React, { useState } from 'react';
import DashboardLayout from '../layouts/DashboardLayout';
import { useAuth } from '../contexts/AuthContext';
import { User, Mail, Lock, LogOut, Shield } from 'lucide-react';
import { updateProfile, updatePassword } from 'firebase/auth';

const Profile: React.FC = () => {
  const { currentUser, logout, userRole } = useAuth();
  const [name, setName] = useState(currentUser?.displayName || '');
  const [newPassword, setNewPassword] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser) return;
    setError('');
    setMessage('');

    try {
      if (name !== currentUser.displayName) {
        await updateProfile(currentUser, { displayName: name });
      }
      if (newPassword) {
        await updatePassword(currentUser, newPassword);
      }
      setMessage('Profile updated successfully');
    } catch (err: any) {
      setError('Failed to update profile: ' + err.message);
    }
  };

  return (
    <DashboardLayout title="User Profile">
      <div className="max-w-2xl mx-auto space-y-8">
        
        {/* Profile Card */}
        <div className="card">
          <div className="flex items-center gap-6 mb-8 pb-8 border-b border-gray-800">
            <div className="w-24 h-24 bg-gradient-to-br from-green-500 to-green-800 rounded-full flex items-center justify-center text-4xl font-bold text-white shadow-[0_0_20px_rgba(34,197,94,0.3)]">
              {currentUser?.displayName?.charAt(0) || <User />}
            </div>
            <div>
              <h2 className="text-2xl font-bold text-white">{currentUser?.displayName}</h2>
              <p className="text-gray-400">{currentUser?.email}</p>
              <div className="mt-2 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-green-500/10 border border-green-500/20 text-green-500 text-xs font-bold uppercase tracking-wide">
                <Shield size={12} /> {userRole || 'User'} Access
              </div>
            </div>
          </div>

          <form onSubmit={handleUpdateProfile} className="space-y-6">
            {error && <div className="p-3 bg-red-900/20 text-red-400 text-sm rounded border border-red-500/20">{error}</div>}
            {message && <div className="p-3 bg-green-900/20 text-green-400 text-sm rounded border border-green-500/20">{message}</div>}

            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-400">Full Name</label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500" size={18} />
                <input 
                  type="text" 
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-black/50 border border-gray-800 rounded-lg pl-10 pr-4 py-2 text-white focus:border-green-500 focus:outline-none"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-400">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500" size={18} />
                <input 
                  type="email" 
                  value={currentUser?.email || ''}
                  disabled
                  className="w-full bg-black/30 border border-gray-800 rounded-lg pl-10 pr-4 py-2 text-gray-500 cursor-not-allowed"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-400">New Password (leave blank to keep current)</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500" size={18} />
                <input 
                  type="password" 
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-black/50 border border-gray-800 rounded-lg pl-10 pr-4 py-2 text-white focus:border-green-500 focus:outline-none"
                />
              </div>
            </div>

            <button type="submit" className="btn-primary w-full">Update Profile</button>
          </form>
        </div>

        <button 
          onClick={logout}
          className="w-full btn-secondary text-red-400 hover:text-red-300 hover:bg-red-900/10 border-red-900/30"
        >
          <LogOut size={18} className="mr-2" /> Sign Out
        </button>
      </div>
    </DashboardLayout>
  );
};

export default Profile;
