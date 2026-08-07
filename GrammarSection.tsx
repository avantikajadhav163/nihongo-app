import React, { useState } from 'react';
import { GrammarPattern, GrammarCategory } from '../types';
import { BookOpen, Bookmark, CheckCircle, Volume2, ArrowRight, Sparkles, Filter } from 'lucide-react';
import { speakRomaji } from '../utils/speech';

interface GrammarSectionProps {
  patterns: GrammarPattern[];
  searchQuery: string;
  masteredIds: string[];
  bookmarkedIds: string[];
  onToggleMaster: (id: string) => void;
  onToggleBookmark: (id: string) => void;
  onSelectPattern: (pattern: GrammarPattern) => void;
}

export const GrammarSection: React.FC<GrammarSectionProps> = ({
  patterns,
  searchQuery,
  masteredIds,
  bookmarkedIds,
  onToggleMaster,
  onToggleBookmark,
  onSelectPattern,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = [
    'All',
    'Appearance & Hearsay',
    'Favors & Giving',
    'Preparation & State',
    'Limits & Degree',
    'Decisions & Passives',
    'Conditions & Reasons',
    'Requests & Intentions',
    'Keigo & Expressions',
  ];

  const filteredPatterns = patterns.filter((p) => {
    const matchesSearch =
      p.pattern.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.meaning.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.lectureExamples.some((ex) => ex.sentenceRomaji.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesCategory =
      selectedCategory === 'All' || p.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="space-y-6">
      {/* Category Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
        <span className="text-xs font-semibold text-slate-400 flex items-center gap-1 shrink-0 mr-1">
          <Filter className="w-3.5 h-3.5" /> Filter:
        </span>
        {categories.map((cat) => {
          const isSelected = selectedCategory === cat;
          return (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                isSelected
                  ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30'
                  : 'bg-slate-800/80 text-slate-400 border border-slate-700/80 hover:text-slate-200 hover:bg-slate-800'
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Grid of Grammar Cards */}
      {filteredPatterns.length === 0 ? (
        <div className="text-center py-16 bg-slate-900/50 border border-slate-800 rounded-2xl p-6">
          <BookOpen className="w-10 h-10 text-slate-600 mx-auto mb-3" />
          <h3 className="text-sm font-bold text-slate-300">No grammar patterns found</h3>
          <p className="text-xs text-slate-500 mt-1">
            Try adjusting your search query or switching categories.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredPatterns.map((pattern) => {
            const isMastered = masteredIds.includes(pattern.id);
            const isBookmarked = bookmarkedIds.includes(pattern.id);
            const firstExample = pattern.lectureExamples[0];

            return (
              <div
                key={pattern.id}
                onClick={() => onSelectPattern(pattern)}
                className={`group relative bg-slate-900/90 border rounded-2xl p-5 shadow-lg transition-all duration-200 flex flex-col justify-between hover:border-indigo-500/60 hover:shadow-indigo-500/10 cursor-pointer ${
                  isMastered
                    ? 'border-emerald-500/40 bg-emerald-950/10'
                    : 'border-slate-800'
                }`}
              >
                <div className="space-y-3">
                  {/* Category Tag & Quick Actions */}
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-slate-800 text-indigo-300 border border-slate-700">
                      {pattern.category}
                    </span>

                    <div className="flex items-center space-x-1" onClick={(e) => e.stopPropagation()}>
                      <button
                        onClick={() => onToggleBookmark(pattern.id)}
                        className={`p-1.5 rounded-md transition-colors ${
                          isBookmarked
                            ? 'text-amber-400 bg-amber-500/10'
                            : 'text-slate-500 hover:text-slate-300'
                        }`}
                        title="Save to bookmarks"
                      >
                        <Bookmark className="w-3.5 h-3.5" />
                      </button>

                      <button
                        onClick={() => onToggleMaster(pattern.id)}
                        className={`p-1.5 rounded-md transition-colors ${
                          isMastered
                            ? 'text-emerald-400 bg-emerald-500/10'
                            : 'text-slate-500 hover:text-slate-300'
                        }`}
                        title="Mark mastered"
                      >
                        <CheckCircle className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  {/* Title & Meaning */}
                  <div>
                    <h3 className="text-lg font-bold text-white group-hover:text-indigo-300 transition-colors tracking-wide">
                      {pattern.pattern}
                    </h3>
                    <p className="text-xs text-slate-300 mt-1 line-clamp-2">
                      {pattern.meaning}
                    </p>
                  </div>

                  {/* Sample Lecture Example */}
                  {firstExample && (
                    <div className="p-3 rounded-xl bg-slate-800/60 border border-slate-700/60 text-xs space-y-1">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] text-slate-400 font-semibold uppercase">Example</span>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            speakRomaji(firstExample.sentenceRomaji);
                          }}
                          className="text-slate-400 hover:text-indigo-300"
                        >
                          <Volume2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <p className="font-mono text-indigo-200 font-medium">{firstExample.sentenceRomaji}</p>
                      <p className="text-slate-400 text-[11px]">{firstExample.englishMeaning}</p>
                    </div>
                  )}
                </div>

                {/* Footer action */}
                <div className="pt-4 mt-3 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-400 group-hover:text-indigo-300 transition-colors">
                  <span className="font-medium">View Complete Note</span>
                  <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
