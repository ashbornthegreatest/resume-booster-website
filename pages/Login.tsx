import React, { useState } from 'react';
import { Button } from '../components/Button';
import { Card } from '../components/Card';

interface LoginProps {
  onLogin: (email: string) => void;
}

export const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    
    setIsLoading(true);
    await onLogin(email);
    setIsLoading(false);
  };

  const handleQuickLogin = async () => {
    setIsLoading(true);
    await onLogin('demo@example.com');
    setIsLoading(false);
  }

  return (
    <div className="min-h-screen bg-slate-900 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <div className="flex justify-center">
          <div className="bg-brand-600 text-white p-3 rounded-xl shadow-lg shadow-brand-500/20">
            <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
        </div>
        <h2 className="mt-6 text-center text-3xl font-extrabold text-white">
          AI Resume Booster
        </h2>
        <p className="mt-2 text-center text-sm text-slate-400">
          Demo Project &bull; No Database &bull; Pure Magic
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <Card className="shadow-xl border border-slate-700 bg-slate-800">
          <form className="space-y-6" onSubmit={handleSubmit}>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-slate-300">
                Email address
              </label>
              <div className="mt-1">
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  placeholder="demo@example.com"
                  className="appearance-none block w-full px-3 py-3 border border-slate-600 bg-slate-900 rounded-md shadow-sm placeholder-slate-500 text-white focus:outline-none focus:ring-brand-500 focus:border-brand-500 sm:text-sm"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
              <p className="mt-2 text-xs text-slate-500">
                Enter any email. If it doesn't exist, we'll create a new in-memory account for you instantly.
              </p>
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-slate-300">
                Password
              </label>
              <div className="mt-1">
                <input
                  id="password"
                  name="password"
                  type="password"
                  autoComplete="current-password"
                  className="appearance-none block w-full px-3 py-3 border border-slate-600 bg-slate-900 rounded-md shadow-sm placeholder-slate-500 text-white focus:outline-none focus:ring-brand-500 focus:border-brand-500 sm:text-sm"
                  placeholder="Any password works"
                />
              </div>
            </div>

            <div className="space-y-3">
              <Button 
                type="submit" 
                className="w-full flex justify-center py-3" 
                isLoading={isLoading}
              >
                Sign in / Create Account
              </Button>
              
              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-slate-600" />
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-2 bg-slate-800 text-slate-400">Or for demo</span>
                </div>
              </div>

              <Button 
                type="button"
                variant="secondary"
                className="w-full flex justify-center py-3 border-slate-600 bg-slate-700 hover:bg-slate-600" 
                onClick={handleQuickLogin}
                disabled={isLoading}
              >
                Quick Login (Demo User)
              </Button>
            </div>
          </form>
        </Card>
      </div>
    </div>
  );
};