import React, { useState } from 'react';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { improveResume } from '../services/geminiService';

export const ResumeImprover: React.FC = () => {
  const [original, setOriginal] = useState('');
  const [improved, setImproved] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  const handleImprove = async () => {
    if (!original.trim()) return;
    setIsProcessing(true);
    try {
      const result = await improveResume(original);
      setImproved(result);
    } catch (err) {
      alert("Failed to improve resume.");
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
      {/* Input Side */}
      <Card className="flex flex-col" title="Original Content">
        <textarea
          className="w-full min-h-[500px] p-4 bg-slate-900 border border-slate-700 rounded-lg resize-y focus:ring-2 focus:ring-brand-500 focus:outline-none text-sm text-slate-200 placeholder-slate-600"
          placeholder="Paste your existing resume bullet points or summary here..."
          value={original}
          onChange={(e) => setOriginal(e.target.value)}
        />
        <div className="mt-4">
          <Button onClick={handleImprove} isLoading={isProcessing} disabled={!original.trim()} className="w-full">
            Improve with AI
          </Button>
        </div>
      </Card>

      {/* Output Side */}
      <Card className="flex flex-col" title="AI Improved Version">
        <div className="w-full min-h-[500px] p-4 bg-slate-900 border border-slate-700 rounded-lg">
            {improved ? (
                <pre className="whitespace-pre-wrap font-sans text-sm text-slate-200">
                    {improved}
                </pre>
            ) : (
                <div className="h-full min-h-[468px] flex items-center justify-center text-slate-600 text-sm italic">
                    Improved content will appear here...
                </div>
            )}
        </div>
        <div className="mt-4 flex justify-end">
            <Button variant="outline" onClick={() => navigator.clipboard.writeText(improved)} disabled={!improved}>
                Copy to Clipboard
            </Button>
        </div>
      </Card>
    </div>
  );
};