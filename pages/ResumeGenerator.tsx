import React, { useState } from 'react';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { generateResume } from '../services/geminiService';
import { backend } from '../services/mockBackend';
import { User } from '../types';

interface ResumeGeneratorProps {
  user: User;
  onSaveResume: (resume: string) => void;
}

export const ResumeGenerator: React.FC<ResumeGeneratorProps> = ({ user, onSaveResume }) => {
  const [generatedResume, setGeneratedResume] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerate = async () => {
    if (!user.profileString) {
        alert("No profile data found!");
        return;
    }

    setIsGenerating(true);
    try {
      const resume = await generateResume(user.profileString);
      setGeneratedResume(resume);
      
      // Auto-save to history
      await backend.saveResume(user.email, resume);
      onSaveResume(resume);
    } catch (err) {
      alert("Failed to generate resume.");
    } finally {
      setIsGenerating(false);
    }
  };

  const hasProfile = user.profileString && user.profileString.length > 0;

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <Card className="text-center py-10">
        <h3 className="text-lg font-medium text-white mb-2">Ready to Generate?</h3>
        <p className="text-slate-400 mb-6 max-w-lg mx-auto">
            {hasProfile 
             ? "We will use your stored profile string to create a completely new, ATS-optimized resume format." 
             : "You need to create a profile first."}
        </p>
        <Button 
            onClick={handleGenerate} 
            isLoading={isGenerating} 
            disabled={!hasProfile}
            className="w-full sm:w-auto"
        >
            Generate My Resume
        </Button>
      </Card>

      {generatedResume && (
        <div className="animate-fade-in-up">
            <div className="bg-slate-800 shadow-lg rounded-xl overflow-hidden border border-slate-700">
                <div className="bg-slate-700 px-6 py-4 border-b border-slate-600 flex justify-between items-center">
                    <h3 className="font-bold text-white">Preview</h3>
                    <div className="flex space-x-2">
                        <button className="text-slate-300 hover:text-white text-sm font-medium" onClick={() => navigator.clipboard.writeText(generatedResume)}>
                            Copy Text
                        </button>
                    </div>
                </div>
                {/* Paper Representation - Keeps White Background for Realism - No fixed height */}
                <div className="p-8 bg-white">
                    <pre className="whitespace-pre-wrap font-sans text-sm text-slate-800 leading-relaxed">
                        {generatedResume}
                    </pre>
                </div>
            </div>
            <p className="text-center text-slate-500 text-sm mt-4">
                * This has been saved to your session history.
            </p>
        </div>
      )}
    </div>
  );
};