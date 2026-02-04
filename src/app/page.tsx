'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronLeft, ChevronRight, Info, Mic, Ear, Brain, 
  Lightbulb, Users, Search, Activity, Zap, 
  CheckCircle, MessageCircle, Volume2, Sparkles, GraduationCap,
  ShieldCheck, Globe, Coffee, HeartPulse
} from 'lucide-react';

interface Slide {
  id: number;
  bg: string;
  layout: string;
  steps: number;
  title?: string;
  subtitle?: string;
  footer?: string;
  header?: string;
  subHeader?: string;
  questions?: (string | { q: string; link?: number; icon?: React.ReactNode })[];
  facts?: { label: string; text: string }[];
  content?: { title: string; text: string; highlight?: boolean }[];
  task?: string;
  prompts?: string[];
  icon?: React.ReactNode;
  question?: string;
  answer?: string;
  highlights?: string[];
  vocab?: { word: string; def: string }[];
  vocabList?: { icon: string; zh: string; en: string }[];
  wordBank?: string[];
  instruction?: string;
  points?: { title: string; text: string; icon: React.ReactNode }[];
  closing?: string;
  scenarios?: { q: string; keywords: string[]; icon: React.ReactNode; possibleAnswer?: string }[];
  returnTo?: number;
  colorTheme?: 'teal' | 'violet' | 'pink' | 'amber' | 'blue' | 'indigo' | 'emerald';
  audio?: string;
}

const getThemeColors = (slide: Slide) => {
  const themes = {
    teal: {
      primary: 'text-teal-400',
      bg: 'bg-teal-500',
      border: 'border-teal-500/30',
      glow: 'shadow-teal-500/20',
      gradient: 'from-teal-400 to-cyan-500',
      highlight: 'bg-teal-500/10',
      accent: 'teal-500'
    },
    violet: {
      primary: 'text-violet-400',
      bg: 'bg-violet-500',
      border: 'border-violet-500/30',
      glow: 'shadow-violet-500/20',
      gradient: 'from-violet-400 to-purple-500',
      highlight: 'bg-violet-500/10',
      accent: 'violet-500'
    },
    pink: {
      primary: 'text-pink-400',
      bg: 'bg-pink-500',
      border: 'border-pink-500/30',
      glow: 'shadow-pink-500/20',
      gradient: 'from-pink-400 to-rose-500',
      highlight: 'bg-pink-500/10',
      accent: 'pink-500'
    },
    amber: {
      primary: 'text-amber-400',
      bg: 'bg-amber-500',
      border: 'border-amber-500/30',
      glow: 'shadow-amber-500/20',
      gradient: 'from-amber-400 to-orange-500',
      highlight: 'bg-amber-500/10',
      accent: 'amber-500'
    },
    blue: {
      primary: 'text-blue-400',
      bg: 'bg-blue-500',
      border: 'border-blue-500/30',
      glow: 'shadow-blue-500/20',
      gradient: 'from-blue-400 to-indigo-500',
      highlight: 'bg-blue-500/10',
      accent: 'blue-500'
    },
    indigo: {
      primary: 'text-indigo-400',
      bg: 'bg-indigo-500',
      border: 'border-indigo-500/30',
      glow: 'shadow-indigo-500/20',
      gradient: 'from-indigo-400 to-violet-500',
      highlight: 'bg-indigo-500/10',
      accent: 'indigo-500'
    },
    emerald: {
      primary: 'text-emerald-400',
      bg: 'bg-emerald-500',
      border: 'border-emerald-500/30',
      glow: 'shadow-emerald-500/20',
      gradient: 'from-emerald-400 to-teal-500',
      highlight: 'bg-emerald-500/10',
      accent: 'emerald-500'
    }
  };

  if (slide.colorTheme && themes[slide.colorTheme]) {
    return themes[slide.colorTheme];
  }

  // Auto-detect based on layout or icons
  if (slide.layout === 'title') return themes.indigo;
  if (slide.layout === 'vocabCheck' || slide.layout === 'fillBlanks') return themes.emerald;
  if (slide.layout === 'summary') return themes.teal;
  
  // Icon-based detection
  const iconStr = slide.icon ? JSON.stringify(slide.icon) : '';
  if (iconStr.includes('teal')) return themes.teal;
  if (iconStr.includes('violet')) return themes.violet;
  if (iconStr.includes('pink')) return themes.pink;
  if (iconStr.includes('yellow') || iconStr.includes('amber')) return themes.amber;

  return themes.teal; // default
};

