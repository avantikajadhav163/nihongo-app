export interface GrammarRule {
  noun: string;
  iAdjective: string;
  naAdjective: string;
  verb: string;
}

export interface LectureExample {
  sentenceRomaji: string;
  englishMeaning: string;
}

export interface NewVocabulary {
  wordRomaji: string;
  meaning: string;
  usage: string;
}

export interface TechnicalExample {
  category: 'Noun' | 'I-adjective' | 'Na-adjective' | 'Verb';
  sentenceRomaji: string;
  englishMeaning: string;
}

export type GrammarCategory = 
  | 'Appearance & Hearsay'
  | 'Favors & Giving'
  | 'Preparation & State'
  | 'Limits & Degree'
  | 'Decisions & Passives'
  | 'Conditions & Reasons'
  | 'Requests & Intentions'
  | 'Keigo & Expressions';

export interface GrammarPattern {
  id: string;
  pattern: string;
  meaning: string;
  whenToUse: string;
  category: GrammarCategory;
  structure: GrammarRule;
  lectureExamples: LectureExample[];
  newVocabulary: NewVocabulary[];
  commonMistakes: string;
  teacherNotes: string[];
  additionalTechnicalExamples: TechnicalExample[];
  quickRevision: string[];
}

export interface VocabularyItem {
  id: string;
  wordRomaji: string;
  meaning: string;
  exampleRomaji: string;
  category: string;
}

export interface SummaryTableRow {
  pattern: string;
  meaning: string;
  rule: string;
  commonUsage: string;
}

export type InterviewTopic = 
  | 'My Project'
  | 'My Internship'
  | 'My Final Year Project'
  | 'AI'
  | 'Embedded Systems'
  | 'FPGA'
  | 'IoT'
  | 'Research Paper'
  | 'Presentation';

export interface InterviewSentence {
  id: string;
  topic: InterviewTopic;
  sentenceRomaji: string;
  englishMeaning: string;
  grammarUsed: string;
}

export interface PracticeQuestion {
  id: string;
  type: 'fillInBlanks' | 'translation' | 'sentenceMaking' | 'speaking';
  question: string;
  promptText?: string;
  options?: string[];
  answer: string;
  explanation: string;
  category: string;
}

export interface StudyProgress {
  masteredGrammarIds: string[];
  bookmarkedGrammarIds: string[];
  quizScores: Record<string, number>;
  masteredVocabIds: string[];
}
