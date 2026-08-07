import React, { useState } from 'react';
import { VocabularyItem } from '../types';
import { BrainCircuit, Volume2, Search, RotateCw, CheckCircle, List, ArrowLeft, ArrowRight, Sparkles } from 'lucide-react';
import { speakRomaji } from '../utils/speech';

interface VocabularySectionProps {
  vocabulary: VocabularyItem[];
  masteredIds: string[];
  onToggleMaster: (id: string) => void;
}

export const VocabularySection: React.FC<VocabularySectionProps> = ({
  vocabulary,
  masteredIds,
  onToggleMaster,
}) => {
  const [mode, setMode] = useState<'list' | 'flashcards'>('list');
  const [filterQuery, setFilterQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  
  // Flashcard state
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  const categories = ['All', ...Array.from(new Set(vocabulary.map((v) => v.category)))];

  const filteredVocab = vocabulary.filter((v) => {
    const matchesSearch =
      v.wordRomaji.toLowerCase().includes(filterQuery.toLowerCase()) ||
      v.meaning.toLowerCase().includes(filterQuery.toLowerCase()) ||
      v.exampleRomaji.toLowerCase().includes(filterQuery.toLowerCase());

    const matchesCategory = selectedCategory === 'All' || v.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  const currentFlashcard = filteredVocab[currentIndex] || filteredVocab[0];

  const handleNextCard = () => {
    setIsFlipped(false);
    setCurrentIndex((prev) => (prev + 1) % filteredVocab.length);
  };

  const handlePrevCard = () => {
    setIsFlipped(false);
    setCurrentIndex((prev) => (prev - 1 + filteredVocab.length) % filteredVocab.length);
  };

  const handleShuffle = () => {
    setIsFlipped(false);
    const randomIndex = Math.floor(Math.random() * filteredVocab.length);
    setCurrentIndex(randomIndex);
  };

  return (
    <div className="space-y-6">
      {/* Top Controls Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-slate-900 border border-slate-800 p-4 rounded-2xl">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center text-indigo-400">
            <BrainCircuit className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-base font-bold text-white">Complete Vocabulary List</h2>
            <p className="text-xs text-slate-400">Word (Romaji) • Meaning • Example Sentence</p>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          <button
            onClick={() => setMode('list')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all cursor-pointer ${
              mode === 'list'
                ? 'bg-indigo-600 border-indigo-500 text-white shadow-md'
                : 'bg-slate-800 border-slate-700 text-slate-400 hover:text-slate-200'
            }`}
          >
            <List className="w-3.5 h-3.5" />
            <span>List View</span>
          </button>

          <button
            onClick={() => setMode('flashcards')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all cursor-pointer ${
              mode === 'flashcards'
                ? 'bg-indigo-600 border-indigo-500 text-white shadow-md'
                : 'bg-slate-800 border-slate-700 text-slate-400 hover:text-slate-200'
            }`}
          >
            <RotateCw className="w-3.5 h-3.5" />
            <span>Flashcard Mode</span>
          </button>
        </div>
      </div>

      {/* Mode 1: List View */}
      {mode === 'list' && (
        <div className="space-y-4">
          {/* Filters */}
          <div className="flex flex-col sm:flex-row gap-3 items-center justify-between">
            <div className="relative w-full sm:w-72">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                placeholder="Search vocabulary..."
                value={filterQuery}
                onChange={(e) => setFilterQuery(e.target.value)}
                className="w-full pl-9 pr-3 py-1.5 text-xs rounded-xl bg-slate-900 border border-slate-800 text-slate-200 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
              />
            </div>

            <div className="flex gap-1.5 overflow-x-auto max-w-full pb-1 scrollbar-none">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                    selectedCategory === cat
                      ? 'bg-indigo-600 text-white'
                      : 'bg-slate-800/80 text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Table */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-xl">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-slate-800/80 border-b border-slate-700/80 text-slate-300 uppercase tracking-wider font-semibold">
                    <th className="py-3.5 px-4">Word (Romaji)</th>
                    <th className="py-3.5 px-4">Meaning</th>
                    <th className="py-3.5 px-4">Example Sentence</th>
                    <th className="py-3.5 px-4">Category</th>
                    <th className="py-3.5 px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800 text-slate-200">
                  {filteredVocab.map((item) => {
                    const isMastered = masteredIds.includes(item.id);
                    return (
                      <tr key={item.id} className="hover:bg-slate-800/40 transition-colors">
                        <td className="py-3.5 px-4 font-bold font-mono text-emerald-300 whitespace-nowrap">
                          {item.wordRomaji}
                        </td>
                        <td className="py-3.5 px-4 font-medium text-slate-200">
                          {item.meaning}
                        </td>
                        <td className="py-3.5 px-4 font-mono text-slate-300 text-[11px]">
                          {item.exampleRomaji}
                        </td>
                        <td className="py-3.5 px-4 whitespace-nowrap">
                          <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-slate-800 text-indigo-300 border border-slate-700">
                            {item.category}
                          </span>
                        </td>
                        <td className="py-3.5 px-4 text-right whitespace-nowrap">
                          <div className="flex items-center justify-end space-x-1">
                            <button
                              onClick={() => speakRomaji(item.wordRomaji)}
                              className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-indigo-300 hover:text-white transition-all cursor-pointer"
                              title="Listen Word"
                            >
                              <Volume2 className="w-3.5 h-3.5" />
                            </button>
                            <button
                              onClick={() => onToggleMaster(item.id)}
                              className={`p-1.5 rounded-lg transition-all cursor-pointer ${
                                isMastered
                                  ? 'bg-emerald-500/20 text-emerald-400'
                                  : 'bg-slate-800 hover:bg-slate-700 text-slate-500 hover:text-slate-300'
                              }`}
                              title="Toggle Mastered"
                            >
                              <CheckCircle className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Mode 2: Flashcards */}
      {mode === 'flashcards' && (
        <div className="max-w-xl mx-auto space-y-6 py-4">
          {filteredVocab.length === 0 ? (
            <div className="text-center py-12 text-slate-500">
              No vocabulary cards available for flashcard mode.
            </div>
          ) : (
            <>
              {/* Card counter & Shuffle */}
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span>
                  Card <strong className="text-white">{currentIndex + 1}</strong> of{' '}
                  <strong className="text-white">{filteredVocab.length}</strong>
                </span>
                <button
                  onClick={handleShuffle}
                  className="flex items-center gap-1 text-indigo-400 hover:text-indigo-300 cursor-pointer"
                >
                  <RotateCw className="w-3.5 h-3.5" /> Shuffle
                </button>
              </div>

              {/* 3D Flashcard Container */}
              <div
                onClick={() => setIsFlipped(!isFlipped)}
                className="relative h-72 w-full rounded-2xl bg-gradient-to-br from-slate-900 to-slate-800 border-2 border-slate-700/80 p-6 flex flex-col justify-between shadow-2xl cursor-pointer select-none transition-all duration-300 hover:border-indigo-500/60"
              >
                {!isFlipped ? (
                  /* Front Side */
                  <div className="flex-1 flex flex-col items-center justify-center space-y-3 text-center">
                    <span className="text-[10px] uppercase tracking-widest px-2.5 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 font-semibold border border-indigo-500/30">
                      {currentFlashcard.category}
                    </span>
                    <h3 className="text-3xl font-extrabold text-white font-mono tracking-wide">
                      {currentFlashcard.wordRomaji}
                    </h3>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        speakRomaji(currentFlashcard.wordRomaji);
                      }}
                      className="p-2 rounded-full bg-slate-800 text-indigo-300 hover:bg-indigo-600 hover:text-white transition-all shadow-md"
                    >
                      <Volume2 className="w-5 h-5" />
                    </button>
                    <p className="text-[11px] text-slate-400 pt-2">Click or tap card to flip for meaning</p>
                  </div>
                ) : (
                  /* Back Side */
                  <div className="flex-1 flex flex-col items-center justify-center space-y-3 text-center">
                    <span className="text-[10px] uppercase tracking-widest px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 font-semibold border border-emerald-500/30">
                      Meaning
                    </span>
                    <p className="text-2xl font-bold text-emerald-200">
                      {currentFlashcard.meaning}
                    </p>
                    <div className="p-3 rounded-xl bg-slate-800/80 border border-slate-700/80 text-xs text-slate-300 font-mono">
                      "{currentFlashcard.exampleRomaji}"
                    </div>
                  </div>
                )}
              </div>

              {/* Flashcard Controls */}
              <div className="flex items-center justify-between gap-3">
                <button
                  onClick={handlePrevCard}
                  className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold border border-slate-700 transition-all cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" /> Previous
                </button>

                <button
                  onClick={() => onToggleMaster(currentFlashcard.id)}
                  className={`flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                    masteredIds.includes(currentFlashcard.id)
                      ? 'bg-emerald-600/30 text-emerald-400 border-emerald-500/40'
                      : 'bg-slate-800 text-slate-300 border-slate-700 hover:text-white'
                  }`}
                >
                  <CheckCircle className="w-4 h-4" />
                  <span>{masteredIds.includes(currentFlashcard.id) ? 'Mastered' : 'Mark Mastered'}</span>
                </button>

                <button
                  onClick={handleNextCard}
                  className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold shadow-md shadow-indigo-600/20 transition-all cursor-pointer"
                >
                  <span>Next</span> <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
};
