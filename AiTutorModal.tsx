import React, { useState } from 'react';
import { X, Sparkles, Send, Volume2, Copy, Check, Bot, User, AlertCircle } from 'lucide-react';
import { speakRomaji } from '../utils/speech';

interface AiTutorModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialPrompt?: string;
}

export const AiTutorModal: React.FC<AiTutorModalProps> = ({
  isOpen,
  onClose,
  initialPrompt = '',
}) => {
  const [prompt, setPrompt] = useState(initialPrompt);
  const [loading, setLoading] = useState(false);
  const [response, setResponse] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  React.useEffect(() => {
    if (initialPrompt) {
      setPrompt(initialPrompt);
    }
  }, [initialPrompt]);

  if (!isOpen) return null;

  const handleSubmit = async (e?: React.FormEvent, customPrompt?: string, type: string = 'general') => {
    if (e) e.preventDefault();
    const query = customPrompt || prompt;
    if (!query.trim()) return;

    setLoading(true);
    setError(null);
    setResponse(null);

    try {
      const res = await fetch('/api/ai/explain', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: query,
          context: 'JLPT N4 Japanese Study Studio for Engineering & Computer Science',
          type,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to get AI explanation.');
      }

      setResponse(data.result);
    } catch (err: any) {
      setError(err.message || 'Error communicating with AI Tutor.');
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    if (!response) return;
    navigator.clipboard.writeText(response);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/80 backdrop-blur-sm overflow-y-auto">
      <div 
        className="relative w-full max-w-2xl bg-slate-900 border border-slate-700/80 rounded-2xl shadow-2xl overflow-hidden flex flex-col text-slate-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 bg-slate-800/90 border-b border-slate-700">
          <div className="flex items-center space-x-2.5">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-indigo-500 to-purple-500 flex items-center justify-center text-white shadow-md">
              <Sparkles className="w-4 h-4 text-yellow-300" />
            </div>
            <div>
              <h2 className="text-base font-bold text-white">AI Japanese Tutor</h2>
              <p className="text-[11px] text-slate-400">Strict Romaji output • Electronics & AI context</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg bg-slate-800 border border-slate-700 text-slate-400 hover:text-white cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-5 space-y-4 max-h-[70vh] overflow-y-auto">
          
          {/* Preset Buttons */}
          <div className="space-y-1.5">
            <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block">
              Quick Prompts:
            </span>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => {
                  const p = 'Explain the difference between ~mitai and ~sou in Romaji with an IoT example.';
                  setPrompt(p);
                  handleSubmit(undefined, p, 'general');
                }}
                className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs text-indigo-300 transition-colors cursor-pointer"
              >
                💡 Difference: ~mitai vs ~sou
              </button>

              <button
                onClick={() => {
                  const p = 'Generate 3 technical sentences in Romaji about FPGA and AI models using ~te oku and ~hazu.';
                  setPrompt(p);
                  handleSubmit(undefined, p, 'example');
                }}
                className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs text-purple-300 transition-colors cursor-pointer"
              >
                ⚡ Generate FPGA & AI Examples
              </button>
            </div>
          </div>

          {/* Response Box */}
          {loading && (
            <div className="p-6 text-center space-y-3 bg-slate-800/40 border border-slate-700/60 rounded-xl">
              <Sparkles className="w-6 h-6 text-indigo-400 animate-spin mx-auto" />
              <p className="text-xs text-slate-300 font-medium">Generating Romaji explanation & technical examples...</p>
            </div>
          )}

          {error && (
            <div className="p-4 bg-rose-500/10 border border-rose-500/30 rounded-xl flex items-start gap-2.5 text-xs text-rose-300">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <p>{error}</p>
            </div>
          )}

          {response && (
            <div className="bg-slate-800/80 border border-slate-700/80 rounded-xl p-4 space-y-3">
              <div className="flex items-center justify-between border-b border-slate-700/80 pb-2">
                <span className="text-xs font-bold text-indigo-300 flex items-center gap-1.5">
                  <Bot className="w-4 h-4 text-purple-400" /> AI Tutor Response (Romaji Only)
                </span>
                <div className="flex items-center space-x-1">
                  <button
                    onClick={() => speakRomaji(response)}
                    className="p-1.5 rounded bg-slate-700 text-indigo-300 hover:text-white cursor-pointer"
                    title="Pronounce Output"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={handleCopy}
                    className="p-1.5 rounded bg-slate-700 text-slate-300 hover:text-white cursor-pointer"
                    title="Copy Answer"
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </div>

              <div className="text-xs text-slate-200 leading-relaxed whitespace-pre-wrap font-mono">
                {response}
              </div>
            </div>
          )}

          {/* Form Input */}
          <form onSubmit={(e) => handleSubmit(e, undefined, 'general')} className="flex items-center gap-2 pt-2">
            <input
              type="text"
              placeholder="Ask a question or write a sentence to check..."
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              className="flex-1 px-3.5 py-2 text-xs rounded-xl bg-slate-800 border border-slate-700 text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
            />
            <button
              type="submit"
              disabled={loading || !prompt.trim()}
              className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer shrink-0"
            >
              <Send className="w-3.5 h-3.5" /> Ask
            </button>
          </form>

        </div>
      </div>
    </div>
  );
};
