import { GrammarPattern } from '../types';

export const grammarPatternsData: GrammarPattern[] = [
  {
    id: 'mitai',
    pattern: '~ MITAI',
    meaning: 'Looks like, seems like, or similar to (based on visual observation or resemblance).',
    whenToUse: 'Use when making a comparison based on your own observation or when something resembles another thing.',
    category: 'Appearance & Hearsay',
    structure: {
      noun: 'Noun + mitai (e.g. robo-to mitai)',
      iAdjective: 'Dictionary form + mitai (e.g. takai mitai)',
      naAdjective: 'Na-stem + mitai (e.g. fukuzatsu mitai)',
      verb: 'Plain form (Dictionary / Nai / Ta) + mitai (e.g. shimatte iru mitai)',
    },
    lectureExamples: [
      { sentenceRomaji: 'Ohimesama mitai desu!', englishMeaning: 'You look like a princess!' },
      { sentenceRomaji: 'Mise wa shimatte iru mitai desu.', englishMeaning: 'Looks like the shop is closed.' },
    ],
    newVocabulary: [
      { wordRomaji: 'Ohimesama', meaning: 'Princess', usage: 'Ohimesama mitai (Like a princess)' },
      { wordRomaji: 'Shimeru', meaning: 'To close', usage: 'Mise ga shimatte iru (The shop is closed)' },
    ],
    commonMistakes: 'Mistaking "mitai" for "sou". "Mitai" expresses overall resemblance or personal deduction, while "sou" is an immediate visual impression without prior analysis.',
    teacherNotes: [
      'Mitai can follow nouns directly without any particle like "no".',
      'In casual conversation, "mitai" behaves like a Na-adjective (e.g., mitai na + Noun).',
      'Always keep Japanese strictly in Romaji during study notes.'
    ],
    additionalTechnicalExamples: [
      { category: 'Noun', sentenceRomaji: 'Kono de-ta wa noizu mitai desu.', englishMeaning: 'This data looks like noise.' },
      { category: 'I-adjective', sentenceRomaji: 'Keisan ga tadashii mitai desu.', englishMeaning: 'It seems the calculation is correct.' },
      { category: 'Na-adjective', sentenceRomaji: 'Kono settei wa fukuzatsu mitai desu.', englishMeaning: 'This setting seems complicated.' },
      { category: 'Verb', sentenceRomaji: 'Sensaa ga koshou shita mitai desu.', englishMeaning: 'It looks like the sensor broke.' },
    ],
    quickRevision: [
      'Noun + mitai = Looks like [Noun]',
      'Plain Verb + mitai = It seems that [Verb]',
      'Based on visual observation or comparison',
      'Common in casual spoken Japanese',
      'Does NOT require particle "no" before mitai'
    ],
  },
  {
    id: 'sou-appearance',
    pattern: '~ SOU (Appearance)',
    meaning: 'Looks like, seems, or appears about to happen.',
    whenToUse: 'When you look at something right now and make an immediate visual guess about its state or an imminent action.',
    category: 'Appearance & Hearsay',
    structure: {
      noun: 'Not used directly with Nouns (use mitai or rashii instead).',
      iAdjective: 'Drop final ~i + sou (e.g., oishi-sou, abuna-sou)',
      naAdjective: 'Stem + sou (e.g., genki-sou, fukuzatsu-sou)',
      verb: 'Masu-stem + sou (e.g., ochi-sou, furi-sou)',
    },
    lectureExamples: [
      { sentenceRomaji: 'Ureshi-sou desu.', englishMeaning: 'They look happy.' },
      { sentenceRomaji: 'Happa ga ki kara ochi-sou desu.', englishMeaning: 'The leaf looks like it is going to fall from the tree.' },
    ],
    newVocabulary: [
      { wordRomaji: 'Ureshashii', meaning: 'Happy', usage: 'Ureshi-sou (Looks happy)' },
      { wordRomaji: 'Ochiru', meaning: 'To fall', usage: 'Ochi-sou (Looks like it will fall)' },
    ],
    commonMistakes: 'Do NOT use ~sou for obvious objective facts (e.g., "Kono ringo wa akai-sou" is wrong; say "Akai ringo desu"). Special exception: "Ii" becomes "Yosa-sou" and "Nai" becomes "Nasa-sou".',
    teacherNotes: [
      'Exception: Ii (good) -> Yosa-sou desu.',
      'Exception: Nai (not exist) -> Nasa-sou desu.',
      'Verb Masu-stem + sou means "looks like it is about to [verb]".'
    ],
    additionalTechnicalExamples: [
      { category: 'Noun', sentenceRomaji: 'FPGA no shukuryoku wa yosa-sou desu.', englishMeaning: 'The output of the FPGA looks good.' },
      { category: 'I-adjective', sentenceRomaji: 'Kono kairo wa abuna-sou desu.', englishMeaning: 'This circuit looks dangerous.' },
      { category: 'Na-adjective', sentenceRomaji: 'Kono arugorizumu wa benri-sou desu.', englishMeaning: 'This algorithm looks convenient.' },
      { category: 'Verb', sentenceRomaji: 'Saba- ga tomari-sou desu.', englishMeaning: 'The server looks like it is going to stop.' },
    ],
    quickRevision: [
      'I-adj drop ~i + sou = Looks [adj]',
      'Na-adj stem + sou = Looks [adj]',
      'Verb Masu-stem + sou = Looks about to [verb]',
      'Exception: Ii -> Yosa-sou',
      'Immediate visual guess'
    ],
  },
  {
    id: 'da-sou-hearsay',
    pattern: '~ DA SOU / ~ SOU (Hearsay)',
    meaning: 'I heard that..., apparently...',
    whenToUse: 'To report information you received from another source, such as news, reports, or a teacher.',
    category: 'Appearance & Hearsay',
    structure: {
      noun: 'Noun + da sou (e.g. gakusei da sou)',
      iAdjective: 'Dictionary form + sou (e.g. takai sou)',
      naAdjective: 'Stem + da sou (e.g. benri da sou)',
      verb: 'Plain form (Dictionary / Nai / Ta / Past) + sou (e.g. iku sou, yameru sou)',
    },
    lectureExamples: [
      { sentenceRomaji: 'Takeshi-san wa ashita yasumu tsumori da sou desu.', englishMeaning: 'Apparently, Takeshi plans to take tomorrow off.' },
      { sentenceRomaji: 'Tanaka-san wa shigoto o yameru sou desu.', englishMeaning: 'I heard Mr. Tanaka is quitting his job.' },
    ],
    newVocabulary: [
      { wordRomaji: 'Yameru', meaning: 'To quit / stop', usage: 'Shigoto o yameru (Quit work)' },
      { wordRomaji: 'Yasumu', meaning: 'To rest / take leave', usage: 'Ashita yasumu (Rest tomorrow)' },
    ],
    commonMistakes: 'Confusing hearsay ~sou with appearance ~sou. Hearsay attaches to FULL plain forms (takai sou, iku sou, da sou), whereas appearance attaches to stems (taka-sou, ochi-sou).',
    teacherNotes: [
      'Often preceded by "Nihon no keizai ni yoru to..." (According to...)',
      'Maintains plain form before "sou desu".'
    ],
    additionalTechnicalExamples: [
      { category: 'Noun', sentenceRomaji: 'Shinsai wa IoT no purojekuto da sou desu.', englishMeaning: 'I heard the core topic is an IoT project.' },
      { category: 'I-adjective', sentenceRomaji: 'Kono maikon wa fukuzatsu da sou desu.', englishMeaning: 'I heard this microcontroller is complicated.' },
      { category: 'Na-adjective', sentenceRomaji: 'Kono shisutemu wa anzen da sou desu.', englishMeaning: 'I heard this system is secure.' },
      { category: 'Verb', sentenceRomaji: 'Atarashii AI moderu ga happyou sareru sou desu.', englishMeaning: 'I heard a new AI model will be announced.' },
    ],
    quickRevision: [
      'Plain Form + sou = I heard that...',
      'Noun + da sou = I heard it is a [Noun]',
      'Preserves the full dictionary form',
      'Used for reporting news or second-hand facts'
    ],
  },
  {
    id: 'te-ageru',
    pattern: '~ TE AGERU',
    meaning: 'To do a favor for someone.',
    whenToUse: 'When the speaker (or someone close) performs an action as a helpful favor for someone else.',
    category: 'Favors & Giving',
    structure: {
      noun: 'N/A (applies to verbs)',
      iAdjective: 'N/A',
      naAdjective: 'N/A',
      verb: 'Te-form + ageru (e.g. kaku -> kaite ageru)',
    },
    lectureExamples: [
      { sentenceRomaji: 'Tsuma ni ryouri shite ageru.', englishMeaning: 'I will cook for my wife.' },
      { sentenceRomaji: 'Tomodachi ni hon o kasite agemashita.', englishMeaning: 'I lent a book to my friend.' },
    ],
    newVocabulary: [
      { wordRomaji: 'Kasu', meaning: 'To lend', usage: 'Kasite ageru (Lend for someone)' },
      { wordRomaji: 'Ryouri suru', meaning: 'To cook', usage: 'Ryouri shite ageru (Cook a favor)' },
    ],
    commonMistakes: 'Avoid using ~te ageru directly to superiors or teachers because it can sound patronizing ("I am doing you a favor"). Use humble forms (~o shite sashiageru) instead.',
    teacherNotes: [
      'Giver is Subject (wa/ga), Receiver is marked with particle "ni".',
      'Shows kindness or helpful intent.'
    ],
    additionalTechnicalExamples: [
      { category: 'Noun', sentenceRomaji: 'Purojekuto de sensaa no shiyou o setsumei shite ageru.', englishMeaning: 'I will explain the sensor specification for the project.' },
      { category: 'I-adjective', sentenceRomaji: 'Kairo o purasuchikku de karui joutai ni shite ageru.', englishMeaning: 'I will make the circuit casing lightweight for them.' },
      { category: 'Na-adjective', sentenceRomaji: 'Kodo o kirei na joutai ni shite ageru.', englishMeaning: 'I will make the code clean for my teammate.' },
      { category: 'Verb', sentenceRomaji: 'Kouhai ni kodo o naoshite ageta.', englishMeaning: 'I fixed the code for my junior.' },
    ],
    quickRevision: [
      'Te-form + ageru = Do something for someone',
      'Receiver marked by "ni"',
      'Do not use casually to elders or bosses'
    ],
  },
  {
    id: 'te-morau',
    pattern: '~ TE MORAU',
    meaning: 'To receive the favor of someone doing something for you (or get someone to do something).',
    whenToUse: 'When you ask or arrange for someone else to perform an action for your benefit.',
    category: 'Favors & Giving',
    structure: {
      noun: 'N/A',
      iAdjective: 'N/A',
      naAdjective: 'N/A',
      verb: 'Te-form + morau (e.g. naosuto -> naoshite morau)',
    },
    lectureExamples: [
      { sentenceRomaji: 'Sensei ni kodo o chekku shite moratta.', englishMeaning: 'I had my teacher check my code.' },
      { sentenceRomaji: 'Tanaka-san ni shashin o torotte moraimashita.', englishMeaning: 'I got Mr. Tanaka to take a photo for me.' },
    ],
    newVocabulary: [
      { wordRomaji: 'Morau', meaning: 'To receive', usage: 'Shite morau (Receive favor of action)' },
      { wordRomaji: 'Chekku suru', meaning: 'To check', usage: 'Chekku shite morau (Get checked)' },
    ],
    commonMistakes: 'Confusing particle "ni" (the doer of the action) with subject. In ~te morau, the speaker is the subject (wa) and the helper is marked with "ni".',
    teacherNotes: [
      'Very humble and polite way to express gratitude for help.',
      'Watashi wa [Person] ni [Verb-te] moraimashita.'
    ],
    additionalTechnicalExamples: [
      { category: 'Noun', sentenceRomaji: 'Shinjin ni supekkuhyou no sakusei o shite moraimashita.', englishMeaning: 'I had the newcomer draft the spec sheet.' },
      { category: 'I-adjective', sentenceRomaji: 'Senta- de shutsuryoku o chiisaku shite moratta.', englishMeaning: 'I had them reduce the sensor output sensitivity.' },
      { category: 'Na-adjective', sentenceRomaji: 'Settei o kanta-n ni shite moraimashita.', englishMeaning: 'I had them simplify the configuration.' },
      { category: 'Verb', sentenceRomaji: 'Senpai ni FPGA no de-ta o kenshou shite moratta.', englishMeaning: 'I had my senior verify the FPGA data.' },
    ],
    quickRevision: [
      'Speaker wa + Helper ni + Verb-te + morau',
      'Expresses receiving a favor',
      'Polite way to say "got someone to do X"'
    ],
  },
  {
    id: 'te-kureru',
    pattern: '~ TE KURERU',
    meaning: 'Someone does a favor for me (or my close group).',
    whenToUse: 'When someone voluntarily does something helpful for you without you having to ask explicitly.',
    category: 'Favors & Giving',
    structure: {
      noun: 'N/A',
      iAdjective: 'N/A',
      naAdjective: 'N/A',
      verb: 'Te-form + kureru (e.g. tekitou -> tekitou shite kureru)',
    },
    lectureExamples: [
      { sentenceRomaji: 'Tomodachi ga shukudai o手伝って (tetsudatte) kureta.', englishMeaning: 'My friend helped me with my homework.' },
      { sentenceRomaji: 'Haha ga bentou o tsukutte kureta.', englishMeaning: 'My mother made me a lunch box.' },
    ],
    newVocabulary: [
      { wordRomaji: 'Tetsudau', meaning: 'To help', usage: 'Tetsudatte kureru (Help me out)' },
      { wordRomaji: 'Bentou', meaning: 'Box lunch', usage: 'Bentou o tsukuru (Make lunch)' },
    ],
    commonMistakes: 'Do not put "watashi" as the subject. The helper is the subject (marked with ga or wa).',
    teacherNotes: [
      '[Helper] ga watashi ni [Verb-te] kureta.',
      'Shows warmth and gratitude.'
    ],
    additionalTechnicalExamples: [
      { category: 'Noun', sentenceRomaji: 'Shoumei de kairo zumen o misete kureta.', englishMeaning: 'They kindly showed me the circuit schematic.' },
      { category: 'I-adjective', sentenceRomaji: 'Kodo o hayaku shite kureta.', englishMeaning: 'They kindly optimized the code to run faster for me.' },
      { category: 'Na-adjective', sentenceRomaji: 'Settei o shinsetsu ni shite kureta.', englishMeaning: 'They kindly made the configuration user-friendly for me.' },
      { category: 'Verb', sentenceRomaji: 'Enjiniah ga bugu o shuu-sei shite kureta.', englishMeaning: 'The engineer kindly fixed the bug for me.' },
    ],
    quickRevision: [
      'Helper ga + Receiver ni + Verb-te + kureru',
      'Subject is ALWAYS the person giving help',
      "Action is performed for the speaker's benefit"
    ],
  },
  {
    id: 'te-oku',
    pattern: '~ TE OKU',
    meaning: 'To do something in advance, or to leave something as it is for future preparation.',
    whenToUse: 'Preparing for a future event or maintaining a specific state for a clear purpose.',
    category: 'Preparation & State',
    structure: {
      noun: 'N/A',
      iAdjective: 'N/A',
      naAdjective: 'N/A',
      verb: 'Te-form + oku (e.g., tsukeru -> tsukete oku)',
    },
    lectureExamples: [
      { sentenceRomaji: 'Kukkii o tsukuru kara, o-bun o tsukete oku.', englishMeaning: 'Since I will make cookies, I will turn on the oven in advance.' },
      { sentenceRomaji: 'Ashita no kaigi no tame ni shiryou o kaite oku.', englishMeaning: 'I will write the documents in advance for tomorrow meeting.' },
    ],
    newVocabulary: [
      { wordRomaji: 'O-bun', meaning: 'Oven', usage: 'O-bun o tsukeru (Turn oven on)' },
      { wordRomaji: 'Shiryou', meaning: 'Documents / Materials', usage: 'Shiryou o junbi suru (Prepare documents)' },
    ],
    commonMistakes: 'In casual spoken Japanese, ~te oku contracts to ~toku (e.g., kaite oku -> kaitoku, shite oku -> shitoku). Do not be confused by this speech contraction.',
    teacherNotes: [
      'Spoken contraction: Te + oku = ~toku (e.g., shite oku -> shitoku).',
      'De + oku = ~doku (e.g., monde oku -> mondoku).'
    ],
    additionalTechnicalExamples: [
      { category: 'Noun', sentenceRomaji: 'Purezentonomae ni supekkuhyou o junbi shite oku.', englishMeaning: 'I will prepare the specification sheet in advance before the presentation.' },
      { category: 'I-adjective', sentenceRomaji: 'Senta- no do o takaku shite oku.', englishMeaning: 'I will keep the sensor sensitivity high in advance.' },
      { category: 'Na-adjective', sentenceRomaji: 'Saba- no kankyou o anzen na state ni shite oku.', englishMeaning: 'I will keep the server environment in a secure state in advance.' },
      { category: 'Verb', sentenceRomaji: 'Purezentonomae ni, shisutemu o chekku shite oku.', englishMeaning: 'Before the presentation, I will check the system in advance.' },
    ],
    quickRevision: [
      'Te-form + oku = Do in advance',
      'Casual contraction: ~toku',
      'Ensures readiness for upcoming tasks'
    ],
  },
  {
    id: 'te-aru',
    pattern: '~ TE ARU',
    meaning: 'Something has been done and remains in that state.',
    whenToUse: 'To describe a state that resulted from someone\'s intentional prior action.',
    category: 'Preparation & State',
    structure: {
      noun: 'N/A',
      iAdjective: 'N/A',
      naAdjective: 'N/A',
      verb: 'Transitive Verb (Te-form) + aru (e.g., oku -> oite aru, kaku -> kaite aru)',
    },
    lectureExamples: [
      { sentenceRomaji: 'Tsukue no ue ni hon ga oite arimasu.', englishMeaning: 'A book has been placed on the desk (and remains there).' },
      { sentenceRomaji: 'Kabu ni namae ga kaite aru.', englishMeaning: 'The name is written on the wall.' },
    ],
    newVocabulary: [
      { wordRomaji: 'Tsukue', meaning: 'Desk', usage: 'Tsukue no ue (On top of the desk)' },
      { wordRomaji: 'Oku', meaning: 'To put / place', usage: 'Oite aru (Has been placed)' },
    ],
    commonMistakes: 'Confusing ~te iru with ~te aru. ~Te iru describes a natural resulting state (Intransitive), whereas ~te aru emphasizes that a human intentionally performed the action for a purpose.',
    teacherNotes: [
      'MUST use Transitive verbs with ~te aru.',
      'Particle changing: Object (o) becomes Subject (ga) in "Ga + Transitive-te + aru".'
    ],
    additionalTechnicalExamples: [
      { category: 'Noun', sentenceRomaji: 'Sentei ni AI de-ta ga hozon shite aru.', englishMeaning: 'The AI dataset has been saved in the directory.' },
      { category: 'I-adjective', sentenceRomaji: 'Kodo no soshiki ga kirei ni shite aru.', englishMeaning: 'The code structure has been made clean.' },
      { category: 'Na-adjective', sentenceRomaji: 'Settei ga kanta-n ni shite aru.', englishMeaning: 'The configuration has been intentionally kept simple.' },
      { category: 'Verb', sentenceRomaji: 'FPGA ni puroguramu ga kaki-konde aru.', englishMeaning: 'The program has been written into the FPGA.' },
    ],
    quickRevision: [
      'Transitive Verb-te + aru = Intentionally done and remaining state',
      'Noun ga + Transitive Verb-te + aru',
      'Emphasizes human intentionality'
    ],
  },
  {
    id: 'sugiru',
    pattern: '~ SUGIRU',
    meaning: 'Too much, excessively.',
    whenToUse: 'When an action or state goes beyond acceptable limits, usually resulting in a negative outcome.',
    category: 'Limits & Degree',
    structure: {
      noun: 'Noun + sugiru (rare, usually Noun + ga sugiru)',
      iAdjective: 'Drop ~i + sugiru (e.g., takai -> taka-sugiru)',
      naAdjective: 'Stem + sugiru (e.g., fukuzatsu -> fukuzatsu-sugiru)',
      verb: 'Masu-stem + sugiru (e.g., taberu -> tabe-sugiru)',
    },
    lectureExamples: [
      { sentenceRomaji: 'Kono wanpi-su wa taka-sugiru.', englishMeaning: 'This dress is too expensive.' },
      { sentenceRomaji: 'Tabe-sugimashita.', englishMeaning: 'I ate too much.' },
    ],
    newVocabulary: [
      { wordRomaji: 'Wanpi-su', meaning: 'Dress / One-piece', usage: 'Taka-sugiru wanpi-su (Too expensive dress)' },
      { wordRomaji: 'Taberu', meaning: 'To eat', usage: 'Tabe-sugiru (Eat excessively)' },
    ],
    commonMistakes: 'For I-adjectives, do NOT keep the ~i! "Takai-sugiru" is WRONG; "taka-sugiru" is CORRECT.',
    teacherNotes: [
      'Sugiru conjugates as a Group 2 (Ichidan) verb: sugiru, sugimasu, sugita, suginai.',
      'Usually carries a nuance of regret or excess.'
    ],
    additionalTechnicalExamples: [
      { category: 'Noun', sentenceRomaji: 'Sentei no shori de shuuzou ga sugiru.', englishMeaning: 'The process has excessive noise.' },
      { category: 'I-adjective', sentenceRomaji: 'Kono kairo no teikou wa takai-sugiru.', englishMeaning: 'The resistance of this circuit is too high.' },
      { category: 'Na-adjective', sentenceRomaji: 'Kono arugorizumu wa fukuzatsu-sugiru.', englishMeaning: 'This algorithm is too complex.' },
      { category: 'Verb', sentenceRomaji: 'Senta- no sanchutsu ga oso-sugiru.', englishMeaning: 'The sensor data output is excessively slow.' },
    ],
    quickRevision: [
      'Drop ~i / Stem / Masu-stem + sugiru',
      'Conjugates as Group 2 verb (sugimasu)',
      'Indicates negative excess'
    ],
  },
  {
    id: 'koto-ni-naru',
    pattern: '~ KOTO NI NARU',
    meaning: 'It has been decided that... / It turns out that...',
    whenToUse: 'When a decision is made by an external authority, group, company, or circumstances, rather than purely individual will.',
    category: 'Decisions & Passives',
    structure: {
      noun: 'Noun + ni naru koto ni naru (or Noun + ni naru)',
      iAdjective: 'Dictionary form + koto ni naru',
      naAdjective: 'Na-stem + da koto ni naru',
      verb: 'Plain form (Dictionary / Nai) + koto ni naru (e.g. iku koto ni natta)',
    },
    lectureExamples: [
      { sentenceRomaji: 'Raishuu shucchou suru koto ni natta.', englishMeaning: 'It was decided that I will go on a business trip next week.' },
      { sentenceRomaji: 'Atarashii bu de hataraku koto ni narimashita.', englishMeaning: 'It has been decided that I will work in a new department.' },
    ],
    newVocabulary: [
      { wordRomaji: 'Shucchou', meaning: 'Business trip', usage: 'Shucchou suru (Go on business trip)' },
      { wordRomaji: 'Bu', meaning: 'Department', usage: 'Atarashii bu (New department)' },
    ],
    commonMistakes: 'Confusing "koto ni naru" (external decision) with "koto ni suru" (my personal decision).',
    teacherNotes: [
      'Koto ni natta = It was decided.',
      'Koto ni natte iru = It is a rule / established custom.'
    ],
    additionalTechnicalExamples: [
      { category: 'Noun', sentenceRomaji: 'Atarashii shinjin ga maikon hantou ni naru koto ni natta.', englishMeaning: 'It turned out the newcomer was assigned as microcontroller lead.' },
      { category: 'I-adjective', sentenceRomaji: 'Senta- no chi ga choushiii koto ni naru.', englishMeaning: 'It was arranged that sensor sensitivity would be kept optimum.' },
      { category: 'Na-adjective', sentenceRomaji: 'Kankyou ga anzen da koto ni natta.', englishMeaning: 'The environment was confirmed to be secure.' },
      { category: 'Verb', sentenceRomaji: 'Atarashii purojekuto o hantousuru koto ni narimashita.', englishMeaning: 'It has been decided that I will be in charge of the new project.' },
    ],
    quickRevision: [
      'Plain Verb + koto ni naru = It has been decided that...',
      'Expresses decisions made by organization or rules',
      'Contrast with ~koto ni suru (personal decision)'
    ],
  },
  {
    id: 'passive-form',
    pattern: 'PASSIVE FORM (~ RERU / ~ RARERU)',
    meaning: 'Was done by... / Suffering passive.',
    whenToUse: 'When the subject receives an action from another agent, or in suffering passives when affected by someone\'s action.',
    category: 'Decisions & Passives',
    structure: {
      noun: 'N/A',
      iAdjective: 'N/A',
      naAdjective: 'N/A',
      verb: 'Group 1: ~u stem -> ~a + reru (e.g., kaku -> kakareru)\nGroup 2: Drop ~ru + rareru (e.g., taberu -> taberareru)\nGroup 3: suru -> sareru, kuru -> korareru',
    },
    lectureExamples: [
      { sentenceRomaji: 'Sensei ni homerareta.', englishMeaning: 'I was praised by my teacher.' },
      { sentenceRomaji: 'Kabe ni moji ga kakareta.', englishMeaning: 'Letters were written on the wall.' },
    ],
    newVocabulary: [
      { wordRomaji: 'Homeru', meaning: 'To praise', usage: 'Sensei ni homerareru (Be praised by teacher)' },
      { wordRomaji: 'Moji', meaning: 'Characters / Letters', usage: 'Moji o kaku (Write characters)' },
    ],
    commonMistakes: 'Agent performing the action is marked with particle "ni". Example: "Watashi wa boss NI shikararemashita" (I was sculted by my boss).',
    teacherNotes: [
      'Group 1: Kak-u -> Kak-a-reru.',
      'Group 2: Tabe-ru -> Tabe-rareru.',
      'Group 3: Suru -> Sareru, Kuru -> Korareru.'
    ],
    additionalTechnicalExamples: [
      { category: 'Noun', sentenceRomaji: 'Maikon wa enjiniah ni yotte sekkei sareru.', englishMeaning: 'The microcontroller is designed by engineers.' },
      { category: 'I-adjective', sentenceRomaji: 'Kodo ga omoshiroi to hyouka sareru.', englishMeaning: 'The code is evaluated as interesting.' },
      { category: 'Na-adjective', sentenceRomaji: 'Shisutemu ga anzen da to nintei sareru.', englishMeaning: 'The system is certified as secure.' },
      { category: 'Verb', sentenceRomaji: 'Kono raimurari wa sekaijuu de tsukawarete iru.', englishMeaning: 'This library is being used all over the world.' },
    ],
    quickRevision: [
      'Group 1: ~a + reru',
      'Group 2: + rareru',
      'Group 3: suru -> sareru',
      'Agent marked by "ni"'
    ],
  },
  {
    id: 'causative-form',
    pattern: 'CAUSATIVE FORM (~ SASERU)',
    meaning: 'To make / let someone do something.',
    whenToUse: 'When causing someone to do an action, either by ordering (making) or permitting (letting).',
    category: 'Decisions & Passives',
    structure: {
      noun: 'N/A',
      iAdjective: 'N/A',
      naAdjective: 'N/A',
      verb: 'Group 1: ~u stem -> ~a + seru (e.g. iku -> ikaseru)\nGroup 2: Drop ~ru + saseru (e.g. taberu -> tabesaseru)\nGroup 3: suru -> saseru, kuru -> kosaseru',
    },
    lectureExamples: [
      { sentenceRomaji: 'Sensei wa gakusei ni shukudai o saseta.', englishMeaning: 'The teacher made the students do homework.' },
      { sentenceRomaji: 'Kodomo ni aisukuri-mu o tabesaseta.', englishMeaning: 'I let my child eat ice cream.' },
    ],
    newVocabulary: [
      { wordRomaji: 'Gakusei', meaning: 'Student', usage: 'Gakusei ni saseru (Make students do)' },
      { wordRomaji: 'Kodomo', meaning: 'Child', usage: 'Kodomo ni tabesaseru (Let child eat)' },
    ],
    commonMistakes: 'Combined Causative-Passive (~saserareru / ~sare-ru) means "being forced to do something against one\'s will" (e.g., benkyou saserareta = was forced to study).',
    teacherNotes: [
      'Person made/let to do the action is marked with "ni".',
      'Te-form + kudasai (~saseteko-kudasai) = Please let me do...'
    ],
    additionalTechnicalExamples: [
      { category: 'Noun', sentenceRomaji: 'Purogramaa ni kodo review o saseru.', englishMeaning: 'I make the programmer do a code review.' },
      { category: 'I-adjective', sentenceRomaji: 'Shisutemu o chiisaku saseru.', englishMeaning: 'We make the system size smaller.' },
      { category: 'Na-adjective', sentenceRomaji: 'Kankyou o anzen ni saseru.', englishMeaning: 'We make the environment secure.' },
      { category: 'Verb', sentenceRomaji: 'Maikon de LED o点滅 (tenmetsu) saseru.', englishMeaning: 'I make the LED blink using the microcontroller.' },
    ],
    quickRevision: [
      'Group 1: ~a + seru',
      'Group 2: + saseru',
      'Group 3: suru -> saseru',
      'Means "make someone do" or "let someone do"'
    ],
  },
  {
    id: 'tara-condition',
    pattern: '~ TARA',
    meaning: 'If / When...',
    whenToUse: 'General conditional meaning "if" or temporal meaning "when" after an action completes.',
    category: 'Conditions & Reasons',
    structure: {
      noun: 'Noun + datta ra',
      iAdjective: 'Drop ~i + katte ra (e.g., takakatta ra)',
      naAdjective: 'Na-stem + datta ra',
      verb: 'Ta-form + ra (e.g., itta ra, shita ra)',
    },
    lectureExamples: [
      { sentenceRomaji: 'Ashita ame ga futta ra, ie ni imasu.', englishMeaning: 'If it rains tomorrow, I will stay home.' },
      { sentenceRomaji: 'Uchi ni kaetta ra, denwa shimasu.', englishMeaning: 'When I return home, I will call you.' },
    ],
    newVocabulary: [
      { wordRomaji: 'Kaeru', meaning: 'To return home', usage: 'Kaetta ra (When I return home)' },
      { wordRomaji: 'Denwa', meaning: 'Telephone call', usage: 'Denwa suru (To call)' },
    ],
    commonMistakes: 'Do not forget the "ra"! Ta-form alone is past tense; adding "ra" makes it conditional.',
    teacherNotes: [
      'Universal conditional for JLPT N4.',
      'Sequence: Event A happens first, then Event B follows.'
    ],
    additionalTechnicalExamples: [
      { category: 'Noun', sentenceRomaji: 'Shoutai ga e-ji-ent-o datta ra, AI o tsukau.', englishMeaning: 'If the entity is an AI agent, we use automation.' },
      { category: 'I-adjective', sentenceRomaji: 'Netsu ga takakatta ra, fanning o tsukeru.', englishMeaning: 'If the temperature is high, turn on cooling fans.' },
      { category: 'Na-adjective', sentenceRomaji: 'Settei ga kanta-n datta ra, sugu ni dekiru.', englishMeaning: 'If the settings are simple, we can finish immediately.' },
      { category: 'Verb', sentenceRomaji: 'Bugu o mitsuketa ra, sugu ni naoshimasu.', englishMeaning: 'If I find a bug, I will fix it immediately.' },
    ],
    quickRevision: [
      'Ta-form + ra = If / When',
      'Most flexible conditional pattern in Japanese',
      'Action 1 must complete before Action 2'
    ],
  },
  {
    id: 'hazu',
    pattern: '~ HAZU',
    meaning: 'Should be, expected to be, ought to.',
    whenToUse: 'Expressing a strong expectation based on objective reasons or evidence.',
    category: 'Appearance & Hearsay',
    structure: {
      noun: 'Noun + no + hazu',
      iAdjective: 'Dictionary form + hazu',
      naAdjective: 'Na-stem + na + hazu',
      verb: 'Plain form + hazu (e.g., kuru hazu)',
    },
    lectureExamples: [
      { sentenceRomaji: 'Kare wa kyou kuru hazu desu.', englishMeaning: 'He should be coming today.' },
      { sentenceRomaji: 'Kono hon wa omoshiroi hazu desu.', englishMeaning: 'This book ought to be interesting.' },
    ],
    newVocabulary: [
      { wordRomaji: 'Kuru', meaning: 'To come', usage: 'Kuru hazu (Should come)' },
      { wordRomaji: 'Omoshiroi', meaning: 'Interesting', usage: 'Omoshiroi hazu (Should be interesting)' },
    ],
    commonMistakes: 'Noun requires "no hazu" and Na-adjective requires "na hazu". Do not forget "no" or "na".',
    teacherNotes: [
      'Hazu wa nai = It is impossible that...',
      'Based on logical reasoning, schedule, or fact.'
    ],
    additionalTechnicalExamples: [
      { category: 'Noun', sentenceRomaji: 'Kono keisan no kekka wa seikaku no hazu desu.', englishMeaning: 'The result of this calculation should be accurate.' },
      { category: 'I-adjective', sentenceRomaji: 'Atarashii chipu wa hayai hazu desu.', englishMeaning: 'The new chip should be fast.' },
      { category: 'Na-adjective', sentenceRomaji: 'Shisutemu no dousei wa anzen na hazu desu.', englishMeaning: 'The system operation ought to be secure.' },
      { category: 'Verb', sentenceRomaji: 'Puroguramu wa seijou ni ugoku hazu desu.', englishMeaning: 'The program should execute normally.' },
    ],
    quickRevision: [
      'Plain Form + hazu = Expectation / Should',
      'Noun + no + hazu',
      'Na-adj + na + hazu',
      'Based on logical deduction'
    ],
  },
  {
    id: 'kamo-shirenai',
    pattern: '~ KAMO SHIRENAI',
    meaning: 'Might, may, perhaps.',
    whenToUse: 'Expressing a possibility (around 50% or less probability).',
    category: 'Appearance & Hearsay',
    structure: {
      noun: 'Noun + kamo shirenai (no da/desu needed)',
      iAdjective: 'Dictionary form + kamo shirenai',
      naAdjective: 'Na-stem + kamo shirenai (no na/da needed)',
      verb: 'Plain form + kamo shirenai',
    },
    lectureExamples: [
      { sentenceRomaji: 'Ashita wa ame kamo shirenai.', englishMeaning: 'It might rain tomorrow.' },
      { sentenceRomaji: 'Kare wa isogashii kamo shirenai.', englishMeaning: 'He might be busy.' },
    ],
    newVocabulary: [
      { wordRomaji: 'Ame', meaning: 'Rain', usage: 'Ame kamo shirenai (Might rain)' },
      { wordRomaji: 'Isogashii', meaning: 'Busy', usage: 'Isogashii kamo shirenai (Might be busy)' },
    ],
    commonMistakes: 'In casual speech, shortened to "kamo" (e.g. Ashita kuru kamo). Polite form is "kamo shiremasen".',
    teacherNotes: [
      'Do NOT add "da" or "na" after Nouns/Na-adjectives before kamo shirenai.',
      'Polite form: ~ kamo shiremasen.'
    ],
    additionalTechnicalExamples: [
      { category: 'Noun', sentenceRomaji: "Genshou no gen'in wa den'atsu drop kamo shirenai.", englishMeaning: 'The cause of the issue might be voltage drop.' },
      { category: 'I-adjective', sentenceRomaji: 'Senta- no do ga chiisai kamo shirenai.', englishMeaning: 'The sensor sensitivity might be low.' },
      { category: 'Na-adjective', sentenceRomaji: 'Settei ga fukuzatsu kamo shirenai.', englishMeaning: 'The setting might be complex.' },
      { category: 'Verb', sentenceRomaji: 'Saba- ga koushin sareru kamo shirenai.', englishMeaning: 'The server might be updated.' },
    ],
    quickRevision: [
      'Plain form + kamo shirenai = Might / May',
      'No "da" or "na" before kamo shirenai',
      'Polite: kamo shiremasen',
      'Casual abbreviation: ~kamo'
    ],
  },
  {
    id: 'yasui-nikui',
    pattern: '~ YASUI / ~ NIKUI',
    meaning: 'Easy to do / Difficult to do.',
    whenToUse: 'Attaching to a verb stem to indicate physical or psychological ease or difficulty in performing an action.',
    category: 'Limits & Degree',
    structure: {
      noun: 'N/A',
      iAdjective: 'N/A',
      naAdjective: 'N/A',
      verb: 'Masu-stem + yasui / nikui (e.g. tsukai-yasui, yomi-nikui)',
    },
    lectureExamples: [
      { sentenceRomaji: 'Kono pen wa kaki-yasui desu.', englishMeaning: 'This pen is easy to write with.' },
      { sentenceRomaji: 'Kono kanji wa oboe-nikui desu.', englishMeaning: 'This kanji is hard to remember.' },
    ],
    newVocabulary: [
      { wordRomaji: 'Kaku', meaning: 'To write', usage: 'Kaki-yasui (Easy to write)' },
      { wordRomaji: 'Oboeru', meaning: 'To remember', usage: 'Oboe-nikui (Hard to remember)' },
    ],
    commonMistakes: 'After attaching ~yasui or ~nikui, the compound word behaves exactly like an I-adjective (e.g. tsukai-yasukatta, tsukai-yasukunai).',
    teacherNotes: [
      'Masu-stem + yasui = Easy to [verb].',
      'Masu-stem + nikui = Hard to [verb].',
      'Conjugate like an I-adjective.'
    ],
    additionalTechnicalExamples: [
      { category: 'Noun', sentenceRomaji: 'Kono GUI wa enjiniah ni tte tsukai-yasui shisutemu desu.', englishMeaning: 'This GUI is an easy-to-use system for engineers.' },
      { category: 'I-adjective', sentenceRomaji: 'Kodo ga kirei de yomi-yasukatta.', englishMeaning: 'The code was clean and easy to read.' },
      { category: 'Na-adjective', sentenceRomaji: 'Settei ga kanta-n de rikai-yasukui.', englishMeaning: 'The setup is simple and easy to understand.' },
      { category: 'Verb', sentenceRomaji: 'Kono API wa riyou-yasui desu.', englishMeaning: 'This API is easy to use.' },
    ],
    quickRevision: [
      'Verb Masu-stem + yasui = Easy to do',
      'Verb Masu-stem + nikui = Hard to do',
      'Functions as an I-adjective'
    ],
  },
  {
    id: 'kata',
    pattern: '~ KATA',
    meaning: 'Way of doing, manner of performing.',
    whenToUse: 'Expressing the method or procedure for doing an action.',
    category: 'Requests & Intentions',
    structure: {
      noun: 'N/A',
      iAdjective: 'N/A',
      naAdjective: 'N/A',
      verb: 'Masu-stem + kata (e.g., tsukai-kata, taby-kata, kaku -> kaki-kata)',
    },
    lectureExamples: [
      { sentenceRomaji: 'Kono kikai no tsukai-kata o oshiete kudasai.', englishMeaning: 'Please teach me how to use this machine.' },
      { sentenceRomaji: 'Kanji no kaki-kata ga wakaranai.', englishMeaning: 'I don\'t know how to write this kanji.' },
    ],
    newVocabulary: [
      { wordRomaji: 'Kikai', meaning: 'Machine', usage: 'Kikai no tsukai-kata (How to use machine)' },
      { wordRomaji: 'Oshieru', meaning: 'To teach / explain', usage: 'Oshiete kudasai (Please teach)' },
    ],
    commonMistakes: 'Compound word becomes a Noun (e.g. tsukai-kata NO setsumei). Particle "o" drops when forming the noun (e.g. pasokon o tsukau -> pasokon NO tsukai-kata).',
    teacherNotes: [
      'Verb Masu-stem + kata = Noun.',
      'Preceded by Noun + NO (e.g. Pasokon no tsukai-kata).'
    ],
    additionalTechnicalExamples: [
      { category: 'Noun', sentenceRomaji: 'FPGA no kaki-komi-kata no gaido.', englishMeaning: 'A guide on how to program the FPGA.' },
      { category: 'I-adjective', sentenceRomaji: 'Hayai tsukai-kata ga aru.', englishMeaning: 'There is a faster way of using it.' },
      { category: 'Na-adjective', sentenceRomaji: 'Kanta-n na tsukai-kata o setsumei suru.', englishMeaning: 'Explain a simple way of usage.' },
      { category: 'Verb', sentenceRomaji: 'Maikon no tsukai-kata o kouhai ni oshietta.', englishMeaning: 'I taught my junior how to use the microcontroller.' },
    ],
    quickRevision: [
      'Masu-stem + kata = How to do',
      'Forms a noun',
      'Takes "no" before it for preceding nouns'
    ],
  },
  {
    id: 'node',
    pattern: '~ NODE',
    meaning: 'Because, since (polite objective cause).',
    whenToUse: 'Giving a polite, objective reason or cause for a situation.',
    category: 'Conditions & Reasons',
    structure: {
      noun: 'Noun + na + node',
      iAdjective: 'Dictionary form + node',
      naAdjective: 'Na-stem + na + node',
      verb: 'Plain form + node (e.g., iku node, isogashii node)',
    },
    lectureExamples: [
      { sentenceRomaji: 'Ame ga furi-sou na node, kasa o motte ikimasu.', englishMeaning: 'Because it looks like rain, I will bring an umbrella.' },
      { sentenceRomaji: 'Isogashii node, shitsurei shimasu.', englishMeaning: 'Since I am busy, please excuse me.' },
    ],
    newVocabulary: [
      { wordRomaji: 'Kasa', meaning: 'Umbrella', usage: 'Kasa o motte iku (Take umbrella)' },
      { wordRomaji: 'Shitsurei suru', meaning: 'To excuse oneself', usage: 'Shitsurei shimasu (Excuse me)' },
    ],
    commonMistakes: 'Do NOT use "da node" for Nouns or Na-adjectives; use "NA node" (e.g. Gakusei na node, Benri na node).',
    teacherNotes: [
      'Node is softer and more polite than kara.',
      'Use node for public announcements, polite requests, and business contexts.'
    ],
    additionalTechnicalExamples: [
      { category: 'Noun', sentenceRomaji: 'Shiken na node, kairo o chekku shimasu.', englishMeaning: 'Because it is a test, I will check the circuit.' },
      { category: 'I-adjective', sentenceRomaji: 'Senta- do ga takai node, seikaku desu.', englishMeaning: 'Because sensor sensitivity is high, it is accurate.' },
      { category: 'Na-adjective', sentenceRomaji: 'Settei ga fukuzatsu na node, kyouku shite kudasai.', englishMeaning: 'Because the setup is complex, please be careful.' },
      { category: 'Verb', sentenceRomaji: 'Bugu ga aru node, puroguramu o koushin shimasu.', englishMeaning: 'Because there is a bug, I will update the program.' },
    ],
    quickRevision: [
      'Plain form + node = Because / Since',
      'Noun + na + node',
      'Na-adj + na + node',
      'Polite objective reasoning'
    ],
  },
  {
    id: 'noni',
    pattern: '~ NONI',
    meaning: 'Even though, despite, although.',
    whenToUse: 'Expressing contrast with an unexpected or disappointing outcome.',
    category: 'Conditions & Reasons',
    structure: {
      noun: 'Noun + na + noni',
      iAdjective: 'Dictionary form + noni',
      naAdjective: 'Na-stem + na + noni',
      verb: 'Plain form + noni (e.g., benkyou shita noni)',
    },
    lectureExamples: [
      { sentenceRomaji: 'Benkyou shita noni, shiken ni ochita.', englishMeaning: 'Even though I studied, I failed the exam.' },
      { sentenceRomaji: 'Yusui noni, kawanai.', englishMeaning: 'Even though it is cheap, I won\'t buy it.' },
    ],
    newVocabulary: [
      { wordRomaji: 'Ochiru', meaning: 'To fail / fall', usage: 'Shiken ni ochiru (Fail exam)' },
      { wordRomaji: 'Benkyou suru', meaning: 'To study', usage: 'Benkyou shita noni (Even though I studied)' },
    ],
    commonMistakes: 'Noun and Na-adjective require "NA noni" (e.g. Suki na noni, Gakusei na noni). Do NOT use "da noni".',
    teacherNotes: [
      'Expresses surprise, regret, dissatisfaction, or disappointment.',
      'Clause 2 happens contrary to expectation based on Clause 1.'
    ],
    additionalTechnicalExamples: [
      { category: 'Noun', sentenceRomaji: 'Pro-shiki no maikon na noni, shutsuryoku ga osoi.', englishMeaning: 'Even though it is a professional microcontroller, output is slow.' },
      { category: 'I-adjective', sentenceRomaji: 'Kodo ga kirei na noni, era- ga deru.', englishMeaning: 'Even though the code is clean, an error occurs.' },
      { category: 'Na-adjective', sentenceRomaji: 'Settei ga kanta-n na noni, ugokanai.', englishMeaning: 'Even though setup is simple, it doesn\'t run.' },
      { category: 'Verb', sentenceRomaji: 'Kodo o naoshita noni, bugu ga nokotte iru.', englishMeaning: 'Even though I fixed the code, the bug remains.' },
    ],
    quickRevision: [
      'Plain form + noni = Even though',
      'Noun + na + noni',
      'Na-adj + na + noni',
      'Conveys disappointment or surprise'
    ],
  },
  {
    id: 'te-shimau',
    pattern: '~ TE SHIMAU',
    meaning: 'To finish completely / To do accidentally with regret.',
    whenToUse: '1) Expressing total completion of an action. 2) Expressing regret over an accidental mistake.',
    category: 'Preparation & State',
    structure: {
      noun: 'N/A',
      iAdjective: 'N/A',
      naAdjective: 'N/A',
      verb: 'Te-form + shimau (e.g., tabete shimau, koshou shite shimau)',
    },
    lectureExamples: [
      { sentenceRomaji: 'Shukudai o sukkari forgot (wasurete) shimatta.', englishMeaning: 'I completely forgot my homework (regret).' },
      { sentenceRomaji: 'Hon o yonde shimaimashita.', englishMeaning: 'I finished reading the book completely.' },
    ],
    newVocabulary: [
      { wordRomaji: 'Wasureru', meaning: 'To forget', usage: 'Wasurete shimau (Completely forget)' },
      { wordRomaji: 'Sukkari', meaning: 'Completely', usage: 'Sukkari wasureta (Forgot completely)' },
    ],
    commonMistakes: 'Casual spoken form: ~chau (from te-shimau) or ~jau (from de-shimau). Example: Tabechau (Eat up), Shinjau (Die).',
    teacherNotes: [
      'Spoken contraction: Te-shimau -> ~chau.',
      'De-shimau -> ~jau.',
      'Two meanings: Completion OR Regret.'
    ],
    additionalTechnicalExamples: [
      { category: 'Noun', sentenceRomaji: 'Mistake de de-ta o sakujo shite shimatta.', englishMeaning: 'I accidentally deleted the dataset by mistake.' },
      { category: 'I-adjective', sentenceRomaji: 'Ondokei ga takaku narite shimau.', englishMeaning: 'The temperature unexpectedly became too high.' },
      { category: 'Na-adjective', sentenceRomaji: 'Settei ga fukuzatsu ni narite shimatta.', englishMeaning: 'The setup unexpectedly became complicated.' },
      { category: 'Verb', sentenceRomaji: 'Jikken de sensaa o koshou shite shimatta.', englishMeaning: 'I accidentally broke the sensor during the experiment.' },
    ],
    quickRevision: [
      'Te-form + shimau = Complete action / Regret',
      'Casual contraction: ~chau / ~jau',
      'Context determines if it means completion or mistake'
    ],
  },
  {
    id: 'n-desu',
    pattern: '~ N DESU / ~ NO DESU',
    meaning: 'The thing is... / Providing explanation or asking for clarification.',
    whenToUse: 'When giving a reason or explanation, asking for background information, or seeking clarification.',
    category: 'Conditions & Reasons',
    structure: {
      noun: 'Noun + na + n desu',
      iAdjective: 'Dictionary form + n desu',
      naAdjective: 'Na-stem + na + n desu',
      verb: 'Plain form + n desu (e.g. iku n desu, itta n desu)',
    },
    lectureExamples: [
      { sentenceRomaji: 'Atama ga itai n desu.', englishMeaning: 'The thing is, I have a headache.' },
      { sentenceRomaji: 'Doushite chikoku shita n desu ka?', englishMeaning: 'Why were you late? (Seeking explanation)' },
    ],
    newVocabulary: [
      { wordRomaji: 'Atama', meaning: 'Head', usage: 'Atama ga itai (Head aches)' },
      { wordRomaji: 'Chikoku', meaning: 'Lateness / Tardy', usage: 'Chikoku suru (Be late)' },
    ],
    commonMistakes: 'Nouns and Na-adjectives require "NA n desu" in present affirmative. "Gakusei n desu" is wrong; say "Gakusei NA n desu".',
    teacherNotes: [
      'In casual speech: ~n da / ~no.',
      'Used extensively when starting an explanation or opening a dialogue.'
    ],
    additionalTechnicalExamples: [
      { category: 'Noun', sentenceRomaji: 'Kono purojekuto wa AI no kenkyuu na n desu.', englishMeaning: 'The thing is, this project is AI research.' },
      { category: 'I-adjective', sentenceRomaji: 'Kono maikon wa shori ga hayai n desu.', englishMeaning: 'The explanation is that this microcontroller processes fast.' },
      { category: 'Na-adjective', sentenceRomaji: 'Settei ga fukuzatsu na n desu.', englishMeaning: 'The thing is, the setup is complicated.' },
      { category: 'Verb', sentenceRomaji: 'Kono kodo ga ugokanai n desu.', englishMeaning: 'The thing is, this code isn\'t running.' },
    ],
    quickRevision: [
      'Plain form + n desu = Providing explanation',
      'Noun + na + n desu',
      'Na-adj + na + n desu',
      'Essential for real Japanese conversation'
    ],
  },
  {
    id: 'tari-tari-suru',
    pattern: '~ TARI, ~ TARI SURU',
    meaning: 'Do things like A and B (and other things).',
    whenToUse: 'Listing non-exhaustive representative actions or states.',
    category: 'Preparation & State',
    structure: {
      noun: 'Noun + datta ri',
      iAdjective: 'Drop ~i + katta ri',
      naAdjective: 'Na-stem + datta ri',
      verb: 'Ta-form + ri (e.g. hon o yondari, terebi o mitari suru)',
    },
    lectureExamples: [
      { sentenceRomaji: 'Shuumatsu wa hon o yondari, eiga o mitari shimasu.', englishMeaning: 'On weekends I do things like read books and watch movies.' },
      { sentenceRomaji: 'Ondokei wa takakattari, hikukattari shimasu.', englishMeaning: 'The temperature fluctuates between high and low.' },
    ],
    newVocabulary: [
      { wordRomaji: 'Eiga', meaning: 'Movie', usage: 'Eiga o miru (Watch movie)' },
      { wordRomaji: 'Shuumatsu', meaning: 'Weekend', usage: 'Shuumatsu ni (On weekend)' },
    ],
    commonMistakes: 'Always finish the list with a form of SURU (suru, shimasu, shita)! Do not end directly on ~tari.',
    teacherNotes: [
      'Conjugate the final "suru" to set the tense of the whole sentence.',
      'Used for non-exhaustive listing.'
    ],
    additionalTechnicalExamples: [
      { category: 'Noun', sentenceRomaji: 'De-ta wa kazu datat ri, moji datat ri shimasu.', englishMeaning: 'The data consists of things like numbers and letters.' },
      { category: 'I-adjective', sentenceRomaji: 'Senta- do ga takakattari, hikukattari shimasu.', englishMeaning: 'Sensor sensitivity is sometimes high and sometimes low.' },
      { category: 'Na-adjective', sentenceRomaji: 'Settei ga kanta-n datta ri, fukuzatsu datta ri shimasu.', englishMeaning: 'Settings are sometimes simple and sometimes complex.' },
      { category: 'Verb', sentenceRomaji: 'Kodo o kaikou shidari, shisutemu o teuto shidari shimasu.', englishMeaning: 'I do things like refactoring code and testing the system.' },
    ],
    quickRevision: [
      'Ta-form + ri + ... + suru',
      'Lists representative actions',
      'MUST end with a form of SURU'
    ],
  },
  {
    id: 'keigo-basics',
    pattern: 'KEIGO (SONKEIGO & KENJOUGO)',
    meaning: 'Honorific (Sonkeigo) & Humble (Kenjougo) polite speech.',
    whenToUse: 'Sonkeigo elevates the listener/superior\'s action. Kenjougo lowers the speaker\'s action to show respect.',
    category: 'Keigo & Expressions',
    structure: {
      noun: 'o + Noun / go + Noun',
      iAdjective: 'N/A',
      naAdjective: 'N/A',
      verb: 'Sonkeigo: o + Masu-stem + ni naru (e.g. o-kaki ni naru)\nKenjougo: o + Masu-stem + suru (e.g. o-machi suru)',
    },
    lectureExamples: [
      { sentenceRomaji: 'Sensei wa mou o-kaeri ni narimashita.', englishMeaning: 'The teacher has already returned home (Sonkeigo).' },
      { sentenceRomaji: 'Ashita, o-machi shimasu.', englishMeaning: 'I will wait for you tomorrow (Kenjougo).' },
    ],
    newVocabulary: [
      { wordRomaji: 'Kaeru', meaning: 'To return', usage: 'O-kaeri ni naru (Honorific return)' },
      { wordRomaji: 'Matsu', meaning: 'To wait', usage: 'O-machi suru (Humble wait)' },
    ],
    commonMistakes: 'Never use Sonkeigo (Honorifics) for your own actions! Use Kenjougo (Humble) for yourself and Sonkeigo for bosses/teachers/customers.',
    teacherNotes: [
      'Special Verbs Sonkeigo: Iku/Kuru -> Irassharu, Taberu -> Meshiagaru, Iuu -> Ossharu.',
      'Special Verbs Kenjougo: Iku/Kuru -> Mairu, Taberu -> Itadaku, Iuu -> Mousu.'
    ],
    additionalTechnicalExamples: [
      { category: 'Noun', sentenceRomaji: 'Shachou to go-kaigi o shimasu.', englishMeaning: 'I have a business meeting with the CEO.' },
      { category: 'I-adjective', sentenceRomaji: 'O-isogashii tokoro, arigatou gozaimasu.', englishMeaning: 'Thank you while you are busy.' },
      { category: 'Na-adjective', sentenceRomaji: 'Go-shinsetsu ni setsumei shite itadakimashita.', englishMeaning: 'I received a kind explanation.' },
      { category: 'Verb', sentenceRomaji: 'Purojekuto no seika o go-soukou shimasu.', englishMeaning: 'I will humbly report the project results.' },
    ],
    quickRevision: [
      'Sonkeigo = Elevate other person\'s action',
      'Kenjougo = Lower own action',
      'Sonkeigo: o + Masu-stem + ni naru',
      'Kenjougo: o + Masu-stem + suru'
    ],
  },
];
