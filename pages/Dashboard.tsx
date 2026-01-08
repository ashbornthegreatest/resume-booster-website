import React from 'react';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { User, AppRoute } from '../types';

interface DashboardProps {
  user: User;
  onNavigate: (route: AppRoute) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ user, onNavigate }) => {
  const hasProfile = user.profileString && user.profileString.length > 0;

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div className="bg-slate-800 rounded-xl p-8 shadow-sm border border-slate-700 flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <h2 className="text-2xl font-bold text-white mb-2">Welcome back!</h2>
          <p className="text-slate-400 max-w-xl">
            Ready to land your dream job? Let's get your resume sorted using AI.
            {hasProfile 
              ? " You have a profile saved in memory." 
              : " You haven't created a profile yet."}
          </p>
        </div>
        <div className="hidden md:block">
          <span className="inline-flex items-center justify-center h-16 w-16 rounded-full bg-slate-700 text-brand-400">
            <svg className="h-8 w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Action 1: Create/Update Profile */}
        <Card className="flex flex-col h-full hover:shadow-md transition-shadow hover:border-slate-600">
          <div className="h-12 w-12 bg-indigo-900/50 text-indigo-300 rounded-lg flex items-center justify-center mb-4 border border-indigo-500/20">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
          </div>
          <h3 className="text-lg font-bold text-white mb-2">My Profile</h3>
          <p className="text-slate-400 mb-6 flex-grow">
            {hasProfile 
              ? "Update your existing unstructured data to refresh your resume base." 
              : "Start here! Write messy details about yourself and let AI structure it."}
          </p>
          <Button onClick={() => onNavigate(AppRoute.PROFILE)} variant={hasProfile ? "secondary" : "primary"} className="w-full">
            {hasProfile ? "Update Profile" : "Create Profile"}
          </Button>
        </Card>

        {/* Action 2: Generate Resume */}
        <Card className="flex flex-col h-full hover:shadow-md transition-shadow hover:border-slate-600">
          <div className="h-12 w-12 bg-emerald-900/50 text-emerald-300 rounded-lg flex items-center justify-center mb-4 border border-emerald-500/20">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          </div>
          <h3 className="text-lg font-bold text-white mb-2">Generate Resume</h3>
          <p className="text-slate-400 mb-6 flex-grow">
            Turn your stored profile data into a professional, ATS-ready resume in seconds.
          </p>
          <Button 
            onClick={() => onNavigate(AppRoute.GENERATE)} 
            variant="outline" 
            className="w-full"
            disabled={!hasProfile}
          >
            Generate New PDF
          </Button>
          {!hasProfile && <p className="text-xs text-red-400 mt-2 text-center">Create profile first</p>}
        </Card>

        {/* Action 3: Improve Existing */}
        <Card className="flex flex-col h-full hover:shadow-md transition-shadow hover:border-slate-600">
          <div className="h-12 w-12 bg-amber-900/50 text-amber-300 rounded-lg flex items-center justify-center mb-4 border border-amber-500/20">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.384-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
            </svg>
          </div>
          <h3 className="text-lg font-bold text-white mb-2">AI Resume Doctor</h3>
          <p className="text-slate-400 mb-6 flex-grow">
            Have an existing resume? Paste it here and let our AI suggest professional improvements.
          </p>
          <Button onClick={() => onNavigate(AppRoute.IMPROVE)} variant="secondary" className="w-full">
            Improve Existing
          </Button>
        </Card>
      </div>

      {/* Recent Activity (Fake/In-memory) */}
      {user.generatedResumes.length > 0 && (
        <div className="mt-8">
          <h3 className="text-lg font-medium text-white mb-4">Recent Generations</h3>
          <div className="bg-slate-800 rounded-xl shadow-sm border border-slate-700 divide-y divide-slate-700">
            {user.generatedResumes.map((resume, idx) => (
              <div key={idx} className="p-4 flex items-center justify-between hover:bg-slate-750 transition-colors">
                <div className="flex items-center">
                  <div className="bg-slate-700 p-2 rounded mr-4">
                     <svg className="w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-slate-200">Generated Resume #{idx + 1}</p>
                    <p className="text-xs text-slate-500">{resume.substring(0, 50).replace(/\n/g, ' ')}...</p>
                  </div>
                </div>
                <span className="text-xs text-slate-500">Saved in Memory</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};