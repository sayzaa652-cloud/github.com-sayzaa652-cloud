export interface SpokenScenario {
  id: string;
  title: string;
  level: 'beginner' | 'intermediate';
  situation: string;
  starterQuestion: string;
  sampleQuestions: string[];
  helpfulPhrases: string[];
  coachingFocus: string;
}

export interface GrammarExamplePair {
  commonMistake: string;
  naturalEnglish: string;
  simpleExplanation: string;
}

export interface GrammarFocusTrack {
  id: 'tenses' | 'sentence_formation' | 'common_mistakes' | 'daily_sentences' | 'practical_conversations';
  title: string;
  badge: string;
  summary: string;
  examples: GrammarExamplePair[];
  dailyPracticePrompt: string;
  conversationStarter: string;
}

export interface DailyVocabQuizItem {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface DailyVocabWord {
  id: string;
  word: string;
  partOfSpeech: string;
  pronunciation: string;
  simpleMeaning: string;
  practicalExample: string;
  synonyms: string[];
  antonyms: string[];
  usagePrompt: string;
  quiz: DailyVocabQuizItem;
}

export interface DailyVocabSet {
  setNumber: number;
  theme: string;
  words: DailyVocabWord[];
}

export const SPOKEN_CONVERSATION_SCENARIOS: SpokenScenario[] = [
  {
    id: 'daily_routine',
    title: 'Daily Routine & Self-Introduction',
    level: 'beginner',
    situation: 'Practise talking smoothly about your day, studies, hobbies, and simple plans in natural spoken English.',
    starterQuestion: 'Good morning! Could you tell me about your usual morning routine and what you enjoy doing in the evening?',
    sampleQuestions: [
      'What time do you usually wake up, and what is the first thing you do?',
      'Which subject or activity do you enjoy most during the day, and why?',
      'What do you like to do to relax after classes or study?',
      'What is one small goal you want to achieve this week?',
    ],
    helpfulPhrases: [
      'I usually wake up at...',
      'After that, I spend some time...',
      'In the evening, I prefer to...',
      'Right now, I am working on...',
    ],
    coachingFocus: 'Present simple tense, smooth connectors (then, after that, usually), and clear complete sentences.',
  },
  {
    id: 'cafe_shopping',
    title: 'Ordering Food, Café & Local Shopping',
    level: 'beginner',
    situation: 'Everyday real-life polite conversation when ordering food, asking prices, or choosing items at a shop.',
    starterQuestion: 'Welcome! What would you like to order today, or are you looking for something specific?',
    sampleQuestions: [
      'Would you like something hot or cold to drink today?',
      'Are you looking for a budget option or something more durable?',
      'Could you tell me which size or flavour you prefer?',
      'Would you like that packed to go, or will you have it here?',
    ],
    helpfulPhrases: [
      'Could I please have...?',
      'How much does this cost?',
      'Do you have a smaller size?',
      'I would prefer the second option, please.',
    ],
    coachingFocus: 'Polite requests (Could I, May I, I would like), countable/uncountable nouns, and confident tone.',
  },
  {
    id: 'campus_friends',
    title: 'Campus, Classmates & Everyday Chat',
    level: 'beginner',
    situation: 'Talk naturally with friends or classmates about assignments, weekend plans, movies, or helping each other.',
    starterQuestion: 'Hey! How did your week go so far? Do you have any plans for this weekend?',
    sampleQuestions: [
      'Did you finish the assignment yet, or are you still working on it?',
      'Would you like to study together in the library tomorrow?',
      'Have you watched any good movie or read anything interesting lately?',
      'What was the best part of your day today?',
    ],
    helpfulPhrases: [
      'It went really well, thanks for asking.',
      'I am still working on part of it.',
      'That sounds like a great idea!',
      'Honestly, the best part was...',
    ],
    coachingFocus: 'Natural conversational flow, past vs present tense accuracy, and friendly follow-up replies.',
  },
  {
    id: 'travel_directions',
    title: 'Travel, Transport & Asking Directions',
    level: 'intermediate',
    situation: 'Practise asking for clear directions, confirming bus/train timings, and explaining landmarks in English.',
    starterQuestion: 'Excuse me, you look like you are heading toward the station. Where are you trying to reach today?',
    sampleQuestions: [
      'How far is the nearest bus stop from your home or college?',
      'Can you explain how someone can reach your favourite place in town?',
      'What would you ask if your train or bus was delayed?',
      'Describe a short trip you took recently and how you travelled.',
    ],
    helpfulPhrases: [
      'Excuse me, could you tell me the way to...?',
      'Go straight and take the second left.',
      'How long does it take to get there?',
      'Could you please confirm which platform it leaves from?',
    ],
    coachingFocus: 'Prepositions of place/movement (at, on, across, next to), clear sequencing, and question formation.',
  },
  {
    id: 'phone_requests',
    title: 'Phone Calls & Polite Everyday Requests',
    level: 'intermediate',
    situation: 'Speak clearly when booking an appointment, calling a teacher or office, or clarifying a mistake politely.',
    starterQuestion: 'Hello, this is the student support desk speaking. How may I assist you today?',
    sampleQuestions: [
      'Could you explain what happened and when you noticed the issue?',
      'What time works best for you to reschedule our meeting?',
      'Could you repeat your request briefly so I can note it down?',
      'Is there anything else you would like me to clarify?',
    ],
    helpfulPhrases: [
      'Hello, I am calling regarding...',
      'Could you please repeat that a bit slower?',
      'Would it be possible to reschedule to...?',
      'Thank you for clarifying that for me.',
    ],
    coachingFocus: 'Clear pronunciation pacing, polite modals (would, could, may), and concise explanations.',
  },
  {
    id: 'expressing_ideas',
    title: 'Explaining Opinions & Everyday Ideas',
    level: 'intermediate',
    situation: 'Build fluency when sharing your views on study habits, technology, teamwork, or life skills with clear reasons.',
    starterQuestion: 'Do you think learning with short daily practice works better than long weekend study sessions? Why?',
    sampleQuestions: [
      'What is one habit that helps students improve their confidence the fastest?',
      'How has technology made studying easier—or more distracting—for you?',
      'Do you prefer working alone or in a small team? Tell me your reasons.',
      'Explain a skill you recently learned in three simple steps.',
    ],
    helpfulPhrases: [
      'In my view, daily practice works better because...',
      'For example, when I tried this...',
      'On the other hand, some people feel...',
      'To sum up, I believe...',
    ],
    coachingFocus: 'Fluency, linking ideas (because, however, for example), and structured 2-4 sentence spoken answers.',
  },
];

export const GRAMMAR_FOCUS_TRACKS: GrammarFocusTrack[] = [
  {
    id: 'tenses',
    title: 'Tenses & Time Words',
    badge: 'Past / Present / Future',
    summary: 'Master everyday Past, Present, and Future sentences without getting confused by "did", "was", or "have".',
    examples: [
      {
        commonMistake: 'Yesterday I go to the market with my friend.',
        naturalEnglish: 'Yesterday I went to the market with my friend.',
        simpleExplanation: 'Use the past form "went" because "yesterday" is already finished.',
      },
      {
        commonMistake: 'I didn’t knew the class timing.',
        naturalEnglish: 'I didn’t know the class timing.',
        simpleExplanation: 'After "did" or "didn’t", always use the base verb ("know", not "knew").',
      },
      {
        commonMistake: 'I am living in Pune since three years.',
        naturalEnglish: 'I have been living in Pune for three years.',
        simpleExplanation: 'Use "for" with a length of time (three years) and "have been + -ing" for something continuing until now.',
      },
    ],
    dailyPracticePrompt: 'Tell me one thing you did yesterday, one thing you do every morning, and one thing you will do tomorrow.',
    conversationStarter: 'Let us practise tenses together! Tell me in 2-3 sentences what you did yesterday evening and what your plan is for tomorrow.',
  },
  {
    id: 'sentence_formation',
    title: 'Sentence Formation & Word Order',
    badge: 'Structure & Questions',
    summary: 'Fix word order in English questions, singular/plural verbs, and articles ("a", "an", "the").',
    examples: [
      {
        commonMistake: 'Where you are going now?',
        naturalEnglish: 'Where are you going now?',
        simpleExplanation: 'In a question, put the helping verb ("are") before the subject ("you").',
      },
      {
        commonMistake: 'She don’t like loud music.',
        naturalEnglish: 'She doesn’t like loud music.',
        simpleExplanation: 'Use "doesn’t" with he, she, it, or one person; use "don’t" with I, you, we, they.',
      },
      {
        commonMistake: 'My cousin gave me good advice yesterday. That advices helped me.',
        naturalEnglish: 'My cousin gave me good advice yesterday. That advice helped me.',
        simpleExplanation: '"Advice" and "information" do not take "-s" at the end.',
      },
    ],
    dailyPracticePrompt: 'Ask me two questions about my day using "Where", "When", or "Why", and I will check your sentence order.',
    conversationStarter: 'Let us practise clean sentence formation! Try asking me two questions about today’s lesson or tell me about a friend’s hobby.',
  },
  {
    id: 'common_mistakes',
    title: 'Common Everyday Mistakes',
    badge: 'High-Impact Fixes',
    summary: 'Spot and replace the most common everyday speaking errors so your English sounds clear and natural.',
    examples: [
      {
        commonMistake: 'Myself Aarav, I am from Jaipur.',
        naturalEnglish: 'I am Aarav, and I am from Jaipur.',
        simpleExplanation: 'Do not start an introduction with "Myself"; simply say "I am..." or "My name is...".',
      },
      {
        commonMistake: 'I am having two notebooks in my bag.',
        naturalEnglish: 'I have two notebooks in my bag.',
        simpleExplanation: 'To show ownership or family, use "have" (not "am having").',
      },
      {
        commonMistake: 'Please revert back on my email and we can discuss about the project.',
        naturalEnglish: 'Please reply to my email so we can discuss the project.',
        simpleExplanation: '"Reply" already means respond, and "discuss" does not need "about" after it.',
      },
    ],
    dailyPracticePrompt: 'Introduce yourself in 2 sentences and tell me two things you own or carry in your study bag.',
    conversationStarter: 'Let us fix common everyday mistakes! Introduce yourself briefly and tell me one thing you discussed with a friend recently.',
  },
  {
    id: 'daily_sentences',
    title: 'Daily-Use English Sentences',
    badge: 'Speak Today',
    summary: 'Ready-to-use natural sentences for classrooms, calls, polite requests, and everyday life.',
    examples: [
      {
        commonMistake: 'Tell me again, I didn’t understand nothing.',
        naturalEnglish: 'Could you please explain that again? I didn’t quite catch it.',
        simpleExplanation: 'Avoid double negatives ("didn’t + nothing"), and use "Could you please..." for polite clarity.',
      },
      {
        commonMistake: 'I am having a doubt in this question.',
        naturalEnglish: 'I have a question about this part.',
        simpleExplanation: 'In natural English, "I have a question" sounds clearer than "having a doubt".',
      },
      {
        commonMistake: 'Sorry for late coming.',
        naturalEnglish: 'Sorry I am late. Thank you for waiting.',
        simpleExplanation: '"Sorry I am late" is short, polite, and natural.',
      },
    ],
    dailyPracticePrompt: 'Practise turning one of these situations into a polite sentence: arriving 5 minutes late, or asking a teacher to repeat a point.',
    conversationStarter: 'Let us practise daily-use English sentences! Imagine you arrived 5 minutes late to a study group—how would you apologize and ask what you missed?',
  },
  {
    id: 'practical_conversations',
    title: 'Practical Conversations',
    badge: 'Real Communication',
    summary: 'Combine accurate grammar and polite vocabulary in short everyday back-and-forth conversations.',
    examples: [
      {
        commonMistake: 'I want leave tomorrow because some urgent work is there at home.',
        naturalEnglish: 'I need to take a day off tomorrow because of an urgent family matter.',
        simpleExplanation: '"Take a day off" and "urgent matter" sound much smoother and more polite.',
      },
      {
        commonMistake: 'Wait two minutes, I will come back.',
        naturalEnglish: 'Please hold on for two minutes; I will be right back.',
        simpleExplanation: 'Adding "Please" and "I will be right back" makes phone and in-person speech polite.',
      },
      {
        commonMistake: 'You are free today evening for talking?',
        naturalEnglish: 'Are you free this evening to talk for a few minutes?',
        simpleExplanation: 'Use "this evening" (not "today evening") and "Are you free...?" for questions.',
      },
    ],
    dailyPracticePrompt: 'Write or speak a short 2-sentence message asking a classmate or mentor if they are free to talk this evening.',
    conversationStarter: 'Let us do a practical conversation drill! Ask me politely if I am free this evening to review your study notes together.',
  },
];

export const VOCABULARY_DAILY_SETS: DailyVocabSet[] = [
  {
    setNumber: 1,
    theme: 'Clear Everyday Communication',
    words: [
      {
        id: 'clarify',
        word: 'Clarify',
        partOfSpeech: 'Verb',
        pronunciation: 'KLAR-uh-fy',
        simpleMeaning: 'To make an idea or instruction easier to understand by explaining it clearly.',
        practicalExample: 'Could you please clarify what time tomorrow’s workshop starts?',
        synonyms: ['explain', 'clear up', 'simplify'],
        antonyms: ['confuse', 'complicate', 'obscure'],
        usagePrompt: 'Write or say 1 sentence asking someone to clarify a class schedule or instruction.',
        quiz: {
          question: 'Which sentence uses "clarify" correctly?',
          options: [
            'I asked the teacher to clarify the last step so everyone could follow.',
            'I clarify my lunch every afternoon at one.',
            'The weather is very clarify outside today.',
            'He clarified the door before leaving the room.',
          ],
          correctIndex: 0,
          explanation: '"Clarify" means to make something clear and easy to understand.',
        },
      },
      {
        id: 'consistent',
        word: 'Consistent',
        partOfSpeech: 'Adjective',
        pronunciation: 'kuhn-SIS-tuhnt',
        simpleMeaning: 'Doing something steadily in the same regular way over time.',
        practicalExample: 'Ten minutes of consistent reading every night improves your English quickly.',
        synonyms: ['steady', 'regular', 'reliable'],
        antonyms: ['irregular', 'inconsistent', 'unpredictable'],
        usagePrompt: 'Make 1 sentence about a habit where being consistent helps you.',
        quiz: {
          question: 'What is the opposite (antonym) of "consistent"?',
          options: ['Steady', 'Irregular', 'Helpful', 'Polite'],
          correctIndex: 1,
          explanation: '"Consistent" means regular and steady, so "irregular" is its opposite.',
        },
      },
      {
        id: 'polite',
        word: 'Courteous',
        partOfSpeech: 'Adjective',
        pronunciation: 'KUR-tee-uhs',
        simpleMeaning: 'Polite, respectful, and thoughtful toward other people.',
        practicalExample: 'The student gave a courteous reply even when the shop was busy.',
        synonyms: ['polite', 'respectful', 'well-mannered'],
        antonyms: ['rude', 'impolite', 'disrespectful'],
        usagePrompt: 'Describe a situation where someone stayed courteous, in 1 clear sentence.',
        quiz: {
          question: 'Which word is closest in meaning (synonym) to "courteous"?',
          options: ['Polite', 'Noisy', 'Careless', 'Anxious'],
          correctIndex: 0,
          explanation: '"Courteous" means polite and respectful.',
        },
      },
      {
        id: 'hesitate',
        word: 'Hesitate',
        partOfSpeech: 'Verb',
        pronunciation: 'HEZ-ih-tayt',
        simpleMeaning: 'To pause slightly before speaking or acting because you feel unsure.',
        practicalExample: 'Do not hesitate to ask questions whenever a topic feels confusing.',
        synonyms: ['pause', 'hold back', 'waver'],
        antonyms: ['proceed', 'act quickly', 'decide'],
        usagePrompt: 'Write or speak 1 sentence encouraging a friend not to hesitate.',
        quiz: {
          question: 'Fill in the blank: "Please do not _____ to call me if you miss the bus."',
          options: ['hesitate', 'achieve', 'celebrate', 'borrow'],
          correctIndex: 0,
          explanation: '"Do not hesitate" is a helpful everyday phrase meaning feel free to do something without pausing out of worry.',
        },
      },
      {
        id: 'brief',
        word: 'Concise',
        partOfSpeech: 'Adjective',
        pronunciation: 'kuhn-SYSE',
        simpleMeaning: 'Saying what you mean clearly using only a few well-chosen words.',
        practicalExample: 'Her answer was concise—just two sentences, yet it covered every point.',
        synonyms: ['short and clear', 'brief', 'to the point'],
        antonyms: ['wordy', 'long-winded', 'rambling'],
        usagePrompt: 'Try giving a 1-sentence concise summary of what you did this morning.',
        quiz: {
          question: 'If an explanation is "concise", how does it sound?',
          options: [
            'Short, clear, and easy to follow',
            'Confusing and incomplete',
            'Very long with repeated points',
            'Silent and unreadable',
          ],
          correctIndex: 0,
          explanation: '"Concise" describes speaking or writing that is brief and clear without extra filler words.',
        },
      },
    ],
  },
  {
    setNumber: 2,
    theme: 'Confidence & Daily Habits',
    words: [
      {
        id: 'gradual',
        word: 'Gradual',
        partOfSpeech: 'Adjective',
        pronunciation: 'GRAJ-oo-uhl',
        simpleMeaning: 'Happening slowly step by step rather than all at once.',
        practicalExample: 'Speaking fluently is a gradual process that improves a little each week.',
        synonyms: ['steady', 'step-by-step', 'slow'],
        antonyms: ['sudden', 'instant', 'abrupt'],
        usagePrompt: 'Write or say 1 sentence describing a gradual change in your studies or routine.',
        quiz: {
          question: 'What is an antonym of "gradual"?',
          options: ['Sudden', 'Gentle', 'Daily', 'Useful'],
          correctIndex: 0,
          explanation: '"Gradual" happens slowly step by step; "sudden" happens all at once.',
        },
      },
      {
        id: 'encourage',
        word: 'Encourage',
        partOfSpeech: 'Verb',
        pronunciation: 'en-KUR-ij',
        simpleMeaning: 'To give someone support and confidence so they keep trying.',
        practicalExample: 'Our teacher always encourages us to speak English aloud during class.',
        synonyms: ['support', 'motivate', 'cheer on'],
        antonyms: ['discourage', 'hold back', 'criticize'],
        usagePrompt: 'Tell me who encourages you to study or improve, using the word "encourage".',
        quiz: {
          question: 'Which sentence uses "encourage" correctly?',
          options: [
            'Good feedback can encourage beginners to speak with less fear.',
            'I encourage my homework on the desk.',
            'The road was very encourage after the rain.',
            'She encouraged her shoes before jogging.',
          ],
          correctIndex: 0,
          explanation: 'To "encourage" someone means to give them confidence or support.',
        },
      },
      {
        id: 'practical',
        word: 'Practical',
        partOfSpeech: 'Adjective',
        pronunciation: 'PRAK-tih-kuhl',
        simpleMeaning: 'Useful in real everyday life, not just in theory or textbooks.',
        practicalExample: 'Learning how to order food or ask directions is practical spoken English.',
        synonyms: ['useful', 'realistic', 'hands-on'],
        antonyms: ['impractical', 'unrealistic', 'useless'],
        usagePrompt: 'Name one practical skill you use every week in a full sentence.',
        quiz: {
          question: 'Which word is a synonym for "practical"?',
          options: ['Useful', 'Imaginary', 'Fragile', 'Careless'],
          correctIndex: 0,
          explanation: '"Practical" means useful and suited to real-world daily situations.',
        },
      },
      {
        id: 'avoid',
        word: 'Avoid',
        partOfSpeech: 'Verb',
        pronunciation: 'uh-VOYD',
        simpleMeaning: 'To stay away from something or stop yourself from doing a mistake.',
        practicalExample: 'To avoid grammar mistakes with "did", remember to use the base verb.',
        synonyms: ['steer clear of', 'prevent', 'skip'],
        antonyms: ['face', 'confront', 'seek'],
        usagePrompt: 'Write or say 1 sentence about a distraction or mistake you try to avoid.',
        quiz: {
          question: 'Fill in the blank: "Leave ten minutes early to _____ heavy traffic."',
          options: ['avoid', 'invite', 'explain', 'repair'],
          correctIndex: 0,
          explanation: '"Avoid" means to stay away from or prevent running into something.',
        },
      },
      {
        id: 'adapt',
        word: 'Adapt',
        partOfSpeech: 'Verb',
        pronunciation: 'uh-DAPT',
        simpleMeaning: 'To adjust comfortably when a situation or environment changes.',
        practicalExample: 'It took a month to adapt to my new college timetable, and now it feels easy.',
        synonyms: ['adjust', 'get used to', 'fit in'],
        antonyms: ['resist', 'refuse', 'freeze'],
        usagePrompt: 'Share 1 sentence about something new you had to adapt to.',
        quiz: {
          question: 'What does "adapt" mean?',
          options: [
            'To adjust to new conditions comfortably',
            'To ignore every instruction',
            'To forget an old habit instantly',
            'To argue loudly with others',
          ],
          correctIndex: 0,
          explanation: 'To "adapt" means to adjust yourself smoothly to new surroundings or rules.',
        },
      },
    ],
  },
  {
    setNumber: 3,
    theme: 'Describing Situations & Feelings',
    words: [
      {
        id: 'essential',
        word: 'Essential',
        partOfSpeech: 'Adjective',
        pronunciation: 'uh-SEN-shuhl',
        simpleMeaning: 'Completely necessary; something you really cannot do without.',
        practicalExample: 'Listening carefully is essential if you want to reply naturally in English.',
        synonyms: ['necessary', 'vital', 'crucial'],
        antonyms: ['optional', 'unnecessary', 'extra'],
        usagePrompt: 'Write or speak 1 sentence naming something essential for your daily routine.',
        quiz: {
          question: 'What is the opposite of "essential"?',
          options: ['Optional', 'Important', 'Useful', 'Clear'],
          correctIndex: 0,
          explanation: '"Essential" means completely necessary, whereas "optional" means not required.',
        },
      },
      {
        id: 'patient',
        word: 'Patient',
        partOfSpeech: 'Adjective',
        pronunciation: 'PAY-shuhnt',
        simpleMeaning: 'Able to stay calm and wait or practise without getting annoyed.',
        practicalExample: 'Be patient with yourself when learning new English tenses—fluency takes time.',
        synonyms: ['calm', 'tolerant', 'unhurried'],
        antonyms: ['impatient', 'restless', 'hasty'],
        usagePrompt: 'Use "patient" in 1 everyday sentence about waiting or learning.',
        quiz: {
          question: 'Which synonym best fits "patient" in "a patient teacher"?',
          options: ['Calm and understanding', 'Rushed and angry', 'Silent and shy', 'Strict and unfair'],
          correctIndex: 0,
          explanation: 'A patient person stays calm and takes time to help others understand.',
        },
      },
      {
        id: 'reliable',
        word: 'Reliable',
        partOfSpeech: 'Adjective',
        pronunciation: 'rih-LY-uh-buhl',
        simpleMeaning: 'Someone or something you can trust to work well or keep a promise.',
        practicalExample: 'She is a reliable teammate who always sends her part of the notes on time.',
        synonyms: ['dependable', 'trustworthy', 'steady'],
        antonyms: ['unreliable', 'careless', 'doubtful'],
        usagePrompt: 'Describe a reliable friend, bus, or tool in 1 simple English sentence.',
        quiz: {
          question: 'Fill in the blank: "The morning metro is very _____—it arrives on time every day."',
          options: ['reliable', 'nervous', 'fragile', 'impolite'],
          correctIndex: 0,
          explanation: '"Reliable" means dependable and consistent.',
        },
      },
      {
        id: 'express',
        word: 'Express',
        partOfSpeech: 'Verb',
        pronunciation: 'ek-SPRES',
        simpleMeaning: 'To put your thoughts, feelings, or ideas into words clearly.',
        practicalExample: 'Short daily practice helps me express my opinions more clearly.',
        synonyms: ['share', 'communicate', 'state'],
        antonyms: ['hide', 'suppress', 'withhold'],
        usagePrompt: 'Make 1 sentence with "express" about sharing an idea or feeling.',
        quiz: {
          question: 'Which sentence correctly uses "express" as a verb?',
          options: [
            'He used simple examples to express his idea clearly.',
            'My express was sleeping on the chair.',
            'She drank a warm glass of express.',
            'The building has three express floors.',
          ],
          correctIndex: 0,
          explanation: 'As a verb, "express" means to communicate a thought or feeling in words.',
        },
      },
      {
        id: 'grateful',
        word: 'Grateful',
        partOfSpeech: 'Adjective',
        pronunciation: 'GRAYT-fuhl',
        simpleMeaning: 'Feeling thankful for someone’s help or kindness.',
        practicalExample: 'I am really grateful to my friend for helping me prepare for the presentation.',
        synonyms: ['thankful', 'appreciative', 'indebted'],
        antonyms: ['ungrateful', 'thankless', 'resentful'],
        usagePrompt: 'Say or write 1 sentence about something you feel grateful for today.',
        quiz: {
          question: 'Which word means almost the same as "grateful"?',
          options: ['Thankful', 'Jealous', 'Worried', 'Tired'],
          correctIndex: 0,
          explanation: '"Grateful" means feeling and showing thanks.',
        },
      },
    ],
  },
  {
    setNumber: 4,
    theme: 'Action & Everyday Decisions',
    words: [
      {
        id: 'compare',
        word: 'Compare',
        partOfSpeech: 'Verb',
        pronunciation: 'kuhm-PAIR',
        simpleMeaning: 'To look at two or more things side by side to see how they are similar or different.',
        practicalExample: 'Let us compare your old sentence and the corrected sentence side by side.',
        synonyms: ['contrast', 'examine', 'match'],
        antonyms: ['ignore', 'separate', 'overlook'],
        usagePrompt: 'Write or say 1 sentence using "compare" about two things you choose between.',
        quiz: {
          question: 'When you "compare" two prices in a shop, what are you doing?',
          options: [
            'Checking both prices side by side to see which is better',
            'Throwing both items away',
            'Leaving the shop without looking',
            'Breaking the price tags',
          ],
          correctIndex: 0,
          explanation: 'To "compare" is to examine two things to note similarities or differences.',
        },
      },
      {
        id: 'prefer',
        word: 'Prefer',
        partOfSpeech: 'Verb',
        pronunciation: 'prih-FUR',
        simpleMeaning: 'To like one option more than another.',
        practicalExample: 'I prefer tea over coffee in the morning.',
        synonyms: ['choose', 'favour', 'like better'],
        antonyms: ['dislike', 'reject', 'avoid'],
        usagePrompt: 'Tell me one thing you prefer over something else, using "prefer ... to/over ...".',
        quiz: {
          question: 'Fill in the blank: "Do you _____ studying in the morning or at night?"',
          options: ['prefer', 'hesitate', 'describe', 'repair'],
          correctIndex: 0,
          explanation: '"Prefer" asks which choice someone likes better.',
        },
      },
      {
        id: 'notice',
        word: 'Notice',
        partOfSpeech: 'Verb',
        pronunciation: 'NOH-tis',
        simpleMeaning: 'To see, hear, or become aware of something.',
        practicalExample: 'Did you notice how much smoother your second answer sounded?',
        synonyms: ['spot', 'observe', 'detect'],
        antonyms: ['miss', 'overlook', 'ignore'],
        usagePrompt: 'Write 1 sentence about something interesting you noticed today.',
        quiz: {
          question: 'What is an antonym for "notice"?',
          options: ['Overlook', 'Observe', 'See', 'Spot'],
          correctIndex: 0,
          explanation: '"Notice" means to spot or observe; "overlook" means to miss seeing it.',
        },
      },
      {
        id: 'manage',
        word: 'Manage',
        partOfSpeech: 'Verb',
        pronunciation: 'MAN-ij',
        simpleMeaning: 'To handle a task or organize your time successfully, even when busy.',
        practicalExample: 'With a simple checklist, I can manage both college work and English practice.',
        synonyms: ['handle', 'organize', 'cope with'],
        antonyms: ['fail', 'neglect', 'mismanage'],
        usagePrompt: 'Make 1 sentence explaining how you manage your daily time or tasks.',
        quiz: {
          question: 'In "She managed to catch the early train", what does "managed to" mean?',
          options: [
            'Succeeded in doing something even though it took effort',
            'Missed the train completely',
            'Bought the entire train station',
            'Forgot to wake up',
          ],
          correctIndex: 0,
          explanation: '"Managed to" means you succeeded in handling or completing something.',
        },
      },
      {
        id: 'improve',
        word: 'Improve',
        partOfSpeech: 'Verb',
        pronunciation: 'im-PROOV',
        simpleMeaning: 'To make something better than it was before.',
        practicalExample: 'Practising aloud for ten minutes daily will improve your speaking fluency.',
        synonyms: ['upgrade', 'strengthen', 'boost'],
        antonyms: ['worsen', 'decline', 'weaken'],
        usagePrompt: 'Say or write 1 thing you want to improve this month.',
        quiz: {
          question: 'Which word is the opposite of "improve"?',
          options: ['Worsen', 'Practise', 'Strengthen', 'Learn'],
          correctIndex: 0,
          explanation: '"Improve" means to make better; "worsen" means to make worse.',
        },
      },
    ],
  },
];

export function getTodayVocabDayIndex(): number {
  const now = new Date();
  const localMidnight = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
  return Math.floor(localMidnight / 86400000);
}

export function getDailyVocabularySet(offset = 0): DailyVocabSet {
  const total = VOCABULARY_DAILY_SETS.length;
  const rawIdx = (getTodayVocabDayIndex() + offset) % total;
  const safeIdx = ((rawIdx % total) + total) % total;
  return VOCABULARY_DAILY_SETS[safeIdx];
}
