import React, { useState, useEffect } from 'react';
import { GrammarPattern, StudyProgress } from './types';
import { grammarPatternsData } from './data/grammarData';
import { vocabularyList } from './data/vocabularyData';
import { summaryTableData } from './data/summaryTableData';
import { interviewSentencesData } from './data/interviewData';
import { practiceQuestionsData } from './data/practiceQuestionsData';

import { Header } from './components/Header';
import { GrammarSection } from './components/GrammarSection';
import { SummaryTableSection } from './components/SummaryTableSection';
import { VocabularySection } from './components/VocabularySection';
import { InterviewSection } from './components/InterviewSection';
import { PracticeArena } from './components/PracticeArena';
import { GrammarDetailModal } from './components/GrammarDetailModal';
import { AiTutorModal } from './components/AiTutorModal';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('grammar');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Local storage persisted progress
  const [progress, setProgress] = useState<StudyProgress>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('jlpt_n4_study_progress');
      if (saved) {
        try {
          return JSON.parse(saved);
        } catch (e) {
          console.error('Failed to parse study progress', e);
        }
      }
    }
    return {
      masteredGrammarIds: [],
      bookmarkedGrammarIds: [],
      quizScores: {},
      masteredVocabIds: [],
    };
  });

  useEffect(() => {
    localStorage.setItem('jlpt_n4_study_progress', JSON.stringify(progress));
  }, [progress]);

  // Selected pattern modal
  const [selectedPattern, setSelectedPattern] = useState<GrammarPattern | null>(null);

  // AI Tutor Modal
  const [isAiTutorOpen, setIsAiTutorOpen] = useState(false);
  const [aiTutorPrompt, setAiTutorPrompt] = useState('');

  const handleToggleMasterGrammar = (id: string) => {
    setProgress((prev) => {
      const exists = prev.masteredGrammarIds.includes(id);
      return {
        ...prev,
        masteredGrammarIds: exists
          ? prev.masteredGrammarIds.filter((item) => item !== id)
          : [...prev.masteredGrammarIds, id],
      };
    });
  };

  const handleToggleBookmarkGrammar = (id: string) => {
    setProgress((prev) => {
      const exists = prev.bookmarkedGrammarIds.includes(id);
      return {
        ...prev,
        bookmarkedGrammarIds: exists
          ? prev.bookmarkedGrammarIds.filter((item) => item !== id)
          : [...prev.bookmarkedGrammarIds, id],
      };
    });
  };

  const handleToggleMasterVocab = (id: string) => {
    setProgress((prev) => {
      const exists = prev.masteredVocabIds.includes(id);
      return {
        ...prev,
        masteredVocabIds: exists
          ? prev.masteredVocabIds.filter((item) => item !== id)
          : [...prev.masteredVocabIds, id],
      };
    });
  };

  const handleOpenAiTutorWithPrompt = (promptText: string) => {
    setAiTutorPrompt(promptText);
    setIsAiTutorOpen(true);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-indigo-500 selection:text-white">
      {/* Top Header */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        progress={progress}
        onOpenAiTutor={() => {
          setAiTutorPrompt('');
          setIsAiTutorOpen(true);
        }}
      />

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {activeTab === 'grammar' && (
          <GrammarSection
            patterns={grammarPatternsData}
            searchQuery={searchQuery}
            masteredIds={progress.masteredGrammarIds}
            bookmarkedIds={progress.bookmarkedGrammarIds}
            onToggleMaster={handleToggleMasterGrammar}
            onToggleBookmark={handleToggleBookmarkGrammar}
            onSelectPattern={(pattern) => setSelectedPattern(pattern)}
          />
        )}

        {activeTab === 'summary' && (
          <SummaryTableSection data={summaryTableData} />
        )}

        {activeTab === 'vocab' && (
          <VocabularySection
            vocabulary={vocabularyList}
            masteredIds={progress.masteredVocabIds}
            onToggleMaster={handleToggleMasterVocab}
          />
        )}

        {activeTab === 'interview' && (
          <InterviewSection
            sentences={interviewSentencesData}
            onOpenAiTutorWithPrompt={handleOpenAiTutorWithPrompt}
          />
        )}

        {activeTab === 'practice' && (
          <PracticeArena
            questions={practiceQuestionsData}
            onOpenAiTutorWithPrompt={handleOpenAiTutorWithPrompt}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800/80 bg-slate-900/60 py-6 mt-12 text-center text-xs text-slate-400 space-y-1">
        <p>JLPT N4 Japanese Study Studio • Electronics, Embedded Systems & AI Edition</p>
        <p className="text-[11px] text-slate-400">Strict Romaji Transliteration System • Prepared for Engineering Students & Researchers</p>
      </footer>

      {/* Modals */}
      <GrammarDetailModal
        pattern={selectedPattern}
        onClose={() => setSelectedPattern(null)}
        isMastered={selectedPattern ? progress.masteredGrammarIds.includes(selectedPattern.id) : false}
        isBookmarked={selectedPattern ? progress.bookmarkedGrammarIds.includes(selectedPattern.id) : false}
        onToggleMaster={handleToggleMasterGrammar}
        onToggleBookmark={handleToggleBookmarkGrammar}
        onOpenAiTutorWithPrompt={handleOpenAiTutorWithPrompt}
      />

      <AiTutorModal
        isOpen={isAiTutorOpen}
        onClose={() => setIsAiTutorOpen(false)}
        initialPrompt={aiTutorPrompt}
      />
    </div>
  );
}