const slides: Slide[] = [
  {
    id: 1,
    bg: '/images/cover_v2.png',
    title: 'A MUSICAL BOOST',
    subtitle: 'Music and Language: The Brain\'s Secret Connection',
    footer: 'Pre-reading Module',
    layout: 'title',
    steps: 3,
    colorTheme: 'indigo'
  },
  {
    id: 2,
    bg: '/images/slide2.png',
    header: 'Think and Share',
    questions: [
      { q: 'Do you think people who play musical instruments are better at learning new languages? Why?', link: 2 },
      { q: 'Have you ever used music to help you study or relax? How did it make you feel?', link: 3 }
    ],
    layout: 'questions',
    steps: 3,
    colorTheme: 'blue'
  },
  {
    id: 3,
    bg: '/images/slide3.png',
    header: 'The Musician\'s Advantage',
    subHeader: 'Background Knowledge',
    facts: [
      { label: 'Pitch & Rhythm', text: 'Learning music helps us hear the difference between sounds faster.' },
      { label: 'Stronger Brains', text: 'Music training helps the brain learn difficult patterns more easily.' },
      { label: 'Good Ears', text: 'Research shows that musicians are better at hearing things clearly.' }
    ],
    layout: 'history',
    steps: 4,
    returnTo: 1,
    colorTheme: 'indigo'
  },
  {
    id: 4,
    bg: '/images/slide4.png',
    header: 'Music for the Mind',
    subHeader: 'Emotional Regulation',
    facts: [
      { label: 'Stress Reduction', text: 'Listening to music can reduce stress, which is often a big problem for learning.' },
      { label: 'Open Mind', text: 'When we are relaxed, our brains find it easier to get and keep new information.' },
      { label: 'Memory', text: 'Feeling calm helps us remember difficult words and sentences.' }
    ],
    layout: 'history',
    steps: 4,
    returnTo: 1,
    colorTheme: 'blue'
  },
  {
    id: 5,
    bg: '/images/slide5.png',
    header: 'Look and Predict',
    task: 'Look at the title "A Musical Boost" and the floating icons. Discuss with a partner:',
    prompts: [
      'What do you think is the main connection between music and language?',
      'How can music help someone who is "sick"?',
      'Can music make us smarter as we get older?'
    ],
    layout: 'predict',
    steps: 3,
    colorTheme: 'amber'
  },
  {
    id: 6,
    bg: '/images/musical_boost_main.png',
    header: 'Reading: A Musical Boost',
    audio: '/images/musical_boost.wav',
    icon: <Volume2 className="text-indigo-400" size={32} />,
    question: 'How does music affect our language abilities and overall health?',
    answer: 'Music boosts language abilities, improves hearing, and can even help stroke patients regain speech by activating damaged brain parts. It keeps our brains sharp and helps us excel in school.',
    highlights: ['boosts', 'hearing', 'stroke patients', 'activate', 'sharp'],
    layout: 'qa',
    steps: 3,
    colorTheme: 'indigo'
  },
  {
    id: 7,
    bg: '/images/teen_music.png',
    header: 'The Mental Link',
    icon: <Zap className="text-teal-400" size={32} />,
    question: 'Is there a connection between music and language?',
    answer: 'Yes, recent studies show that music boosts certain language abilities in the brain.',
    highlights: ['connection'],
    vocab: [
      { word: 'connection', def: 'A relationship in which a person, thing, or idea is linked or associated with something else.' }
    ],
    layout: 'qa',
    steps: 4,
    colorTheme: 'teal'
  },
  {
    id: 8,
    bg: '/images/slide4.png',
    header: 'Fun Fact #1',
    icon: <Lightbulb className="text-yellow-400" size={32} />,
    question: 'Did you know?',
    answer: 'Science shows that the same parts of your brain help you understand a sentence and a song!',
    highlights: ['brain'],
    layout: 'qa',
    steps: 3,
    colorTheme: 'amber'
  },
  {
    id: 9,
    bg: '/images/slide7.png',
    header: 'Better Hearing',
    icon: <Volume2 className="text-teal-400" size={32} />,
    question: 'How does playing a musical instrument affect a person?',
    answer: 'It can improve a person\'s hearing ability, especially the ability to hear talking in a noisy room.',
    highlights: ['musical instrument', 'improve'],
    vocab: [
      { word: 'musical instrument', def: 'An object used for making musical sounds, such as a piano or violin.' },
      { word: 'improve', def: 'To make something better than it was before.' }
    ],
    layout: 'qa',
    steps: 4,
    colorTheme: 'teal'
  },
  {
    id: 10,
    bg: '/images/orchestra_focus.png',
    header: 'Selective Listening',
    icon: <Ear className="text-teal-400" size={32} />,
    question: 'Why do musicians in an orchestra hear better than others?',
    answer: 'They learn to pay attention to certain sounds and ignore the other sounds around them.',
    highlights: ['orchestra', 'ignore'],
    vocab: [
      { word: 'orchestra', def: 'A large group of musicians playing various instruments together.' },
      { word: 'ignore', def: 'To intentionally not listen to or pay no attention to something.' }
    ],
    layout: 'qa',
    steps: 4,
    colorTheme: 'blue'
  },
  {
    id: 11,
    bg: '/images/busy_cafe.png',
    header: 'Fun Fact #2',
    icon: <Lightbulb className="text-yellow-400" size={32} />,
    question: 'Did you know?',
    answer: 'Musicians are like "sound detectives." They can find the sound they want even in a very loud place.',
    highlights: [],
    layout: 'qa',
    steps: 3,
    colorTheme: 'amber'
  },
  {
    id: 12,
    bg: '/images/slide10.png',
    header: 'Singing to Speak',
    icon: <Mic className="text-violet-400" size={32} />,
    question: 'Why can some stroke patients sing even if they cannot speak normally?',
    answer: 'Because of their illness, they cannot say information normally, but they can still sing words.',
    highlights: ['stroke', 'normally'],
    vocab: [
      { word: 'stroke', def: 'A sudden serious illness when a blood vessel in the brain bursts or is blocked.' },
      { word: 'normally', def: 'In a way that is usual, expected, or ordinary.' }
    ],
    layout: 'qa',
    steps: 4,
    colorTheme: 'violet'
  },
  {
    id: 13,
    bg: '/images/singing_therapy.png',
    header: 'Path to Recovery',
    icon: <Sparkles className="text-violet-400" size={32} />,
    question: 'How does singing help patients with speech problems?',
    answer: 'Dr. Schlaug found that singing words helped his patients to eventually speak again.',
    highlights: ['eventually'],
    vocab: [
      { word: 'eventually', def: 'In the end, especially after a long time or a lot of effort.' }
    ],
    layout: 'qa',
    steps: 4,
    colorTheme: 'violet'
  },
  {
    id: 14,
    bg: '/images/brain_activation.png',
    header: 'Healing the Brain',
    icon: <Brain className="text-pink-400" size={32} />,
    question: 'How does music affect the damaged parts of the brain?',
    answer: 'Music seems to activate different parts of the brain, including the damaged parts.',
    highlights: ['activate', 'damaged'],
    vocab: [
      { word: 'activate', def: 'To make something start working or become active.' },
      { word: 'damaged', def: 'Harmed or spoiled; not working correctly.' }
    ],
    layout: 'qa',
    steps: 4,
    colorTheme: 'pink'
  },
  {
    id: 15,
    bg: '/images/slide13.png',
    header: 'Mental Sharpness',
    icon: <Lightbulb className="text-pink-400" size={32} />,
    question: 'What is the overall benefit of music for our brains?',
    answer: 'Music improves our overall language abilities and somehow helps keep our brains sharp as we get older.',
    highlights: ['overall', 'somehow', 'keep our brains sharp', 'improves'],
    vocab: [
      { word: 'overall', def: 'Including everything; total.' },
      { word: 'somehow', def: 'In a way that is not known or certain.' },
      { word: 'keep our brains sharp', def: 'To maintain mental quickness and the ability to think clearly.' }
    ],
    layout: 'qa',
    steps: 4,
    colorTheme: 'pink'
  },
  {
    id: 16,
    bg: '/images/singing_therapy.png',
    header: 'Fun Fact #3',
    icon: <Lightbulb className="text-yellow-400" size={32} />,
    question: 'Did you know?',
    answer: 'Singing isn\'t just for fun. It helps the brain grow and fix itself after being sick.',
    highlights: ['brain'],
    layout: 'qa',
    steps: 3,
    colorTheme: 'amber'
  },
  {
    id: 17,
    bg: '/images/vocab_bg.png',
    header: 'Vocabulary Checkpoint 1',
    vocabList: [
      { icon: '🔗', zh: '联系/连接', en: 'connection' },
      { icon: '🎻', zh: '乐器', en: 'musical instrument' },
      { icon: '📈', zh: '提高', en: 'improve' },
      { icon: '🎺', zh: '管弦乐团', en: 'orchestra' },
      { icon: '🙈', zh: '忽略', en: 'ignore' },
      { icon: '🎯', zh: '专注于', en: 'concentrate on' }
    ],
    layout: 'vocabCheck',
    steps: 7,
    colorTheme: 'emerald'
  },
  {
    id: 18,
    bg: '/images/vocab_bg.png',
    header: 'Vocabulary Checkpoint 2',
    vocabList: [
      { icon: '🔄', zh: '通常地', en: 'normally' },
      { icon: '🏁', zh: '最终', en: 'eventually' },
      { icon: '💔', zh: '受损的', en: 'damaged' },
      { icon: '📊', zh: '总体的', en: 'overall' },
      { icon: '🧠', zh: '保持大脑敏锐', en: 'keep our brains sharp' },
      { icon: '🏥', zh: '中风', en: 'stroke' },
      { icon: '⚡', zh: '激活', en: 'activate' },
      { icon: '❓', zh: '以某种方式', en: 'somehow' }
    ],
    layout: 'vocabCheck',
    steps: 9,
    colorTheme: 'emerald'
  },
  {
    id: 19,
    bg: '/images/practice_bg.png',
    header: 'Practice: Musical Brain',
    instruction: 'Fill in the blanks using the correct form of the words from the box.',
    wordBank: ['improve', 'eventually', 'connection', 'damaged', 'keep our brains sharp', 'musical instrument', 'activate', 'concentrate on'],
    layout: 'fillBlanks',
    steps: 9,
    colorTheme: 'emerald'
  },
  {
    id: 20,
    bg: '/images/busy_cafe.png',
    header: 'Scenario 1: The Noisy Cafe',
    scenarios: [
      {
        q: "You are studying in a very noisy cafe. What musical skill can help you?", 
        keywords: ['concentrate on', 'ignore'],
        icon: <Coffee className="text-teal-400" />,
        possibleAnswer: "I can use my training to concentrate on my book and ignore the loud conversations around me."
      }
    ],
    layout: 'scenario',
    steps: 3,
    colorTheme: 'teal'
  },
  {
    id: 21,
    bg: '/images/singing_therapy.png',
    header: 'Scenario 2: Stroke Recovery',
    scenarios: [
      {
        q: "A friend's grandfather had a stroke and finds it hard to speak. What could you suggest?", 
        keywords: ['activate', 'eventually'],
        icon: <HeartPulse className="text-violet-400" />,
        possibleAnswer: "Singing therapy could help activate the healthy parts of his brain, and he might eventually be able to speak again."
      }
    ],
    layout: 'scenario',
    steps: 3,
    colorTheme: 'violet'
  },
  {
    id: 22,
    bg: '/images/slide19.png',
    header: 'Scenario 3: Early Training',
    scenarios: [
      {
        q: "Why should children start learning a musical instrument early?", 
        keywords: ['improve', 'overall'],
        icon: <GraduationCap className="text-pink-400" />,
        possibleAnswer: "Learning a musical instrument can improve their hearing skills and benefit their overall language development."
      }
    ],
    layout: 'scenario',
    steps: 3,
    colorTheme: 'pink'
  },
  {
    id: 23,
    bg: '/images/slide20.png',
    header: 'Follow-up Discussion',
    icon: <MessageCircle className="text-teal-400" size={32} />,
    questions: [
      { q: "If music can heal the brain, should doctors use it as much as medicine?", icon: <ShieldCheck className="text-teal-400" /> },
      { q: "Does the type of music (rock, classical, pop) change how it 'boosts' our brain?", icon: <Globe className="text-violet-400" /> }
    ],
    layout: 'discussion',
    steps: 3,
    colorTheme: 'blue'
  },
  {
    id: 24,
    bg: '/images/summary_bg.png',
    header: 'Summary: The Power of Music',
    points: [
      { title: 'Connection', text: 'Music and language are deeply linked in the brain.', icon: <CheckCircle className="text-teal-400" /> },
      { title: 'Focus', text: 'Musicians develop superior concentration and hearing.', icon: <Search className="text-violet-400" /> },
      { title: 'Healing', text: 'Singing helps damaged brains recover speech.', icon: <Activity className="text-pink-400" /> }
    ],
    closing: "Music is not only enjoyable; it's essential for a healthy life.",
    layout: 'summary',
    steps: 5,
    colorTheme: 'teal'
  }
];

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [currentStep, setCurrentStep] = useState(0);
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    if (slides[currentSlide].audio && currentStep === 1) {
      if (audioRef.current) {
        audioRef.current.src = slides[currentSlide].audio!;
        audioRef.current.play().catch(e => console.log('Audio play failed:', e));
      }
    }
  }, [currentSlide, currentStep]);

  const nextAction = useCallback(() => {
    const slide = slides[currentSlide];
    if (currentStep < slide.steps) {
      setCurrentStep(prev => prev + 1);
    } else if (currentSlide < slides.length - 1) {
      let nextIndex = currentSlide + 1;
      // Skip hidden detail slides (index 2 and 3) in normal flow
      if (currentSlide === 1) {
        nextIndex = 4;
      }
      setCurrentSlide(nextIndex);
      setCurrentStep(0);
    }
  }, [currentSlide, currentStep]);

  const prevAction = useCallback(() => {
    if (currentStep > 0) {
      setCurrentStep(prev => prev - 1);
    } else if (currentSlide > 0) {
      let prevIndex = currentSlide - 1;
      // Skip hidden detail slides when coming back from slide index 4
      if (currentSlide === 4) {
        prevIndex = 1;
      }
      const prevSlide = slides[prevIndex];
      setCurrentSlide(prevIndex);
      setCurrentStep(prevSlide.steps);
    }
  }, [currentSlide, currentStep]);

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
    setCurrentStep(0);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === ' ' || e.key === 'PageDown' || e.key === 'ArrowDown') nextAction();
      if (e.key === 'ArrowLeft' || e.key === 'Backspace' || e.key === 'PageUp' || e.key === 'ArrowUp') prevAction();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [nextAction, prevAction]);

  const slide = slides[currentSlide];
  const theme = getThemeColors(slide);

  const highlightText = (text: string, words: string[] | undefined) => {
    if (!words || words.length === 0) return text;
    let result = text;
    // Sort words by length descending to avoid partial matches
    const sortedWords = [...words].sort((a, b) => b.length - a.length);
    
    sortedWords.forEach(word => {
      // Use double backslash for word boundary in JS string regex
      const regex = new RegExp(`\\b${word}\\b`, 'gi');
      result = result.replace(regex, (match) => `<span class="${theme.primary} font-black underline decoration-current/50 decoration-4 underline-offset-4">${match}</span>`);
    });
    return <span dangerouslySetInnerHTML={{ __html: result }} />;
  };

  return (
    <main className={`relative w-screen h-screen overflow-hidden bg-[#0a0a0c] text-white font-sans selection:${theme.bg} selection:text-white cursor-pointer`} onClick={nextAction}>
      <AnimatePresence mode="wait">
        <motion.div
          key={currentSlide}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1 }}
          className="absolute inset-0 w-full h-full flex flex-col items-center justify-center"
          style={{
            backgroundImage: `radial-gradient(circle at center, rgba(0,0,0,0.2) 0%, rgba(10,10,12,0.95) 100%), url(${slide.bg})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
        >
          <div className="container mx-auto px-6 md:px-12 h-full flex flex-col justify-center items-center text-center relative z-10">
            
            {slide.layout === 'title' && (
              <div className="relative group">
                {currentStep >= 1 && (
                  <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="relative">
                    <div className={`absolute -inset-1 bg-gradient-to-r ${theme.gradient} rounded-3xl blur opacity-30`}></div>
                    <div className="relative px-8 py-12 md:px-20 md:py-24 bg-black/50 backdrop-blur-3xl rounded-3xl border border-white/10 ring-1 ring-white/20">
                      <motion.h1 initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="text-6xl md:text-9xl font-black tracking-tighter bg-clip-text text-transparent bg-gradient-to-b from-white to-gray-400 mb-6">{slide.title}</motion.h1>
                      {currentStep >= 2 && <motion.div initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} className={`h-1 w-24 ${theme.bg} mx-auto mb-8`} />}
                      {currentStep >= 2 && <motion.p initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className={`text-xl md:text-3xl font-medium ${theme.primary}/90 uppercase tracking-[0.3em] mb-12`}>{slide.subtitle}</motion.p>}
                      {currentStep >= 3 && <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="inline-flex items-center gap-2 px-6 py-2 bg-white/5 border border-white/10 rounded-full text-xs font-bold tracking-[0.2em] text-gray-400 uppercase"><Info size={14} className={theme.primary} />{slide.footer}</motion.div>}
                    </div>
                  </motion.div>
                )}
              </div>
            )}

            {slide.layout === 'questions' && (
              <div className="max-w-4xl w-full text-left">
                {currentStep >= 1 && <motion.h2 initial={{ x: -50, opacity: 0 }} animate={{ x: 0, opacity: 1 }} className="text-5xl md:text-6xl font-black tracking-tight text-white mb-12 flex items-center gap-4"><Users className={theme.primary} size={32} />{slide.header}</motion.h2>}
                <div className="grid gap-6">
                  {slide.questions?.map((q, i) => currentStep >= i + 2 && (
                    <motion.div 
                      key={i} 
                      initial={{ x: 50, opacity: 0 }} 
                      animate={{ x: 0, opacity: 1 }} 
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if ((e.key === 'Enter' || e.key === ' ') && typeof q !== 'string' && q.link !== undefined) {
                          e.preventDefault();
                          e.stopPropagation();
                          goToSlide(q.link);
                        }
                      }}
                      onClick={(e) => { 
                        if (typeof q !== 'string' && q.link !== undefined) {
                          e.stopPropagation();
                          goToSlide(q.link);
                        }
                      }}
                      className={`relative bg-white/5 backdrop-blur-xl p-8 rounded-2xl border border-white/10 shadow-2xl transition-all duration-300 outline-none focus:ring-4 focus:ring-current/50 focus:border-current ${typeof q !== 'string' && q.link !== undefined ? 'cursor-pointer hover:bg-white/10 group' : ''}`}
                    >
                      <p className="text-2xl italic text-gray-200">&quot;{typeof q === 'string' ? q : q.q}&quot;</p>
                      {typeof q !== 'string' && q.link !== undefined && (
                        <div className={`mt-4 flex items-center gap-2 ${theme.primary} text-sm font-bold uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity`}>
                          Explore more <ChevronRight size={16} />
                        </div>
                      )}
                    </motion.div>
                  ))}
                </div>
              </div>
            )}

            {slide.layout === 'qa' && (
              <div className="max-w-5xl w-full text-left">
                {currentStep >= 1 && <motion.h2 initial={{ y: -30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="text-5xl md:text-7xl font-black tracking-tighter text-white mb-12 flex items-center gap-6"><div className="p-4 bg-white/5 rounded-3xl border border-white/10 backdrop-blur-md">{slide.icon}</div>{slide.header}</motion.h2>}
                <div className="space-y-8">
                  {currentStep >= 2 && <motion.div initial={{ x: -50, opacity: 0 }} animate={{ x: 0, opacity: 1 }} className="p-8 md:p-12 bg-white/5 backdrop-blur-3xl rounded-[40px] border border-white/10 shadow-xl"><p className="text-3xl md:text-4xl font-light text-white leading-tight">{highlightText(slide.question!, slide.highlights)}</p></motion.div>}
                  {currentStep >= 3 && <motion.div initial={{ x: 50, opacity: 0 }} animate={{ x: 0, opacity: 1 }} className={`p-8 md:p-12 ${theme.highlight} backdrop-blur-3xl rounded-[40px] border ${theme.border} ${theme.glow} shadow-2xl`}><p className="text-2xl md:text-3xl font-medium text-gray-100 leading-relaxed">{highlightText(slide.answer!, slide.highlights)}</p></motion.div>}
                  {currentStep >= 4 && slide.vocab && (
                    <motion.div initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="p-10 bg-black/40 backdrop-blur-2xl rounded-[32px] border border-white/10 grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8 text-left">
                      {slide.vocab.map((v, i) => (<div key={i} className="flex flex-col gap-2"><span className={`${theme.primary} font-black tracking-wide text-3xl`}>{v.word}</span><span className="text-gray-300 text-xl leading-snug">{v.def}</span></div>))}
                    </motion.div>
                  )}
                </div>
              </div>
            )}

            {slide.layout === 'vocabCheck' && (
              <div className="max-w-6xl w-full">
                {currentStep >= 1 && <motion.h2 initial={{ y: -20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className={`text-5xl md:text-7xl font-black mb-16 tracking-tighter ${theme.primary}`}>{slide.header}</motion.h2>}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
                  {slide.vocabList?.map((item, i) => (
                    currentStep >= 1 && (
                      <motion.div key={i} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center gap-6 p-6 bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 shadow-lg">
                        <span className="text-4xl">{item.icon}</span>
                        <div className="flex-1 flex justify-between items-center pr-4 border-l border-white/10 pl-6">
                          <span className="text-2xl text-gray-100 font-bold">{item.zh}</span>
                          <AnimatePresence>
                            {currentStep >= i + 2 && <motion.span initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className={`text-4xl font-black ${theme.primary} tracking-tight drop-shadow-[0_0_8px_rgba(255,255,255,0.2)]`}>{item.en}</motion.span>}
                          </AnimatePresence>
                        </div>
                      </motion.div>
                    )
                  ))}
                </div>
              </div>
            )}

            {slide.layout === 'fillBlanks' && (
              <div className="max-w-6xl w-full text-left overflow-y-auto max-h-[90vh] py-8">
                {currentStep >= 1 && (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mb-8">
                    <h2 className="text-5xl font-black mb-4">{slide.header}</h2>
                    <p className={`${theme.primary} font-bold uppercase tracking-widest text-sm mb-4`}>{slide.instruction}</p>
                    <div className="flex flex-wrap gap-3 p-6 bg-white/5 rounded-2xl border border-white/10 mb-6 backdrop-blur-sm shadow-xl">
                      <span className="text-white font-black mr-2 text-lg">Word Bank:</span>
                      {slide.wordBank?.map((word, i) => (
                        <span key={i} className={`px-4 py-2 ${theme.highlight} border ${theme.border} rounded-xl ${theme.primary} font-black text-xl tracking-wide`}>{word}</span>
                      ))}
                    </div>
                  </motion.div>
                )}
                {currentStep >= 1 && (
                  <motion.div initial={{ y: 50, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="bg-white/5 backdrop-blur-3xl p-10 rounded-[40px] border border-white/10 shadow-2xl relative">
                    <p className="text-2xl md:text-3xl font-light leading-relaxed text-gray-200">
                      Scientific research proves there is a deep (1) <span className={`inline-block border-b-4 mx-2 px-3 min-w-[120px] transition-all duration-700 ${currentStep >= 2 ? `border-current ${theme.primary} font-black` : 'border-gray-600 text-transparent'}`}>connection</span> between music and language. When children learn to play a (2) <span className={`inline-block border-b-4 mx-2 px-3 min-w-[120px] transition-all duration-700 ${currentStep >= 3 ? `border-current ${theme.primary} font-black` : 'border-gray-600 text-transparent'}`}>musical instrument</span>, they (3) <span className={`inline-block border-b-4 mx-2 px-3 min-w-[120px] transition-all duration-700 ${currentStep >= 4 ? `border-current ${theme.primary} font-black` : 'border-gray-600 text-transparent'}`}>improve</span> their hearing and learn to (4) <span className={`inline-block border-b-4 mx-2 px-3 min-w-[120px] transition-all duration-700 ${currentStep >= 5 ? `border-current ${theme.primary} font-black` : 'border-gray-600 text-transparent'}`}>concentrate on</span> sounds. Music can also (5) <span className={`inline-block border-b-4 mx-2 px-3 min-w-[120px] transition-all duration-700 ${currentStep >= 6 ? `border-current ${theme.primary} font-black` : 'border-gray-600 text-transparent'}`}>activate</span> the (6) <span className={`inline-block border-b-4 mx-2 px-3 min-w-[120px] transition-all duration-700 ${currentStep >= 7 ? `border-current ${theme.primary} font-black` : 'border-gray-600 text-transparent'}`}>damaged</span> parts of the brain in sick people. These patients (7) <span className={`inline-block border-b-4 mx-2 px-3 min-w-[120px] transition-all duration-700 ${currentStep >= 8 ? `border-current ${theme.primary} font-black` : 'border-gray-600 text-transparent'}`}>eventually</span> regain their speech. Overall, playing music is a great way to (8) <span className={`inline-block border-b-4 mx-2 px-3 min-w-[120px] transition-all duration-700 ${currentStep >= 9 ? `border-current ${theme.primary} font-black` : 'border-gray-600 text-transparent'}`}>keep our brains sharp</span>.
                    </p>
                  </motion.div>
                )}
              </div>
            )}

            {slide.layout === 'scenario' && (
              <div className="max-w-5xl w-full text-left">
                {currentStep >= 1 && <motion.h2 initial={{ y: -30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className={`text-5xl md:text-7xl font-black mb-16 tracking-tighter ${theme.primary} flex items-center gap-6`}>{slide.header}</motion.h2>}
                <div className="space-y-8">
                  {slide.scenarios?.map((s, i) => (
                    <div key={i} className="space-y-8">
                      {currentStep >= 1 && (
                        <motion.div initial={{ x: -50, opacity: 0 }} animate={{ x: 0, opacity: 1 }} className="p-10 bg-white/5 backdrop-blur-2xl rounded-[40px] border border-white/10 flex gap-8 items-start shadow-xl">
                          <div className="p-4 bg-white/5 rounded-2xl">{s.icon}</div>
                          <p className="text-3xl md:text-4xl font-light leading-tight text-white">{s.q}</p>
                        </motion.div>
                      )}
                      {currentStep >= 2 && (
                        <motion.div initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className={`flex flex-wrap gap-6 items-center p-8 ${theme.highlight} border ${theme.border} rounded-3xl backdrop-blur-md`}>
                          <span className={`${theme.primary} font-black uppercase tracking-widest text-xl`}>Keywords to use:</span>
                          {s.keywords.map((word, idx) => (
                            <span key={idx} className="px-6 py-3 bg-black/40 rounded-xl text-white font-bold text-2xl border border-white/10">{word}</span>
                          ))}
                        </motion.div>
                      )}
                      {currentStep >= 3 && (
                        <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className={`p-10 ${theme.highlight} rounded-[40px] border ${theme.border} ${theme.glow}`}>
                           <span className={`${theme.primary} font-black uppercase tracking-widest text-sm mb-4 block`}>Possible Answer:</span>
                           <p className="text-3xl italic font-medium text-white leading-relaxed">{highlightText(s.possibleAnswer!, s.keywords)}</p>
                        </motion.div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {slide.layout === 'history' && (
              <div className="max-w-5xl w-full text-left">
                {currentStep >= 1 && (
                  <div className="mb-12 flex justify-between items-end">
                    <div>
                      <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} className={`${theme.primary} font-bold tracking-[0.3em] uppercase text-sm mb-2 block`}>{slide.subHeader}</motion.span>
                      <motion.h2 initial={{ y: -20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="text-5xl md:text-7xl font-black tracking-tighter">{slide.header}</motion.h2>
                    </div>
                    {slide.returnTo !== undefined && (
                      <motion.button 
                        initial={{ opacity: 0 }} 
                        animate={{ opacity: 1 }}
                        tabIndex={0}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            e.stopPropagation();
                            goToSlide(slide.returnTo!);
                          }
                        }}
                        onClick={(e) => { e.stopPropagation(); goToSlide(slide.returnTo!); }}
                        className={`px-6 py-3 ${theme.highlight} hover:bg-white/10 border ${theme.border} rounded-2xl ${theme.primary} font-black flex items-center gap-2 transition-all mb-4 outline-none focus:ring-4 focus:ring-current/50 focus:border-current`}
                      >
                        <ChevronLeft size={20} /> Back to Menu
                      </motion.button>
                    )}
                  </div>
                )}
                <div className="grid md:grid-cols-3 gap-6">
                  {slide.facts?.map((f, i) => currentStep >= i + 2 && (
                    <motion.div key={i} initial={{ y: 50, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="bg-white/5 backdrop-blur-md p-8 rounded-3xl border border-white/10 relative overflow-hidden shadow-2xl hover:bg-white/10 transition-colors">
                      <div className={`absolute top-0 left-0 w-1 h-full ${theme.bg} shadow-[0_0_15px_rgba(255,255,255,0.3)]`}></div>
                      <span className={`text-xs font-black ${theme.primary} uppercase tracking-widest mb-6 block opacity-70`}>{f.label}</span>
                      <p className="text-xl md:text-2xl font-medium leading-snug text-gray-100">{f.text}</p>
                    </motion.div>
                  ))}
                </div>
              </div>
            )}

            {slide.layout === 'predict' && (
              <div className="max-w-5xl w-full text-left">
                {currentStep >= 1 && <motion.h2 initial={{ y: -30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className={`text-6xl md:text-8xl font-black italic tracking-tighter bg-gradient-to-r ${theme.gradient} bg-clip-text text-transparent mb-12 flex items-center gap-6`}>{slide.icon}{slide.header}</motion.h2>}
                <div className="grid md:grid-cols-2 gap-8 items-center">
                  {currentStep >= 2 && <motion.div initial={{ x: -50, opacity: 0 }} animate={{ x: 0, opacity: 1 }} className="bg-white/5 backdrop-blur-2xl p-10 rounded-3xl border border-white/10 shadow-2xl relative overflow-hidden"><p className="text-3xl font-light text-white leading-tight mb-0">{slide.task}</p></motion.div>}
                  {currentStep >= 3 && (
                    <ul className="space-y-4">
                      {slide.prompts?.map((p, i) => (
                        <motion.li key={i} initial={{ x: 50, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: i * 0.1 }} className="flex items-center gap-6 p-5 bg-white/5 rounded-2xl border border-white/5 shadow-md">
                          <span className={`flex-shrink-0 w-10 h-10 rounded-full ${theme.highlight} border ${theme.border} flex items-center justify-center font-black ${theme.primary}`}>{i + 1}</span>
                          <p className="text-xl font-medium text-gray-200">{p}</p>
                        </motion.li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            )}

            {slide.layout === 'discussion' && (
              <div className="max-w-5xl w-full text-left">
                {currentStep >= 1 && <motion.h2 initial={{ y: -30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="text-5xl md:text-8xl font-black mb-16 tracking-tighter flex items-center gap-6">{slide.icon}{slide.header}</motion.h2>}
                <div className="space-y-8">
                  {slide.questions?.map((q, i) => currentStep >= i + 2 && (
                    <motion.div key={i} initial={{ x: -50, opacity: 0 }} animate={{ x: 0, opacity: 1 }} className="p-10 bg-white/5 backdrop-blur-2xl rounded-[40px] border border-white/10 flex gap-8 items-start shadow-xl">
                      <div className="p-4 bg-white/5 rounded-2xl">{typeof q === 'string' ? <MessageCircle /> : q.icon}</div>
                      <p className="text-3xl font-light leading-tight text-white">{typeof q === 'string' ? q : q.q}</p>
                    </motion.div>
                  ))}
                </div>
              </div>
            )}

            {slide.layout === 'summary' && (
              <div className="max-w-5xl w-full text-left">
                {currentStep >= 1 && <motion.h2 initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className={`text-6xl md:text-8xl font-black mb-16 tracking-tighter bg-gradient-to-r ${theme.gradient} bg-clip-text text-transparent`}>{slide.header}</motion.h2>}
                <div className="grid gap-6 mb-16">
                  {slide.points?.map((p, i) => currentStep >= i + 2 && (
                    <motion.div key={i} initial={{ x: -50, opacity: 0 }} animate={{ x: 0, opacity: 1 }} className="flex gap-6 items-center p-8 bg-white/5 backdrop-blur-xl rounded-3xl border border-white/10 shadow-xl">
                      <div className="p-3 bg-white/5 rounded-2xl">{p.icon}</div>
                      <div>
                        <h3 className={`text-2xl font-black ${theme.primary} uppercase tracking-widest`}>{p.title}</h3>
                        <p className="text-xl text-gray-300">{p.text}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
                {currentStep >= 5 && <motion.div initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="text-center"><p className={`text-3xl font-black italic ${theme.primary} ${theme.glow} px-8 py-4 ${theme.highlight} border ${theme.border} rounded-full inline-block`}>{slide.closing}</p></motion.div>}
              </div>
            )}
          </div>

          <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden z-0">
            <div className={`absolute -top-1/4 -left-1/4 w-1/2 h-1/2 ${theme.bg}/10 blur-[120px] rounded-full animate-pulse`}></div>
            <div className="absolute -bottom-1/4 -right-1/4 w-1/2 h-1/2 bg-white/5 blur-[120px] rounded-full animate-pulse" style={{ animationDelay: '1s' }}></div>
          </div>
        </motion.div>
      </AnimatePresence>

      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 w-1/4 z-50 px-4 group opacity-40 hover:opacity-100 transition-opacity duration-500">
        <div className="relative h-1 w-full bg-white/5 rounded-full overflow-hidden backdrop-blur-sm border border-white/5">
          <motion.div 
            className={`absolute top-0 left-0 h-full ${theme.bg}/60`}
            initial={false}
            animate={{ width: `${(currentSlide / (slides.length - 1)) * 100}%` }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
          />
        </div>
        <div className="absolute top-1/2 -translate-y-1/2 left-0 w-full flex justify-between px-0">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={(e) => { e.stopPropagation(); goToSlide(i); }}
              className="w-3 h-3 rounded-full transition-all duration-300 relative group/dot"
            >
              <div className={`absolute inset-0 rounded-full transition-all duration-300 ${i <= currentSlide ? `${theme.primary}/60 scale-75` : 'bg-white/10 scale-50 group-hover/dot:scale-100 group-hover/dot:bg-white/30'}`} />
              {i === currentSlide && <div className={`absolute -inset-0.5 ${theme.bg}/20 rounded-full blur-sm`} />}
              <div className={`absolute bottom-6 left-1/2 -translate-x-1/2 px-2 py-1 bg-black/80 backdrop-blur-md rounded text-[10px] font-mono ${theme.primary}/80 border border-white/10 opacity-0 group-hover/dot:opacity-100 transition-opacity pointer-events-none whitespace-nowrap`}>P.{i + 1}</div>
            </button>
          ))}
        </div>
      </div>

      <div className="absolute bottom-12 left-12 z-50">
        <button onClick={(e) => { e.stopPropagation(); prevAction(); }} className="group relative p-5 rounded-full bg-white/5 hover:bg-white/10 backdrop-blur-2xl border border-white/10 transition-all hover:scale-110 active:scale-95 shadow-2xl">
          <ChevronLeft size={36} className={`relative z-10 text-gray-400 group-hover:${theme.primary} transition-colors`} />
        </button>
      </div>

      <div className="absolute bottom-12 right-12 z-50">
        <button onClick={(e) => { e.stopPropagation(); nextAction(); }} className="group relative p-5 rounded-full bg-white/5 hover:bg-white/10 backdrop-blur-2xl border border-white/10 transition-all hover:scale-110 active:scale-95 shadow-2xl">
          <ChevronRight size={36} className={`relative z-10 text-gray-400 group-hover:${theme.primary} transition-colors`} />
        </button>
      </div>

      <div className={`absolute top-8 left-12 flex items-center gap-4 text-xs font-bold tracking-[0.4em] ${theme.primary}/60 uppercase`}>
        <div className={`w-12 h-[1px] ${theme.bg}/40`}></div>
        Acoustic Learning
      </div>
      <div className="absolute top-8 right-12 text-sm font-mono tracking-[0.3em] text-white/30">
        <span className={`${theme.primary}/60 font-black`}>{String(currentSlide + 1).padStart(2, '0')}</span> / {String(slides.length).padStart(2, '0')}
        <span className={`ml-4 text-[10px] ${theme.primary}/40 uppercase`}>Step {currentStep} / {slide.steps}</span>
      </div>
      <audio ref={audioRef} className="hidden" />
    </main>
  );
}
