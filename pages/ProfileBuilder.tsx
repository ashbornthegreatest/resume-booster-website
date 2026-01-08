import React, { useState } from 'react';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { structureProfileData } from '../services/geminiService';
import { backend } from '../services/mockBackend';
import { User, AppRoute } from '../types';

interface ProfileBuilderProps {
  user: User;
  onUpdateUser: (profileString: string) => void;
  onNavigate: (route: AppRoute) => void;
}

export const ProfileBuilder: React.FC<ProfileBuilderProps> = ({ user, onUpdateUser, onNavigate }) => {
  const [input, setInput] = useState('');
  const [result, setResult] = useState(user.profileString || '');
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const handleProcess = async () => {
    if (!input.trim()) return;
    
    setIsProcessing(true);
    try {
      const structuredData = await structureProfileData(input);
      setResult(structuredData);
    } catch (err) {
      alert("Failed to process data. Check console/API key.");
    } finally {
      setIsProcessing(false);
    }
  };

  const handleSave = async () => {
    setIsSaving(true);
    try {
      await backend.updateUserProfile(user.email, result);
      onUpdateUser(result);
      // Give feedback
      alert("Profile Saved to Server Memory!");
      onNavigate(AppRoute.DASHBOARD);
    } catch (err) {
      alert("Failed to save.");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
      {/* Left Column: Input */}
      <div className="space-y-6">
        <Card title="Step 1: The Brain Dump" description="Don't worry about formatting. Just type everything you can remember about your career, skills, and education.">
          <textarea
            className="w-full min-h-[400px] p-4 bg-slate-900 border border-slate-700 rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-brand-500 text-slate-200 text-sm leading-relaxed placeholder-slate-600 resize-y"
            placeholder={`Example: 
I am John Doe, a software engineer with 5 years of experience. I know React, Node, and Python. I worked at Google from 2018 to 2021 where I built the search bar... I have a degree in CS from MIT...`}
            value={input}
            onChange={(e) => setInput(e.target.value)}
          ></textarea>
          <div className="mt-4 flex justify-end">
            <Button onClick={handleProcess} isLoading={isProcessing} disabled={!input.trim()}>
              Convert to Professional Data
            </Button>
          </div>
        </Card>
      </div>

      {/* Right Column: Output */}
      <div className="space-y-6">
        <Card title="Step 2: AI Structured Output" description="This is how the AI sees you. Review it, edit if needed, then save.">
          <div className="relative">
            <textarea
              className="w-full min-h-[400px] p-4 bg-slate-900 border border-slate-700 rounded-lg text-slate-300 font-mono text-sm focus:outline-none focus:bg-slate-800 focus:border-brand-300 transition-colors resize-y"
              value={result}
              onChange={(e) => setResult(e.target.value)}
              placeholder="Structured data will appear here..."
            ></textarea>
            {result && (
              <div className="absolute top-2 right-2">
                 <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-emerald-900 text-emerald-200 border border-emerald-800">
                   AI Generated
                 </span>
              </div>
            )}
          </div>
          <div className="mt-4 flex justify-between items-center">
            <span className="text-xs text-slate-500">
              * This single string is what we store.
            </span>
            <Button variant="primary" onClick={handleSave} isLoading={isSaving} disabled={!result}>
              Save Profile
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
};