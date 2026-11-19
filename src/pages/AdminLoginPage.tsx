import React, { useState } from 'react';
import {
  Shield,
  Lock,
  Mail,
  Eye,
  EyeOff,
  ArrowRight,
  AlertCircle,
  ExternalLink,
  CheckCircle2
} from 'lucide-react';
import { api } from '../services/api';
import { AdminUser } from '../types';

interface AdminLoginPageProps {
  onLoginSuccess: (user: AdminUser) => void;
  onNavigateHome?: () => void;
}

export const AdminLoginPage: React.FC<AdminLoginPageProps> = ({
  onLoginSuccess,
  onNavigateHome
}) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  // Always ensure any stale session tokens are purged when on login screen
  React.useEffect(() => {
    sessionStorage.removeItem('scins_admin_token');
    sessionStorage.removeItem('scins_admin_user');
    localStorage.removeItem('scins_admin_token');
    localStorage.removeItem('scins_admin_user');
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    if (!email || !password) {
      setErrorMessage('Please enter both administrator email and security password.');
      return;
    }

    setIsLoading(true);

    try {
      const response = await api.login({ email: email.trim(), password: password.trim() });
      
      if (response && response.user && response.token) {
        // Store only in sessionStorage for the active window session
        sessionStorage.setItem('scins_admin_token', response.token);
        sessionStorage.setItem('scins_admin_user', JSON.stringify(response.user));
        localStorage.removeItem('scins_admin_token');
        localStorage.removeItem('scins_admin_user');
        onLoginSuccess(response.user);
      } else {
        throw new Error('Invalid response received from authentication service.');
      }
    } catch (err: any) {
      console.error('Admin Login error:', err);
      setErrorMessage(
        err.message || 'Invalid administrator credentials. Please check your email and password.'
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full bg-slate-900 text-slate-900 flex flex-col lg:flex-row selection:bg-teal-500 selection:text-white">
      {/* Left side: Premium SCINS MEDIA Showcase (Desktop) */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-[#061426] via-[#0A2540] to-[#041120] text-white flex-col justify-between p-8 xl:p-12 relative overflow-hidden border-r border-slate-800/80">
        {/* Subtle Ambient Glowing Gradients */}
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

        {/* Top Logo Container */}
        <div className="relative z-10 flex items-center justify-between">
          <div className="bg-white/95 backdrop-blur-md px-5 py-2.5 rounded-2xl shadow-xl shadow-black/20 border border-white/20 inline-flex items-center">
            <img
              src="/scins-media-logo.png"
              alt="SCINS MEDIA Logo"
              className="h-12 xl:h-14 w-auto object-contain"
            />
          </div>
          <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-teal-500/10 border border-teal-500/20 text-teal-300 text-xs font-semibold">
            <CheckCircle2 className="w-3.5 h-3.5 text-teal-400" />
            <span>Verified Gateway</span>
          </div>
        </div>

        {/* Banner Artwork Container with Glass Framing */}
        <div className="relative z-10 my-auto py-4 flex items-center justify-center">
          <div className="relative w-full max-w-xl rounded-2xl overflow-hidden border border-white/10 shadow-2xl shadow-black/50 bg-slate-900/60 p-2.5 backdrop-blur-xs">
            <img
              src="/admin%20login%20cover%20page.png"
              alt="SCINS MEDIA - Ideas into Impact"
              className="w-full h-auto max-h-[60vh] object-contain rounded-xl drop-shadow-md"
            />
          </div>
        </div>

        {/* Bottom Platform Status Accent */}
        <div className="relative z-10 flex items-center justify-between text-xs text-slate-400 border-t border-white/10 pt-4">
          <div className="inline-flex items-center space-x-2 text-[11px] font-semibold tracking-wider uppercase text-slate-300">
            <span className="w-2 h-2 rounded-full bg-teal-400 animate-pulse"></span>
            <span>SCINS Media Editorial & Operations Console</span>
          </div>
          <span className="text-slate-400 font-mono text-[11px]">256-Bit SSL Encrypted</span>
        </div>
      </div>

      {/* Right side: Login Form Container */}
      <div className="flex-1 lg:w-1/2 flex flex-col justify-between min-h-screen bg-gradient-to-b from-slate-100 via-slate-50 to-slate-100 p-4 sm:p-8 md:p-12 relative overflow-y-auto">
        {/* Top Header / Public Portal Navigation */}
        <header className="relative z-10 w-full flex items-center justify-between mb-4 sm:mb-8">
          {/* Mobile-only SCINS MEDIA Brand Logo */}
          <div className="lg:hidden flex items-center">
            <div className="bg-white/95 px-3 py-1.5 rounded-xl border border-slate-200 shadow-sm">
              <img
                src="/scins-media-logo.png"
                alt="SCINS MEDIA Logo"
                className="h-9 sm:h-11 w-auto object-contain"
              />
            </div>
          </div>

          <div className="ml-auto">
            {onNavigateHome && (
              <button
                type="button"
                onClick={onNavigateHome}
                className="inline-flex items-center space-x-1.5 px-4 py-2 rounded-full text-xs font-semibold text-slate-700 hover:text-teal-700 bg-white hover:bg-teal-50/70 border border-slate-200 shadow-sm transition-all hover:border-teal-300 cursor-pointer"
              >
                <span>Public Portal</span>
                <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
              </button>
            )}
          </div>
        </header>

        {/* Center: High-Contrast Login Card */}
        <main className="relative z-10 flex-1 flex items-center justify-center py-4 sm:py-8">
          <div className="max-w-md w-full my-auto">
            <div className="bg-white border border-slate-200/90 rounded-3xl p-7 sm:p-9 shadow-2xl shadow-slate-300/50 space-y-5">
              <div className="text-center space-y-2">
                <div className="w-14 h-14 rounded-2xl bg-teal-50 border border-teal-200/80 flex items-center justify-center mx-auto text-teal-700 shadow-xs mb-2">
                  <Shield className="w-7 h-7" />
                </div>
                <h2 className="text-2xl font-bold text-slate-900 tracking-tight font-display">
                  Admin Sign In
                </h2>
                <p className="text-xs text-slate-500">
                  Access the SCINS Media conference & platform control center
                </p>
              </div>

              {/* Error Message Alert */}
              {errorMessage && (
                <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700 flex items-start space-x-2.5 animate-in fade-in zoom-in-95">
                  <AlertCircle className="w-4 h-4 text-red-500 flex-shrink-0 mt-0.5" />
                  <div className="flex-1">
                    <p className="font-semibold">{errorMessage}</p>
                  </div>
                </div>
              )}

              {/* Form */}
              <form onSubmit={handleSubmit} className="space-y-4" autoComplete="off">
                {/* Email */}
                <div className="space-y-1.5">
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-700">
                    Administrator Email
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5 pointer-events-none" />
                    <input
                      id="admin-login-email-input"
                      type="email"
                      required
                      autoComplete="off"
                      value={email}
                      onChange={e => setEmail(e.target.value)}
                      placeholder="Enter administrator email..."
                      className="w-full bg-slate-50/70 hover:bg-white focus:bg-white border border-slate-300 hover:border-slate-400 focus:border-teal-600 focus:ring-4 focus:ring-teal-500/15 rounded-xl pl-10 pr-4 py-2.5 text-xs sm:text-sm text-slate-900 placeholder-slate-400 focus:outline-none transition-all shadow-xs"
                    />
                  </div>
                </div>

                {/* Password */}
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-700">
                      Security Password
                    </label>
                    <span className="text-[10px] text-slate-500 font-mono font-medium">256-Bit SSL</span>
                  </div>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5 pointer-events-none" />
                    <input
                      id="admin-login-password-input"
                      type={showPassword ? 'text' : 'password'}
                      required
                      autoComplete="new-password"
                      value={password}
                      onChange={e => setPassword(e.target.value)}
                      placeholder="Enter security password..."
                      className="w-full bg-slate-50/70 hover:bg-white focus:bg-white border border-slate-300 hover:border-slate-400 focus:border-teal-600 focus:ring-4 focus:ring-teal-500/15 rounded-xl pl-10 pr-10 py-2.5 text-xs sm:text-sm text-slate-900 placeholder-slate-400 focus:outline-none transition-all font-mono shadow-xs"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-3 text-slate-400 hover:text-slate-700 transition-colors p-0.5 cursor-pointer"
                      title={showPassword ? 'Hide password' : 'Show password'}
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                {/* Submit Button */}
                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full bg-gradient-to-r from-teal-700 via-teal-600 to-teal-700 hover:from-teal-800 hover:to-teal-700 text-white font-bold py-3.5 rounded-xl text-xs sm:text-sm flex items-center justify-center space-x-2 shadow-lg shadow-teal-700/25 hover:shadow-teal-700/35 transition-all cursor-pointer disabled:opacity-50"
                  >
                    {isLoading ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        <span>Verifying Credentials...</span>
                      </>
                    ) : (
                      <>
                        <span>Sign In to Admin Dashboard</span>
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </main>

        {/* Footer */}
        <footer className="py-3 px-4 text-center text-[11px] text-slate-500 flex-shrink-0">
          <span>© {new Date().getFullYear()} SCINS Media International Secretariat. Administrative Authorization Required.</span>
        </footer>
      </div>
    </div>
  );
};
