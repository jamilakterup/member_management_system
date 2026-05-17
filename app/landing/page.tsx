'use client';

import Link from 'next/link';
import { ArrowRight, Lock, Users, Zap } from 'lucide-react';

export default function Landing() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
      {/* Header */}
      <header className="border-b border-slate-700 bg-slate-900/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="text-2xl font-bold text-blue-400">District Portal</div>
          <nav className="flex items-center gap-8">
            <Link href="/login" className="text-slate-300 hover:text-white transition">
              Admin Login
            </Link>
            <Link 
              href="/token-login"
              className="bg-blue-600 hover:bg-blue-700 px-6 py-2 rounded-lg font-semibold transition"
            >
              Access with Token
            </Link>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="max-w-6xl mx-auto px-6 py-24">
        <div className="space-y-8">
          <div className="space-y-4">
            <h1 className="text-5xl md:text-6xl font-bold leading-tight text-balance">
              Manage Your District, Upazila & Union <span className="text-blue-400">Effortlessly</span>
            </h1>
            <p className="text-xl text-slate-300 max-w-2xl text-pretty">
              Complete administrative management system for district-level task tracking, contact management, and follow-up scheduling.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 pt-6">
            <Link
              href="/login"
              className="inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 px-8 py-3 rounded-lg font-semibold transition"
            >
              Admin Login <ArrowRight className="w-5 h-5" />
            </Link>
            <Link
              href="/token-login"
              className="inline-flex items-center justify-center gap-2 border border-blue-400 text-blue-400 hover:bg-blue-600/10 px-8 py-3 rounded-lg font-semibold transition"
            >
              View Data with Token <Lock className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="max-w-6xl mx-auto px-6 py-20 space-y-12">
        <div className="text-center space-y-4">
          <h2 className="text-3xl md:text-4xl font-bold">Powerful Features</h2>
          <p className="text-slate-300 max-w-2xl mx-auto">Everything you need to manage administrative operations efficiently</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Feature 1 */}
          <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-8 hover:border-blue-500 transition">
            <div className="w-12 h-12 bg-blue-600/20 rounded-lg flex items-center justify-center mb-4">
              <Users className="w-6 h-6 text-blue-400" />
            </div>
            <h3 className="text-xl font-bold mb-2">Contact Management</h3>
            <p className="text-slate-400">
              Store and organize contact information for all district, upazila, and union level staff with photos and details.
            </p>
          </div>

          {/* Feature 2 */}
          <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-8 hover:border-blue-500 transition">
            <div className="w-12 h-12 bg-blue-600/20 rounded-lg flex items-center justify-center mb-4">
              <Zap className="w-6 h-6 text-blue-400" />
            </div>
            <h3 className="text-xl font-bold mb-2">Task Tracking</h3>
            <p className="text-slate-400">
              Create and manage tasks with follow-up dates, status updates, and notifications for timely completion.
            </p>
          </div>

          {/* Feature 3 */}
          <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-8 hover:border-blue-500 transition">
            <div className="w-12 h-12 bg-blue-600/20 rounded-lg flex items-center justify-center mb-4">
              <Lock className="w-6 h-6 text-blue-400" />
            </div>
            <h3 className="text-xl font-bold mb-2">Secure Token Access</h3>
            <p className="text-slate-400">
              Share data securely with stakeholders using token-based access. No passwords required for view-only users.
            </p>
          </div>
        </div>
      </section>

      {/* Token Access Section */}
      <section className="max-w-6xl mx-auto px-6 py-20 space-y-12">
        <div className="bg-gradient-to-r from-blue-600/20 to-purple-600/20 border border-blue-500/50 rounded-xl p-12">
          <div className="space-y-4">
            <h2 className="text-3xl font-bold">Share Access Instantly</h2>
            <p className="text-slate-300">
              Generate temporary access tokens to share data with external stakeholders without creating admin accounts.
            </p>
            <div className="pt-4">
              <div className="space-y-3 text-sm">
                <p className="text-slate-400">Demo Tokens to Try:</p>
                <div className="space-y-2">
                  <div className="bg-slate-900 rounded p-3 font-mono text-blue-400 break-all text-xs md:text-sm">
                    DEMO-TOKEN-001
                  </div>
                  <div className="bg-slate-900 rounded p-3 font-mono text-blue-400 break-all text-xs md:text-sm">
                    TOKEN-DISTRICT-001
                  </div>
                </div>
                <p className="text-slate-400 text-xs">Use any token above to access with search and filter features</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Demo Credentials Section */}
      <section className="max-w-6xl mx-auto px-6 py-20 space-y-8">
        <div className="text-center space-y-4">
          <h2 className="text-3xl font-bold">Demo Credentials</h2>
          <p className="text-slate-300">Test the system with these accounts</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6">
            <h3 className="font-bold text-lg mb-4">District Admin</h3>
            <div className="space-y-3 text-sm">
              <div>
                <p className="text-slate-400">Email:</p>
                <p className="font-mono text-blue-400">admin@example.com</p>
              </div>
              <div>
                <p className="text-slate-400">Password:</p>
                <p className="font-mono text-blue-400">Admin@123</p>
              </div>
            </div>
          </div>

          <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6">
            <h3 className="font-bold text-lg mb-4">Upazila Officer</h3>
            <div className="space-y-3 text-sm">
              <div>
                <p className="text-slate-400">Email:</p>
                <p className="font-mono text-blue-400">upazila@example.com</p>
              </div>
              <div>
                <p className="text-slate-400">Password:</p>
                <p className="font-mono text-blue-400">Upazila@123</p>
              </div>
            </div>
          </div>

          <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6">
            <h3 className="font-bold text-lg mb-4">Union Officer</h3>
            <div className="space-y-3 text-sm">
              <div>
                <p className="text-slate-400">Email:</p>
                <p className="font-mono text-blue-400">union@example.com</p>
              </div>
              <div>
                <p className="text-slate-400">Password:</p>
                <p className="font-mono text-blue-400">Union@123</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-700 bg-slate-900/50 py-12">
        <div className="max-w-6xl mx-auto px-6 text-center text-slate-400">
          <p>&copy; 2024 District Management Portal. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
