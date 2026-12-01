import React, { useState } from 'react';
import { ChevronRight, FileCheck2, Lock, ShieldCheck, Upload } from 'lucide-react';
import { useRouter } from '../components/RouterContext';
import { Eyebrow } from '../components/GlobalPrimitives';

export function PortalPage() {
  const { navigate } = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [mfaCode, setMfaCode] = useState('');
  const [error, setError] = useState('');
  const [isDemoSignedIn, setIsDemoSignedIn] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.includes('@') || password.length < 6) {
      setError('Please enter your registered client email and vault passphrase (minimum 6 characters).');
      return;
    }
    setError('');
    setIsDemoSignedIn(true);
  };

  if (isDemoSignedIn) {
    return (
      <div className="pt-16 lg:pt-20 bg-[#E2ECF6] min-h-screen">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-12 sm:py-16">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-8 border-b border-[#102A45]/14">
            <div>
              <Eyebrow>SECURE CLIENT VAULT</Eyebrow>
              <h1 className="mt-2 font-serif text-2xl sm:text-3xl font-semibold text-[#102A45]">
                Client Workspace Preview — {email || 'client@ustaxexpats.com'}
              </h1>
            </div>
            <button
              type="button"
              onClick={() => setIsDemoSignedIn(false)}
              className="px-5 py-2.5 min-h-[44px] border border-[#102A45]/20 bg-white text-xs font-medium text-[#102A45] rounded-[3px] hover:border-[#1B5CA3] hover:text-[#1B5CA3] cursor-pointer self-start sm:self-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B5CA3]"
            >
              Sign Out
            </button>
          </div>

          <div className="mt-8 sm:mt-10 grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="bg-white border border-[#102A45]/14 rounded-[4px] p-6 sm:p-7">
              <div className="font-mono text-xs font-semibold text-[#1B5CA3]">ENGAGEMENT STATUS</div>
              <h2 className="mt-2 font-serif text-2xl font-semibold text-[#102A45]">
                Tax Year 2025 Federal &amp; FBAR
              </h2>
              <p className="mt-2 text-xs text-[#102A45]/70">
                Assigned Partner: Eleanor Vance, CPA · Dual-CPA Review Scheduled
              </p>
              <div className="mt-6 pt-4 border-t border-[#102A45]/10 flex items-center justify-between text-xs font-mono">
                <span className="text-[#102A45]/55">IRS Deadline</span>
                <span className="text-[#102A45] font-semibold">June 15 (Auto-Extended)</span>
              </div>
            </div>

            <div className="bg-white border border-[#102A45]/14 rounded-[4px] p-6 sm:p-7">
              <div className="font-mono text-xs font-semibold text-[#1B5CA3]">DOCUMENT INTAKE</div>
              <h2 className="mt-2 font-serif text-2xl font-semibold text-[#102A45]">
                Encrypted Checklist
              </h2>
              <ul className="mt-4 space-y-2.5 text-xs text-[#102A45]/80">
                <li className="flex items-center gap-2">
                  <FileCheck2 className="w-4 h-4 text-[#1B5CA3] shrink-0" />
                  <span>2025 Foreign Payslips &amp; P60 — Verified</span>
                </li>
                <li className="flex items-center gap-2">
                  <FileCheck2 className="w-4 h-4 text-[#1B5CA3] shrink-0" />
                  <span>FinCEN 114 Peak Balance Log — Verified</span>
                </li>
                <li className="flex items-center gap-2">
                  <Upload className="w-4 h-4 text-[#102A45]/45 shrink-0" />
                  <span>Local Tax Assessment Notice — Pending</span>
                </li>
              </ul>
            </div>

            <div className="bg-[#133860] text-white border border-white/15 border-t-[3px] border-t-[#D99E32] rounded-[4px] p-6 sm:p-7 flex flex-col justify-between shadow-lg">
              <div>
                <div className="font-mono text-xs font-semibold text-[#E5B24C]">ADVISORY SUPPORT</div>
                <h2 className="mt-2 font-serif text-2xl font-semibold text-white">
                  Need a Mid-Year Review?
                </h2>
                <p className="mt-2 text-xs text-white/75 leading-relaxed">
                  Schedule a strategy call before relocating, exercising equity, or opening a foreign entity.
                </p>
              </div>
              <button
                type="button"
                onClick={() => navigate('/contact')}
                className="mt-6 w-full py-3 min-h-[44px] bg-[#D99E32] text-[#0F2C4C] text-xs font-semibold rounded-[3px] hover:bg-[#E5B24C] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5B24C]"
              >
                Schedule Advisor Call
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-16 lg:pt-20 bg-gradient-to-br from-[#0F2C4C] via-[#133860] to-[#1B5187] text-white min-h-[760px] lg:min-h-[820px] flex items-center py-14 sm:py-20">
      <div className="max-w-[1440px] w-full mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
        <div className="lg:col-span-6">
          <Eyebrow dark>ENCRYPTED CLIENT VAULT</Eyebrow>
          <h1 className="mt-4 font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-white leading-[1.1]">
            US Tax Expats Client Portal
          </h1>
          <p className="mt-5 text-base leading-relaxed text-white/80 max-w-lg">
            Access your tax organizers, upload encrypted financial statements, review draft Form 1040 and FBAR filings, and sign e-file authorizations (Form 8879) securely.
          </p>

          <div className="mt-8 sm:mt-10 pt-8 border-t border-white/15 space-y-4 text-xs text-white/80">
            <div className="flex items-center gap-3">
              <ShieldCheck className="w-4 h-4 text-[#E5B24C] shrink-0" />
              <span>SOC 2 Type II · AES-256 End-to-End Document Encryption</span>
            </div>
            <div className="flex items-center gap-3">
              <Lock className="w-4 h-4 text-[#E5B24C] shrink-0" />
              <span>Multi-Factor Authentication Enforced on All Client Accounts</span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="bg-white text-[#102A45] rounded-[4px] p-6 sm:p-8 lg:p-10 w-full max-w-md mx-auto lg:ml-auto lg:mr-0 border border-white/20 border-t-[3px] border-t-[#D99E32] shadow-2xl">
            <div className="pb-5 border-b border-[#102A45]/10">
              <div className="font-mono text-[11px] font-semibold text-[#1B5CA3] uppercase tracking-wider">
                PORTAL SIGN-IN
              </div>
              <h2 className="mt-1.5 font-serif text-2xl font-semibold text-[#102A45]">
                Access Your Tax Vault
              </h2>
            </div>

            <form onSubmit={handleLogin} className="mt-6 space-y-4">
              <div>
                <label htmlFor="portal-email" className="block text-xs font-medium text-[#102A45]/80 mb-1.5">
                  Client Email Address
                </label>
                <input
                  id="portal-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="client@domain.com"
                  className="w-full px-4 py-3 bg-[#F2F6FB] border border-[#102A45]/16 rounded-[3px] text-sm text-[#102A45] focus:outline-none focus:border-[#1B5CA3]"
                />
              </div>

              <div>
                <label htmlFor="portal-password" className="block text-xs font-medium text-[#102A45]/80 mb-1.5">
                  Passphrase
                </label>
                <input
                  id="portal-password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full px-4 py-3 bg-[#F2F6FB] border border-[#102A45]/16 rounded-[3px] text-sm text-[#102A45] focus:outline-none focus:border-[#1B5CA3]"
                />
              </div>

              <div>
                <label htmlFor="portal-mfa" className="block text-xs font-medium text-[#102A45]/80 mb-1.5">
                  Authenticator Code (Optional for Demo Preview)
                </label>
                <input
                  id="portal-mfa"
                  type="text"
                  value={mfaCode}
                  onChange={(e) => setMfaCode(e.target.value)}
                  placeholder="6-digit MFA token"
                  className="w-full px-4 py-3 bg-[#F2F6FB] border border-[#102A45]/16 rounded-[3px] text-sm font-mono text-[#102A45] focus:outline-none focus:border-[#1B5CA3]"
                />
              </div>

              {error && (
                <p className="text-xs text-[#B91C1C] font-medium" role="alert">
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="w-full py-3.5 min-h-[44px] bg-[#1B5CA3] text-white text-xs font-semibold rounded-[3px] hover:bg-[#246DC0] transition-colors flex items-center justify-center gap-2 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B5CA3]"
              >
                <ChevronRight className="w-4 h-4" />
                <span>Sign In to Client Vault</span>
              </button>
            </form>

            <div className="mt-6 pt-5 border-t border-[#102A45]/10 flex flex-wrap items-center justify-between gap-3 text-xs">
              <button
                type="button"
                onClick={() => {
                  setEmail('eleanor.client@example.com');
                  setPassword('DemoVault2026');
                  setIsDemoSignedIn(true);
                }}
                className="text-[#1B5CA3] font-semibold hover:underline cursor-pointer min-h-[36px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B5CA3] rounded-[2px]"
              >
                Preview Demo Workspace
              </button>
              <a
                href="/contact"
                onClick={(e) => {
                  e.preventDefault();
                  navigate('/contact');
                }}
                className="text-[#102A45]/65 hover:text-[#1B5CA3] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B5CA3] rounded-[2px]"
              >
                New Client? Request Access
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
