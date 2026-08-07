import { PracticeQuestion } from '../types';

export const practiceQuestionsData: PracticeQuestion[] = [
  // 10 Fill in the Blanks
  {
    id: 'f1',
    type: 'fillInBlanks',
    question: 'Kono de-ta wa tadashii _____ desu.',
    promptText: 'Fill in the blank with "seems like" / "looks like".',
    options: ['mitai', 'kara', 'node', 'noni'],
    answer: 'mitai',
    explanation: 'Use "mitai" after I-adjectives or plain form to mean "seems like" based on observation.',
    category: 'Fill in Blanks'
  },
  {
    id: 'f2',
    type: 'fillInBlanks',
    question: 'Kouhai ni kodo o naoshite _____ (did as a favor).',
    promptText: 'Choose the helper verb for doing a favor for a junior.',
    options: ['ageta', 'moratta', 'kureta', 'kitta'],
    answer: 'ageta',
    explanation: 'Verb-te + ageta means "did a favor for someone else".',
    category: 'Fill in Blanks'
  },
  {
    id: 'f3',
    type: 'fillInBlanks',
    question: 'Kaigi no mae ni de-ta o chekku shite _____ (do in advance).',
    promptText: 'Fill in the blank for doing something in advance.',
    options: ['oku', 'kuru', 'iku', 'shimau'],
    answer: 'oku',
    explanation: 'Verb-te + oku means doing an action in advance.',
    category: 'Fill in Blanks'
  },
  {
    id: 'f4',
    type: 'fillInBlanks',
    question: 'Kono kodo wa naga-_____ (too long).',
    promptText: 'Fill in the blank for "too / excessively".',
    options: ['sugiru', 'mitai', 'hazu', 'saseru'],
    answer: 'sugiru',
    explanation: 'Drop ~i from I-adjective + sugiru = excessively long.',
    category: 'Fill in Blanks'
  },
  {
    id: 'f5',
    type: 'fillInBlanks',
    question: 'Pasokon no tsukai-_____ (how to use) o oshiete kudasai.',
    promptText: 'Fill in the suffix for "way of / method".',
    options: ['kata', 'mono', 'koto', 'tara'],
    answer: 'kata',
    explanation: 'Masu-stem + kata means "way of doing / method".',
    category: 'Fill in Blanks'
  },
  {
    id: 'f6',
    type: 'fillInBlanks',
    question: 'FPGA ni puroguramu ga kaki-konde _____ (remains written state).',
    promptText: 'Choose the verb for an intentionally left resulting state.',
    options: ['aru', 'iru', 'oku', 'kuru'],
    answer: 'aru',
    explanation: 'Transitive verb-te + aru indicates an intentional state.',
    category: 'Fill in Blanks'
  },
  {
    id: 'f7',
    type: 'fillInBlanks',
    question: 'Raishuu shucchou suru koto _____ natta.',
    promptText: 'Choose the correct particle before natta for "it was decided that".',
    options: ['ni', 'o', 'ga', 'to'],
    answer: 'ni',
    explanation: 'Plain verb + koto NI naru means "it has been decided that".',
    category: 'Fill in Blanks'
  },
  {
    id: 'f8',
    type: 'fillInBlanks',
    question: 'Kono kairo wa abuna-_____ desu (looks dangerous).',
    promptText: 'Fill in for immediate visual appearance.',
    options: ['sou', 'sou da', 'mitai', 'rasii'],
    answer: 'sou',
    explanation: 'Drop ~i from abunai + sou = looks dangerous.',
    category: 'Fill in Blanks'
  },
  {
    id: 'f9',
    type: 'fillInBlanks',
    question: 'Benkyou shita _____ shiken ni ochimashita (even though).',
    promptText: 'Choose the conjunction for "even though / despite".',
    options: ['noni', 'node', 'kara', 'tara'],
    answer: 'noni',
    explanation: 'Plain verb + noni means "even though / despite".',
    category: 'Fill in Blanks'
  },
  {
    id: 'f10',
    type: 'fillInBlanks',
    question: 'Bugu o mitsuketa _____, sugu ni naoshimasu (if).',
    promptText: 'Choose the conditional "if / when".',
    options: ['ra', 'ba', 'to', 'nara'],
    answer: 'ra',
    explanation: 'Ta-form + ra (mitsuketa-ra) = if/when I find a bug.',
    category: 'Fill in Blanks'
  },

  // 10 Translation Questions
  {
    id: 't1',
    type: 'translation',
    question: 'Translate: "I heard the meeting is at 3:00."',
    promptText: 'Write in Romaji using hearsay ~sou / da sou.',
    answer: 'Kaigi wa san-ji kara da sou desu.',
    explanation: 'Hearsay with Nouns uses "da sou desu".',
    category: 'Translation'
  },
  {
    id: 't2',
    type: 'translation',
    question: 'Translate: "Please don\'t touch this circuit."',
    promptText: 'Write in Romaji using ~naide kudasai.',
    answer: 'Kono kairo ni sarawanaide kudasai.',
    explanation: 'Nai-form + de kudasai = Please do not...',
    category: 'Translation'
  },
  {
    id: 't3',
    type: 'translation',
    question: 'Translate: "Even though I fixed it, it doesn\'t work."',
    promptText: 'Write in Romaji using ~noni.',
    answer: 'Naoshita noni, ugokanai.',
    explanation: 'Naoshita (fixed) + noni (even though) + ugokanai (doesn\'t work).',
    category: 'Translation'
  },
  {
    id: 't4',
    type: 'translation',
    question: 'Translate: "It looks like it\'s going to rain."',
    promptText: 'Write in Romaji using ~sou (appearance).',
    answer: 'Ame ga furi-sou desu.',
    explanation: 'Furu (masu-stem: furi) + sou desu.',
    category: 'Translation'
  },
  {
    id: 't5',
    type: 'translation',
    question: 'Translate: "I was told to rewrite the code (Passive)."',
    promptText: 'Write in Romaji using Passive form.',
    answer: 'Kodo o kaki-naosaremashita.',
    explanation: 'Kaki-naosu -> Kaki-naosareru (passive).',
    category: 'Translation'
  },
  {
    id: 't6',
    type: 'translation',
    question: 'Translate: "I will check the server before the presentation in advance."',
    promptText: 'Write in Romaji using ~te oku.',
    answer: 'Purezen no mae ni saba- o chekku shite okimasu.',
    explanation: 'Chekku shite + oku (in advance).',
    category: 'Translation'
  },
  {
    id: 't7',
    type: 'translation',
    question: 'Translate: "This API is easy to use."',
    promptText: 'Write in Romaji using ~yasui.',
    answer: 'Kono API wa tsukai-yasui desu.',
    explanation: 'Masu-stem (tsukai) + yasui.',
    category: 'Translation'
  },
  {
    id: 't8',
    type: 'translation',
    question: 'Translate: "It has been decided that I will lead the AI project."',
    promptText: 'Write in Romaji using ~koto ni naru.',
    answer: 'AI purojekuto o ri-do suru koto ni natta.',
    explanation: 'Plain verb + koto ni natta.',
    category: 'Translation'
  },
  {
    id: 't9',
    type: 'translation',
    question: 'Translate: "I accidentally broke the sensor during experiment."',
    promptText: 'Write in Romaji using ~te shimau.',
    answer: 'Jikken de sensaa o koshou shite shimatta.',
    explanation: 'Te-form + shimatta expresses regret over an error.',
    category: 'Translation'
  },
  {
    id: 't10',
    type: 'translation',
    question: 'Translate: "This calculation should be correct."',
    promptText: 'Write in Romaji using ~hazu.',
    answer: 'Kono keisan wa tadashii hazu desu.',
    explanation: 'Plain adjective + hazu desu.',
    category: 'Translation'
  },

  // 10 Sentence Making Questions
  {
    id: 'm1',
    type: 'sentenceMaking',
    question: 'Make a sentence using "Tara" (If/When).',
    promptText: 'Target keyword: Tara',
    answer: 'Bugu o mitsuketa ra, naoshimasu.',
    explanation: 'Used for conditional setup.',
    category: 'Sentence Making'
  },
  {
    id: 'm2',
    type: 'sentenceMaking',
    question: 'Make a sentence using "Morau" (Receive favor).',
    promptText: 'Target keyword: Morau',
    answer: 'Senpai ni kodo o chekku shite moratta.',
    explanation: 'Receive help from senior.',
    category: 'Sentence Making'
  },
  {
    id: 'm3',
    type: 'sentenceMaking',
    question: 'Make a sentence using "Mama" (Left in a state).',
    promptText: 'Target keyword: Mama',
    answer: 'Saba- o tsuketa mama ni shite kudasai.',
    explanation: 'Keep the server turned on as it is.',
    category: 'Sentence Making'
  },
  {
    id: 'm4',
    type: 'sentenceMaking',
    question: 'Make a sentence using "Hazu" (Should).',
    promptText: 'Target keyword: Hazu',
    answer: 'Maikon wa seijou ni ugoku hazu desu.',
    explanation: 'Expectation based on logic.',
    category: 'Sentence Making'
  },
  {
    id: 'm5',
    type: 'sentenceMaking',
    question: 'Make a sentence using "Noni" (Even though).',
    promptText: 'Target keyword: Noni',
    answer: 'Naoshita noni, era- ga deru.',
    explanation: 'Contrast with disappointment.',
    category: 'Sentence Making'
  },
  {
    id: 'm6',
    type: 'sentenceMaking',
    question: 'Make a sentence using "Sugiru" (Too much).',
    promptText: 'Target keyword: Sugiru',
    answer: 'Kono kairo no teikou wa takai-sugiru.',
    explanation: 'Resistance is excessively high.',
    category: 'Sentence Making'
  },
  {
    id: 'm7',
    type: 'sentenceMaking',
    question: 'Make a sentence using "Te oku" (In advance).',
    promptText: 'Target keyword: Te oku',
    answer: 'Kaigi no mae ni de-ta o junbi shite oku.',
    explanation: 'Preparing data ahead of time.',
    category: 'Sentence Making'
  },
  {
    id: 'm8',
    type: 'sentenceMaking',
    question: 'Make a sentence using "Mitai" (Resemblance).',
    promptText: 'Target keyword: Mitai',
    answer: 'Kono de-ta wa noizu mitai desu.',
    explanation: 'Resembles noise data.',
    category: 'Sentence Making'
  },
  {
    id: 'm9',
    type: 'sentenceMaking',
    question: 'Make a sentence using "Koto ni naru" (Decision).',
    promptText: 'Target keyword: Koto ni naru',
    answer: 'Atarashii bu de hataraku koto ni narimashita.',
    explanation: 'External decision made by company.',
    category: 'Sentence Making'
  },
  {
    id: 'm10',
    type: 'sentenceMaking',
    question: 'Make a sentence using "N desu" (Explanation).',
    promptText: 'Target keyword: N desu',
    answer: 'Kono kodo ga ugokanai n desu.',
    explanation: 'Providing background explanation.',
    category: 'Sentence Making'
  },

  // 5 Speaking Practice Questions
  {
    id: 's1',
    type: 'speaking',
    question: '1. Describe your favorite programming language using ~yasui (easy to).',
    promptText: 'Prompt: Kono gengo wa kodo ga yomi-yasui desu.',
    answer: 'Kono gengo wa kodo ga yomi-yasui desu.',
    explanation: 'Practice speaking aloud in clear Romaji.',
    category: 'Speaking Practice'
  },
  {
    id: 's2',
    type: 'speaking',
    question: '2. Explain a mistake you made in a lab using ~te shimau.',
    promptText: 'Prompt: Jikken de sensaa o koshou shite shimaimashita.',
    answer: 'Jikken de sensaa o koshou shite shimaimashita.',
    explanation: 'Practice expressing regret over accidental mistakes.',
    category: 'Speaking Practice'
  },
  {
    id: 's3',
    type: 'speaking',
    question: '3. Talk about your preparation for an interview using ~te oku.',
    promptText: 'Prompt: Mensetsu no mae ni shisutemu o chekku shite okimasu.',
    answer: 'Mensetsu no mae ni shisutemu o chekku shite okimasu.',
    explanation: 'Practice describing interview preparation.',
    category: 'Speaking Practice'
  },
  {
    id: 's4',
    type: 'speaking',
    question: '4. Describe a robot you saw using ~mitai.',
    promptText: 'Prompt: Kono robo-to wa hito mitai ni ugokimasu.',
    answer: 'Kono robo-to wa hito mitai ni ugokimasu.',
    explanation: 'Practice describing resemblances.',
    category: 'Speaking Practice'
  },
  {
    id: 's5',
    type: 'speaking',
    question: '5. Explain a company rule using ~koto ni natte iru.',
    promptText: 'Prompt: Kisha de wa mainichi kodo review o suru koto ni natte iru.',
    answer: 'Kisha de wa mainichi kodo review o suru koto ni natte iru.',
    explanation: 'Practice explaining established rules.',
    category: 'Speaking Practice'
  }
];
