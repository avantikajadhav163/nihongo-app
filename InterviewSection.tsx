import React, { useState } from 'react';
import { InterviewSentence, InterviewTopic } from '../types';
import { MessageSquare, Volume2, Copy, Check, Sparkles, Filter, Mic } from 'lucide-react';
import { speakRomaji } from '../utils/speech';

interface InterviewSectionProps {
  sentences: InterviewSentence[];
  onOpenAiTutorWithPrompt?: (prompt: string) => void;
}

export const InterviewSection: React.FC<InterviewSectionProps> = ({
  sentences,
  onOpenAiTutorWithPrompt,
}) => {
  const [selectedTopic, setSelectedTopic] = useState<string>('All');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const topics = [
    'All',
    'My Project',
    'My Internship',
    'My Final Year Project',
    'AI',
    'Embedded Systems',
    'FPGA',
    'IoT',
    'Research Paper',
    'Presentation',
  ];

  const filteredSentences = sentences.filter(
    (s) => selectedTopic === 'All' || s.topic === selectedTopic
  );

  const handleCopy = (sentence: InterviewSentence) => {
    navigator.clipboard.writeText(`${sentence.sentenceRomaji} - ${sentence.englishMeaning}`);
    setCopiedId(sentence.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 border border-slate-800 p-6 rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-xl">
        <div className="space-y-1">
          <div className="flex items-center space-x-2 text-indigo-400">
            <MessageSquare className="w-5 h-5" />
            <h2 className="text-lg font-bold text-white">Engineering Interview & Presentation Sentences</h2>
          </div>
          <p className="text-xs text-slate-300">
            Master project explanations, internships, AI research & technical presentations using N4 grammar in Romaji.
          </p>
        </div>

        {onOpenAiTutorWithPrompt && (
          <button
            onClick={() => onOpenAiTutorWithPrompt('Generate 3 new interview sentences in Romaji for an Embedded Systems software engineer using N4 grammar.')}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white text-xs font-semibold shadow-md cursor-pointer shrink-0"
          >
            <Sparkles className="w-4 h-4 text-yellow-300" />
            <span>Generate Custom Interview Sentence</span>
          </button>
        )}
      </div>

      {/* Filter Topics */}
      <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none">
        <span className="text-xs font-semibold text-slate-400 flex items-center gap-1 shrink-0 mr-1">
          <Filter className="w-3.5 h-3.5" /> Topic:
        </span>
        {topics.map((topic) => (
          <button
            key={topic}
            onClick={() => setSelectedTopic(topic)}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
              selectedTopic === topic
                ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30'
                : 'bg-slate-800/80 text-slate-400 border border-slate-700/80 hover:text-slate-200'
            }`}
          >
            {topic}
          </button>
        ))}
      </div>

      {/* Grid of Interview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {filteredSentences.map((item) => (
          <div
            key={item.id}
            className="bg-slate-900 border border-slate-800 hover:border-slate-700 rounded-2xl p-5 shadow-lg space-y-3 flex flex-col justify-between transition-all"
          >
            <div className="space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                  {item.topic}
                </span>
                <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded">
                  Grammar: {item.grammarUsed}
                </span>
              </div>

              {/* Japanese Romaji Sentence */}
              <div className="p-3.5 rounded-xl bg-slate-800/80 border border-slate-700/70 font-mono text-sm font-bold text-slate-100 leading-relaxed">
                "{item.sentenceRomaji}"
              </div>

              {/* English Meaning */}
              <p className="text-xs text-slate-300 font-medium pl-1">
                {item.englishMeaning}
              </p>
            </div>

            {/* Actions */}
            <div className="pt-3 border-t border-slate-800 flex items-center justify-between">
              <button
                onClick={() => speakRomaji(item.sentenceRomaji)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-600/20 text-indigo-300 hover:bg-indigo-600 hover:text-white text-xs font-medium transition-all cursor-pointer"
              >
                <Volume2 className="w-3.5 h-3.5" /> Pronounce
              </button>

              <button
                onClick={() => handleCopy(item)}
                className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-all cursor-pointer"
                title="Copy Sentence"
              >
                {copiedId === item.id ? (
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                ) : (
                  <Copy className="w-3.5 h-3.5" />
                )}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
