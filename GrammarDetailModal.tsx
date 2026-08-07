import React from 'react';
import { GrammarPattern } from '../types';
import { X, Volume2, Bookmark, CheckCircle, Copy, Share2, Sparkles, Check, AlertTriangle, Lightbulb, BookOpen, Layers } from 'lucide-react';
import { speakRomaji } from '../utils/speech';

interface GrammarDetailModalProps {
  pattern: GrammarPattern | null;
  onClose: () => void;
  isMastered: boolean;
  isBookmarked: boolean;
  onToggleMaster: (id: string) => void;
  onToggleBookmark: (id: string) => void;
  onOpenAiTutorWithPrompt?: (prompt: string) => void;
}

export const GrammarDetailModal: React.FC<GrammarDetailModalProps> = ({
  pattern,
  onClose,
  isMastered,
  isBookmarked,
  onToggleMaster,
  onToggleBookmark,
  onOpenAiTutorWithPrompt,
}) => {
  const [copied, setCopied] = React.useState(false);

  if (!pattern) return null;

  const handleCopyMarkdown = () => {
    const markdownText = `==================================================

# ${pattern.pattern}

## Meaning
${pattern.meaning}

## When to Use
${pattern.whenToUse}

## Structure / Rule
### Noun
${pattern.structure.noun}

### I-adjective
${pattern.structure.iAdjective}

### Na-adjective
${pattern.structure.naAdjective}

### Verb
${pattern.structure.verb}

## Examples from the Lecture
${pattern.lectureExamples.map(e => `* ${e.sentenceRomaji}\n  ${e.englishMeaning}`).join('\n')}

## New Vocabulary
${pattern.newVocabulary.map(v => `* Word (Romaji): ${v.wordRomaji}\n  Meaning: ${v.meaning}\n  Usage: ${v.usage}`).join('\n')}

## Common Mistakes
${pattern.commonMistakes}

## Notes from Teacher
${pattern.teacherNotes.map(n => `* ${n}`).join('\n')}

## Additional Examples (Create Your Own - Technical / Engineering)
### Noun Example
* Sentence in Romaji: ${pattern.additionalTechnicalExamples.find(e => e.category === 'Noun')?.sentenceRomaji || ''}
  English Meaning: ${pattern.additionalTechnicalExamples.find(e => e.category === 'Noun')?.englishMeaning || ''}

### I-adjective Example
* Sentence in Romaji: ${pattern.additionalTechnicalExamples.find(e => e.category === 'I-adjective')?.sentenceRomaji || ''}
  English Meaning: ${pattern.additionalTechnicalExamples.find(e => e.category === 'I-adjective')?.englishMeaning || ''}

### Na-adjective Example
* Sentence in Romaji: ${pattern.additionalTechnicalExamples.find(e => e.category === 'Na-adjective')?.sentenceRomaji || ''}
  English Meaning: ${pattern.additionalTechnicalExamples.find(e => e.category === 'Na-adjective')?.englishMeaning || ''}

### Verb Example
* Sentence in Romaji: ${pattern.additionalTechnicalExamples.find(e => e.category === 'Verb')?.sentenceRomaji || ''}
  English Meaning: ${pattern.additionalTechnicalExamples.find(e => e.category === 'Verb')?.englishMeaning || ''}

## Quick Revision
${pattern.quickRevision.map(r => `* ${r}`).join('\n')}

==================================================`;

    navigator.clipboard.writeText(markdownText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/80 backdrop-blur-sm overflow-y-auto">
      <div 
        className="relative w-full max-w-4xl max-h-[90vh] bg-slate-900 border border-slate-700/80 rounded-2xl shadow-2xl overflow-hidden flex flex-col text-slate-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header bar */}
        <div className="flex items-center justify-between px-6 py-4 bg-slate-800/90 border-b border-slate-700/80 sticky top-0 z-20">
          <div className="flex items-center space-x-3">
            <span className="px-2.5 py-1 text-xs font-bold uppercase rounded-md bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
              {pattern.category}
            </span>
            <h2 className="text-xl sm:text-2xl font-bold text-white tracking-wide">
              {pattern.pattern}
            </h2>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={() => onToggleBookmark(pattern.id)}
              className={`p-2 rounded-lg border transition-all cursor-pointer ${
                isBookmarked
                  ? 'bg-amber-500/20 border-amber-500/50 text-amber-400'
                  : 'bg-slate-800 border-slate-700 text-slate-400 hover:text-slate-200'
              }`}
              title="Bookmark Pattern"
            >
              <Bookmark className="w-4 h-4" />
            </button>

            <button
              onClick={() => onToggleMaster(pattern.id)}
              className={`p-2 rounded-lg border transition-all cursor-pointer ${
                isMastered
                  ? 'bg-emerald-500/20 border-emerald-500/50 text-emerald-400'
                  : 'bg-slate-800 border-slate-700 text-slate-400 hover:text-slate-200'
              }`}
              title="Mark as Mastered"
            >
              <CheckCircle className="w-4 h-4" />
            </button>

            <button
              onClick={handleCopyMarkdown}
              className="p-2 rounded-lg bg-slate-800 border border-slate-700 text-slate-300 hover:text-white transition-all cursor-pointer"
              title="Copy Exact Markdown Format"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
            </button>

            <button
              onClick={onClose}
              className="p-2 rounded-lg bg-slate-800 border border-slate-700 text-slate-400 hover:text-white hover:bg-slate-700 transition-all cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Content body */}
        <div className="p-6 overflow-y-auto space-y-8 divide-y divide-slate-800">
          
          {/* Section: Meaning & When to Use */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
            <div className="bg-slate-800/40 border border-slate-700/60 p-4 rounded-xl space-y-2">
              <h3 className="text-xs font-bold uppercase tracking-wider text-indigo-400 flex items-center gap-1.5">
                <BookOpen className="w-4 h-4" /> Meaning
              </h3>
              <p className="text-sm font-medium text-slate-200 leading-relaxed">
                {pattern.meaning}
              </p>
            </div>

            <div className="bg-slate-800/40 border border-slate-700/60 p-4 rounded-xl space-y-2">
              <h3 className="text-xs font-bold uppercase tracking-wider text-sky-400 flex items-center gap-1.5">
                <Lightbulb className="w-4 h-4" /> When to Use
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                {pattern.whenToUse}
              </p>
            </div>
          </div>

          {/* Section: Structure / Rule */}
          <div className="pt-6 space-y-3">
            <h3 className="text-sm font-bold uppercase tracking-wider text-purple-400 flex items-center gap-2">
              <Layers className="w-4 h-4" /> Structure / Rule
            </h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="p-3.5 rounded-xl bg-slate-800/60 border border-slate-700/70">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-1">Noun</span>
                <p className="text-xs font-mono text-emerald-300">{pattern.structure.noun}</p>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-800/60 border border-slate-700/70">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-1">I-adjective</span>
                <p className="text-xs font-mono text-cyan-300">{pattern.structure.iAdjective}</p>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-800/60 border border-slate-700/70">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-1">Na-adjective</span>
                <p className="text-xs font-mono text-amber-300">{pattern.structure.naAdjective}</p>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-800/60 border border-slate-700/70">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-1">Verb</span>
                <p className="text-xs font-mono text-pink-300">{pattern.structure.verb}</p>
              </div>
            </div>
          </div>

          {/* Section: Lecture Examples */}
          <div className="pt-6 space-y-3">
            <h3 className="text-sm font-bold uppercase tracking-wider text-sky-400">
              Examples from the Lecture
            </h3>
            <div className="space-y-2.5">
              {pattern.lectureExamples.map((ex, idx) => (
                <div key={idx} className="p-3.5 rounded-xl bg-slate-800/70 border border-slate-700/80 flex items-start justify-between gap-3">
                  <div className="space-y-1">
                    <p className="text-sm font-bold text-white tracking-wide font-mono">
                      {ex.sentenceRomaji}
                    </p>
                    <p className="text-xs text-slate-300">
                      {ex.englishMeaning}
                    </p>
                  </div>
                  <button
                    onClick={() => speakRomaji(ex.sentenceRomaji)}
                    className="p-2 rounded-lg bg-slate-700/60 hover:bg-slate-700 text-indigo-300 hover:text-white transition-all cursor-pointer"
                    title="Pronounce Romaji"
                  >
                    <Volume2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Section: New Vocabulary */}
          <div className="pt-6 space-y-3">
            <h3 className="text-sm font-bold uppercase tracking-wider text-emerald-400">
              New Vocabulary
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {pattern.newVocabulary.map((vocab, idx) => (
                <div key={idx} className="p-3 rounded-xl bg-slate-800/40 border border-slate-700/60 space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold font-mono text-emerald-300">{vocab.wordRomaji}</span>
                    <button
                      onClick={() => speakRomaji(vocab.wordRomaji)}
                      className="p-1 text-slate-400 hover:text-emerald-300"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <p className="text-xs text-slate-200 font-medium">{vocab.meaning}</p>
                  <p className="text-[11px] text-slate-400 italic">Usage: {vocab.usage}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Section: Common Mistakes & Notes */}
          <div className="pt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/30 space-y-2">
              <h3 className="text-xs font-bold uppercase tracking-wider text-rose-400 flex items-center gap-1.5">
                <AlertTriangle className="w-4 h-4" /> Common Mistakes
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                {pattern.commonMistakes}
              </p>
            </div>

            <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/30 space-y-2">
              <h3 className="text-xs font-bold uppercase tracking-wider text-amber-400 flex items-center gap-1.5">
                <Lightbulb className="w-4 h-4" /> Notes from Teacher
              </h3>
              <ul className="text-xs text-slate-300 space-y-1 list-disc list-inside">
                {pattern.teacherNotes.map((note, idx) => (
                  <li key={idx}>{note}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* Section: Additional Examples (Technical / Electronics / AI / IoT) */}
          <div className="pt-6 space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-bold uppercase tracking-wider text-purple-400">
                  Additional Technical Examples (Electronics, AI, IoT, Embedded)
                </h3>
                <p className="text-xs text-slate-400">
                  Tailored sentences created for engineering projects, presentations & research.
                </p>
              </div>

              {onOpenAiTutorWithPrompt && (
                <button
                  onClick={() => onOpenAiTutorWithPrompt(`Generate more technical examples in Romaji for ${pattern.pattern}`)}
                  className="flex items-center gap-1 text-xs px-2.5 py-1 rounded-lg bg-purple-600/30 text-purple-300 border border-purple-500/40 hover:bg-purple-600/50 cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5" /> More Examples
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {pattern.additionalTechnicalExamples.map((ex, idx) => (
                <div key={idx} className="p-3.5 rounded-xl bg-slate-800/80 border border-slate-700/80 space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-indigo-500/20 text-indigo-300">
                      {ex.category} Example
                    </span>
                    <button
                      onClick={() => speakRomaji(ex.sentenceRomaji)}
                      className="p-1 text-indigo-300 hover:text-white"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <p className="text-xs font-bold font-mono text-slate-100">{ex.sentenceRomaji}</p>
                  <p className="text-xs text-slate-300">{ex.englishMeaning}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Section: Quick Revision */}
          <div className="pt-6 space-y-3 pb-2">
            <h3 className="text-sm font-bold uppercase tracking-wider text-emerald-400">
              Quick Revision
            </h3>
            <div className="p-4 rounded-xl bg-slate-800/60 border border-slate-700/80">
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-200">
                {pattern.quickRevision.map((rev, idx) => (
                  <li key={idx} className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0"></span>
                    <span>{rev}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};
