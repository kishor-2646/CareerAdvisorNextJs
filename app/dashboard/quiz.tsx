"use client";
import React, { useState, useMemo, ReactNode } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';

type Interest = "science" | "humanities" | "general" | "commerce" | "arts" | "vocational" | null;

interface Question {
  question: string;
  options: string[];
  correctAnswerIndex: number;
  category: string;
}

interface UserInfo {
  name: string;
  phone: string;
  email: string;
}

// ===================== Quiz Data =====================
const interestQuizData = {
  science: [
    { question: "Do you enjoy solving complex problems with logical reasoning?", options: ["Yes", "Sometimes", "No"], correctAnswerIndex: 0, category: "Problem Solving" },
    { question: "Are you fascinated by how machines or gadgets work?", options: ["Yes", "Sometimes", "No"], correctAnswerIndex: 0, category: "Engineering Curiosity" },
    { question: "Do you like conducting experiments and observing results?", options: ["Yes", "Sometimes", "No"], correctAnswerIndex: 0, category: "Experimental Skills" },
    { question: "Would you enjoy designing software or applications?", options: ["Yes", "Sometimes", "No"], correctAnswerIndex: 0, category: "IT Skills" },
    { question: "Are you interested in mathematics and data analysis?", options: ["Yes", "Sometimes", "No"], correctAnswerIndex: 0, category: "Analytical Thinking" },
    { question: "Do you enjoy learning about robotics or AI?", options: ["Yes", "Sometimes", "No"], correctAnswerIndex: 0, category: "Future Tech" },
    { question: "Would you like a career in medical or healthcare research?", options: ["Yes", "Sometimes", "No"], correctAnswerIndex: 0, category: "Medical Science" },
    { question: "Are you curious about space, astronomy or astrophysics?", options: ["Yes", "Sometimes", "No"], correctAnswerIndex: 0, category: "Space Science" }
  ],
  humanities: [
    { question: "Do you enjoy reading about history or society?", options: ["Yes", "Sometimes", "No"], correctAnswerIndex: 0, category: "History & Society" },
    { question: "Are you interested in human behavior and psychology?", options: ["Yes", "Sometimes", "No"], correctAnswerIndex: 0, category: "Psychology" },
    { question: "Do you like writing, journalism, or content creation?", options: ["Yes", "Sometimes", "No"], correctAnswerIndex: 0, category: "Writing & Media" },
    { question: "Would you enjoy debating or discussing social issues?", options: ["Yes", "Sometimes", "No"], correctAnswerIndex: 0, category: "Social Awareness" },
    { question: "Are you curious about economics or financial policies?", options: ["Yes", "Sometimes", "No"], correctAnswerIndex: 0, category: "Economics" },
    { question: "Do you like working with NGOs or social work?", options: ["Yes", "Sometimes", "No"], correctAnswerIndex: 0, category: "Social Work" },
    { question: "Would you like a career in law or legal advisory?", options: ["Yes", "Sometimes", "No"], correctAnswerIndex: 0, category: "Law" }
  ],
  general: [
    { question: "What is the largest planet in our solar system?", options: ["Jupiter", "Saturn", "Earth"], correctAnswerIndex: 0, category: "Science" },
    { question: "Which is the longest river in the world?", options: ["Nile", "Amazon", "Yangtze"], correctAnswerIndex: 0, category: "Geography" },
    { question: "Who is known as the father of computers?", options: ["Charles Babbage", "Alan Turing", "Bill Gates"], correctAnswerIndex: 0, category: "Technology" },
    { question: "Which year did World War II end?", options: ["1945", "1939", "1918"], correctAnswerIndex: 0, category: "History" },
    { question: "What is the capital city of Japan?", options: ["Tokyo", "Kyoto", "Osaka"], correctAnswerIndex: 0, category: "Geography" },
    { question: "Which element has the chemical symbol 'O'?", options: ["Oxygen", "Gold", "Silver"], correctAnswerIndex: 0, category: "Science" },
    { question: "Who invented the telephone?", options: ["Alexander Graham Bell", "Thomas Edison", "Nikola Tesla"], correctAnswerIndex: 0, category: "Technology" },
    { question: "Which country hosted the 2016 Summer Olympics?", options: ["Brazil", "China", "UK"], correctAnswerIndex: 0, category: "Sports" },
    { question: "What is the national language of Egypt?", options: ["Arabic", "English", "French"], correctAnswerIndex: 0, category: "Culture" },
    { question: "Which planet is known as the Red Planet?", options: ["Mars", "Venus", "Mercury"], correctAnswerIndex: 0, category: "Science" }
  ],
  commerce: [
    { question: "Are you interested in finance and investment?", options: ["Yes", "Sometimes", "No"], correctAnswerIndex: 0, category: "Finance" },
    { question: "Do you enjoy managing projects or business operations?", options: ["Yes", "Sometimes", "No"], correctAnswerIndex: 0, category: "Business Management" },
    { question: "Would you like to become an entrepreneur or start a business?", options: ["Yes", "Sometimes", "No"], correctAnswerIndex: 0, category: "Entrepreneurship" },
    { question: "Do you enjoy marketing or analyzing customer behavior?", options: ["Yes", "Sometimes", "No"], correctAnswerIndex: 0, category: "Marketing" },
    { question: "Are you curious about accounting or auditing?", options: ["Yes", "Sometimes", "No"], correctAnswerIndex: 0, category: "Accounting" },
    { question: "Would you enjoy working in hospitality or tourism management?", options: ["Yes", "Sometimes", "No"], correctAnswerIndex: 0, category: "Hospitality" },
    { question: "Do you like actuarial analysis or risk assessment?", options: ["Yes", "Sometimes", "No"], correctAnswerIndex: 0, category: "Actuarial Science" }
  ],
  arts: [
    { question: "Do you enjoy drawing, painting, or visual arts?", options: ["Yes", "Sometimes", "No"], correctAnswerIndex: 0, category: "Visual Arts" },
    { question: "Are you interested in fashion, graphic, or UI/UX design?", options: ["Yes", "Sometimes", "No"], correctAnswerIndex: 0, category: "Design" },
    { question: "Would you like to work in film, photography, or media production?", options: ["Yes", "Sometimes", "No"], correctAnswerIndex: 0, category: "Media & Film" },
    { question: "Do you enjoy acting, dancing, or performing arts?", options: ["Yes", "Sometimes", "No"], correctAnswerIndex: 0, category: "Performing Arts" },
    { question: "Are you curious about architecture or interior design?", options: ["Yes", "Sometimes", "No"], correctAnswerIndex: 0, category: "Architecture" },
    { question: "Do you like crafting, sculpting, or fine arts?", options: ["Yes", "Sometimes", "No"], correctAnswerIndex: 0, category: "Fine Arts" }
  ],
  vocational: [
    { question: "Do you like learning hands-on skills or trades?", options: ["Yes", "Sometimes", "No"], correctAnswerIndex: 0, category: "Hands-On Skills" },
    { question: "Are you interested in IT short courses like web development or digital marketing?", options: ["Yes", "Sometimes", "No"], correctAnswerIndex: 0, category: "IT Skills" },
    { question: "Do you enjoy cooking, baking, or hospitality services?", options: ["Yes", "Sometimes", "No"], correctAnswerIndex: 0, category: "Hospitality & Culinary" },
    { question: "Are you curious about beauty, wellness, or cosmetology?", options: ["Yes", "Sometimes", "No"], correctAnswerIndex: 0, category: "Beauty & Wellness" },
    { question: "Do you like working with medical equipment or paramedical work?", options: ["Yes", "Sometimes", "No"], correctAnswerIndex: 0, category: "Paramedical" },
    { question: "Are you interested in photography, videography, or sound engineering?", options: ["Yes", "Sometimes", "No"], correctAnswerIndex: 0, category: "Media & Entertainment" }
  ]
};

const allInterests = [
  { key: "science", title: "Science", desc: "Physics, Chemistry, Biology, Astronomy – Explore the world of STEM!" },
  { key: "humanities", title: "Humanities", desc: "History, Literature, Psychology, Law – Discover human culture and society." },
  { key: "general", title: "General Knowledge", desc: "A mix of topics from science, society, tech, and current affairs." },
  { key: "commerce", title: "Commerce & Management", desc: "Business, Finance, Marketing, Accounting – Build your corporate acumen." },
  { key: "arts", title: "Creative Arts & Design", desc: "Design, Music, Architecture, Performing Arts – Express your creativity!" },
  { key: "vocational", title: "Vocational & Skill-Based", desc: "Practical skills, trades, hospitality, IT & culinary – Learn by doing!" },
];

const renderIcon = (iconName: string, className: string = "w-12 h-12 object-contain"): ReactNode => {
  const icons: { [key: string]: ReactNode } = {
    science: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"
        fill="none" stroke="currentColor" strokeWidth="2"
        strokeLinecap="round" strokeLinejoin="round"
        className={className}>
        <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"></path>
      </svg>
    ),
    humanities: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"
        fill="none" stroke="currentColor" strokeWidth="2"
        strokeLinecap="round" strokeLinejoin="round"
        className={className}>
        <path d="M4 19.5A2.5 2.5 0 016.5 17H20v-7H6.5A2.5 2.5 0 014 9.5v5.5a2.5 2.5 0 012.5 2.5H20v-2.5"></path>
      </svg>
    ),
    general: (
      <svg
        xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"
        fill="none" stroke="currentColor" strokeWidth="2"
        strokeLinecap="round" strokeLinejoin="round"
        className={className}>
        <circle cx="12" cy="12" r="10"></circle>
        <line x1="12" y1="2" x2="12" y2="22"></line>
        <path d="M14.5 4.5l-9 15"></path>
        <path d="M9.5 4.5l9 15"></path>
      </svg>
    ),
    commerce: (
      <svg
        xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"
        fill="none" stroke="currentColor" strokeWidth="2"
        strokeLinecap="round" strokeLinejoin="round"
        className={className}>
        <rect x="1" y="4" width="22" height="16" rx="2" ry="2"></rect>
        <line x1="1" y1="10" x2="23" y2="10"></line>
      </svg>
    ),
    arts: (
      <svg
        xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"
        fill="none" stroke="currentColor" strokeWidth="2"
        strokeLinecap="round" strokeLinejoin="round"
        className={className}>
        <path d="M2 12s4-1 4-5S6 2 12 2s6 4 6 8-4 5-4 5"></path>
        <path d="M12 2l-1 10.5M12 2l-10 10l5 5"></path>
        <path d="M12 20.5l10-10.5"></path>
      </svg>
    ),
    vocational: (
      <svg
        xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"
        fill="none" stroke="currentColor" strokeWidth="2"
        strokeLinecap="round" strokeLinejoin="round"
        className={className}>
        <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
        <path d="M12 22V4"></path>
        <path d="M22 12H2"></path>
      </svg>
    ),
    "arrow-right": (
      <svg
        xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"
        fill="none" stroke="currentColor" strokeWidth="2"
        strokeLinecap="round" strokeLinejoin="round"
        className={`w-5 h-5 ml-2 ${className}`}>
        <line x1="5" y1="12" x2="19" y2="12"></line>
        <polyline points="12 5 19 12 12 19"></polyline>
      </svg>
    ),
    "arrow-left": (
      <svg
        xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"
        fill="none" stroke="currentColor" strokeWidth="2"
        strokeLinecap="round" strokeLinejoin="round"
        className={`w-5 h-5 mr-2 ${className}`}>
        <line x1="19" y1="12" x2="5" y2="12"></line>
        <polyline points="12 19 5 12 12 5"></polyline>
      </svg>
    ),
    "file-text": (
      <svg
        xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"
        fill="none" stroke="currentColor" strokeWidth="2"
        strokeLinecap="round" strokeLinejoin="round"
        className={`w-6 h-6 mr-2 text-indigo-600 ${className}`}>
        <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"></path>
        <polyline points="14 2 14 8 20 8"></polyline>
        <line x1="16" y1="13" x2="8" y2="13"></line>
        <line x1="16" y1="17" x2="8" y2="17"></line>
        <line x1="10" y1="21" x2="8" y2="21"></line>
      </svg>
    ),
    user: (
      <svg
        xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"
        fill="none" stroke="currentColor" strokeWidth="2"
        strokeLinecap="round" strokeLinejoin="round"
        className={`w-5 h-5 mr-2 text-indigo-500 ${className}`} >
        <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"></path>
        <circle cx="12" cy="7" r="4"></circle>
      </svg>
    ),
    phone: (
      <svg
        xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"
        fill="none" stroke="currentColor" strokeWidth="2"
        strokeLinecap="round" strokeLinejoin="round"
        className={`w-5 h-5 mr-2 text-indigo-500 ${className}`}
      >
        <path d="M22 16.92v3a2 2 0 01-2.18 2h-11.41a2 2 0 01-2.18-2v-3a2 2 0 01-2-2v-4a2 2 0 012-2h11.41a2 2 0 012.18 2v3a2 2 0 01-2 2z"></path>
      </svg>
    ),
    mail: (
      <svg
        xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"
        fill="none" stroke="currentColor" strokeWidth="2"
        strokeLinecap="round" strokeLinejoin="round"
        className={`w-5 h-5 mr-2 text-indigo-500 ${className}`}
      >
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
        <polyline points="22,6 12,13 2,6"></polyline>
      </svg>
    ),
    calendar: (
      <svg
        xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"
        fill="none" stroke="currentColor" strokeWidth="2"
        strokeLinecap="round" strokeLinejoin="round"
        className={`w-5 h-5 mr-2 text-indigo-500 ${className}`}
      >
        <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
        <line x1="16" y1="2" x2="16" y2="6"></line>
        <line x1="8" y1="2" x2="8" y2="6"></line>
        <line x1="3" y1="10" x2="21" y2="10"></line>
      </svg>
    ),
    "check-circle": (
      <svg
        xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"
        fill="none" stroke="currentColor"
        strokeWidth="2" strokeLinecap="round"
        className={`w-5 h-5 mr-3 text-green-500 ${className}`}
      >
        <path d="M22 11.08V12a10 10 0 11-5.93-8.62"></path>
        <polyline points="22 4 12 14.01 9 11.01"></polyline>
      </svg>
    ),
    "alert-circle": (
      <svg
        xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"
        fill="none" stroke="currentColor" strokeWidth="2"
        strokeLinecap="round" strokeLinejoin="round"
        className={`w-5 h-5 mr-3 text-red-500 ${className}`}
      >
        <circle cx="12" cy="12" r="10"></circle>
        <line x1="12" y1="8" x2="12" y2="12"></line>
        <line x1="12" y1="16" x2="12.01" y2="16"></line>
      </svg>
    ),
    download: (
      <svg
        xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"
        fill="none" stroke="currentColor" strokeWidth="2"
        strokeLinecap="round" strokeLinejoin="round"
        className={`w-5 h-5 mr-2 ${className}`}
      >
        <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"></path>
        <polyline points="7 10 12 15 17 10"></polyline>
        <line x1="12" y1="15" x2="12" y2="3"></line>
      </svg>
    ),
    "refresh-cw": (
      <svg
        xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"
        fill="none" stroke="currentColor" strokeWidth="2"
        strokeLinecap="round" strokeLinejoin="round"
        className={`w-5 h-5 mr-2 ${className}`}
      >
        <path d="M23 4v6h-6"></path>
        <path d="M20.49 15a9 9 0 11-2.12-9.36L23 10"></path>
      </svg>
    ),
    "book-open": (
      <svg
        xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"
        fill="none" stroke="currentColor" strokeWidth="2"
        strokeLinecap="round" strokeLinejoin="round"
        className={`w-6 h-6 mr-2 text-indigo-600 ${className}`}
      >
        <path d="M2 3h6a4 4 0 014 4v14a3 3 0 00-3-3H2z"></path>
        <path d="M22 3h-6a4 4 0 00-4 4v14a3 3 0 013-3h7z"></path>
      </svg>
    ),
     "check": (
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <polyline points="20 6 9 17 4 12"></polyline>
      </svg>
    )
  };

  return icons[iconName] || null;
};

export default function QuizApp() {
  const [step, setStep] = useState<"interest" | "intro" | "quiz" | "results">("interest");
  const [interest, setInterest] = useState<Interest>(null);
  const [userInfo, setUserInfo] = useState<UserInfo>({ name: "", phone: "", email: "" });
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState<number[]>([]);
  const [isKnowledgeQuiz, setIsKnowledgeQuiz] = useState(false);
  const [quizQuestions, setQuizQuestions] = useState<Question[]>([]);

  useMemo(() => {
    if (interest) {
      if (interest === "general") {
        setIsKnowledgeQuiz(true);
        setQuizQuestions(interestQuizData.general);
      } else {
        setIsKnowledgeQuiz(false);
        setQuizQuestions(interestQuizData[interest] || []);
      }
    }
  }, [interest]);

  const { score, performanceData, categoryData, strengths, weaknesses } = useMemo(() => {
    if (!quizQuestions.length) return { score: 0, performanceData: [], categoryData: [], strengths: [], weaknesses: [] };

    let calculatedScore = 0;
    const calculatedCategoryScores: { [key: string]: { correct: number; total: number } } = {};
    const calculatedStrengths: string[] = [];
    const calculatedWeaknesses: string[] = [];

    quizQuestions.forEach((q, index) => {
      const category = q.category;
      if (!calculatedCategoryScores[category]) {
        calculatedCategoryScores[category] = { correct: 0, total: 0 };
      }
      calculatedCategoryScores[category].total++;

      if (isKnowledgeQuiz) {
        if (userAnswers[index] === q.correctAnswerIndex) {
          calculatedScore++;
          calculatedCategoryScores[category].correct++;
        }
      } else {
        if (userAnswers[index] === 0) { // 'Yes' is the positive answer
          calculatedScore++; // In interest quiz, score is number of 'Yes'
          calculatedCategoryScores[category].correct++;
        }
      }
    });

    const categoryBreakdown = Object.keys(calculatedCategoryScores).map(cat => ({
      category: cat,
      correct: calculatedCategoryScores[cat].correct,
      incorrect: calculatedCategoryScores[cat].total - calculatedCategoryScores[cat].correct,
      total: calculatedCategoryScores[cat].total
    }));

    if (isKnowledgeQuiz) {
      const totalIncorrect = quizQuestions.length - calculatedScore;
      const calculatedPerformanceData = [
        { name: "Correct", value: calculatedScore, color: '#34d399' },
        { name: "Incorrect", value: totalIncorrect, color: '#f87171' },
      ];
      Object.keys(calculatedCategoryScores).forEach(cat => {
        const pct = (calculatedCategoryScores[cat].correct / calculatedCategoryScores[cat].total) * 100;
        if (pct >= 75) calculatedStrengths.push(cat);
        else if (pct < 50) calculatedWeaknesses.push(cat);
      });
      return { score: calculatedScore, performanceData: calculatedPerformanceData, categoryData: categoryBreakdown, strengths: calculatedStrengths, weaknesses: calculatedWeaknesses };
    } else {
      const totalYes = calculatedScore;
      const totalNoMaybe = quizQuestions.length - totalYes;
      const calculatedPerformanceData = [
        { name: "Yes", value: totalYes, color: '#34d399' },
        { name: "No/Sometimes", value: totalNoMaybe, color: '#fbbf24' },
      ];

      const interestScores = Object.keys(calculatedCategoryScores).map(cat => ({
        name: cat,
        value: calculatedCategoryScores[cat].correct
      }));
      interestScores.sort((a, b) => b.value - a.value);

      const topInterests = interestScores.filter(s => s.value > 0);
      const needsImprovement = interestScores.filter(s => s.value === 0);

      return { score: totalYes, performanceData: calculatedPerformanceData, categoryData: categoryBreakdown, strengths: topInterests.map(t => t.name), weaknesses: needsImprovement.map(n => n.name) };
    }
  }, [userAnswers, quizQuestions, isKnowledgeQuiz]);

  const selectInterest = (choice: Interest) => {
    setInterest(choice);
    setStep("intro");
  };

  const startQuiz = () => {
    if (userInfo.name && userInfo.email) {
      setStep("quiz");
    } else {
      console.error("Please fill out your name and email to start the quiz.");
    }
  };

  const finishQuiz = () => {
    setStep("results");
  };

  const restartQuiz = () => {
    setUserInfo({ name: "", phone: "", email: "" });
    setInterest(null);
    setCurrentQuestionIndex(0);
    setUserAnswers([]);
    setQuizQuestions([]);
    setStep("interest");
  };

  const handleAnswer = (answerIndex: number) => {
    const newAnswers = [...userAnswers];
    newAnswers[currentQuestionIndex] = answerIndex;
    setUserAnswers(newAnswers);
  };

  const nextQuestion = () => {
    if (userAnswers[currentQuestionIndex] === undefined) {
      console.log("Please select an answer to continue.");
      return;
    }
    if (currentQuestionIndex < quizQuestions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      finishQuiz();
    }
  };

  const prevQuestion = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    }
  };

  const downloadReport = () => {
    const reportTitle = isKnowledgeQuiz ? "Knowledge Quiz Report" : "Interest Profile Report";
    let reportText = `${reportTitle}\n\nName: ${userInfo.name || "N/A"}\nEmail: ${userInfo.email || "N/A"}\nPhone: ${userInfo.phone || "N/A"}\nDate: ${new Date().toLocaleDateString()}\n\n`;

    if (isKnowledgeQuiz) {
        reportText += `Total Score: ${score} out of ${quizQuestions.length}\n\n`;
        reportText += `Performance Breakdown:\n`;
        reportText += categoryData.map(d => `${d.category}: Correct - ${d.correct}, Incorrect - ${d.incorrect}`).join('\n');
        reportText += `\n\nStrengths:\n${strengths.length > 0 ? strengths.join('\n') : "No particular strengths identified."}`;
        reportText += `\n\nWeaknesses:\n${weaknesses.length > 0 ? weaknesses.join('\n') : "No major weaknesses identified."}`;
    } else {
        reportText += `Interest Profile for: ${allInterests.find(i => i.key === interest)?.title}\n\n`;
        reportText += `Top Interests:\n`;
        reportText += strengths.map(s => `  - ${s}`).join('\n');
        if (strengths.length === 0) reportText += "  - No major interests identified based on your 'Yes' answers.";
    }

    reportText += `\n\nQuestion Review:\n`;
    quizQuestions.forEach((q, index) => {
        const userAnswerText = q.options[userAnswers[index]] || "No Answer";
        const isCorrect = isKnowledgeQuiz ? userAnswers[index] === q.correctAnswerIndex : userAnswers[index] === 0;
        const resultText = isKnowledgeQuiz ? (isCorrect ? "Correct" : "Incorrect") : (isCorrect ? "Yes" : "No/Sometimes");
        reportText += `\nQ${index + 1}: ${q.question}\nYour Answer: ${userAnswerText} (${resultText})\n`;
        if (isKnowledgeQuiz) {
            reportText += `Correct Answer: ${q.options[q.correctAnswerIndex]}\n`;
        }
    });
    
    const element = document.createElement("a");
    const file = new Blob([reportText], { type: 'text/plain' });
    element.href = URL.createObjectURL(file);
    element.download = `Quiz_Report_${userInfo.name.replace(/\s+/g, '_') || "Anonymous"}.txt`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };


  const currentQuestion = quizQuestions[currentQuestionIndex];
  const progressPercentage = quizQuestions.length > 0 ? ((currentQuestionIndex + 1) / quizQuestions.length) * 100 : 0;
  const totalQuestions = quizQuestions.length;
  const overallPercentage = totalQuestions > 0 ? Math.round((score / totalQuestions) * 100) : 0;

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-800 antialiased">
        <div className="bg-gradient-to-br from-indigo-50 to-blue-100 py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* ================= Interest Page ================= */}
                {step === "interest" && (
                <div id="interest-page" className="text-center mb-12">
                    <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-800 mb-4">Discover Your Path</h1>
                    <p className="text-lg text-gray-600 mb-12 max-w-2xl mx-auto">
                    Choose a category to start your personalized knowledge & interest check.
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
                    {allInterests.map(({ key, title, desc }) => (
                        <div
                        key={key}
                        onClick={() => selectInterest(key as Interest)}
                        className="interest-card bg-white p-6 sm:p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer border-4 border-transparent hover:border-indigo-500 transform hover:-translate-y-2"
                        >
                        <div className="bg-indigo-100 p-4 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-5">
                            {renderIcon(key, "w-12 h-12 text-indigo-600")}
                        </div>
                        <h3 className="text-xl font-bold text-gray-900 mb-2">{title}</h3>
                        <p className="text-gray-500 text-sm sm:text-base">{desc}</p>
                        </div>
                    ))}
                    </div>
                </div>
                )}

                {/* ================= Quiz Intro ================= */}
                {step === "intro" && (
                <div id="intro" className="text-center mb-12 max-w-2xl mx-auto">
                    <h1 className="text-4xl font-extrabold text-gray-800 mb-4">
                    {interest === "general" ? "General Knowledge Quiz" : `${allInterests.find(i => i.key === interest)?.title} Quiz`}
                    </h1>
                    <p className="text-lg text-gray-600 mb-8">
                    You're about to start a {quizQuestions.length}-question quiz. Let's get started!
                    </p>
                    <div className="bg-white p-8 rounded-2xl shadow-xl border-t-4 border-indigo-500 text-left">
                        <div className="relative mb-6">
                            <span className="absolute inset-y-0 left-0 flex items-center pl-3">{renderIcon("user", "w-5 h-5 text-gray-400")}</span>
                            <input
                                type="text"
                                value={userInfo.name}
                                onChange={(e) => setUserInfo({ ...userInfo, name: e.target.value })}
                                className="w-full pl-10 p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                placeholder="Your Name"
                                required
                            />
                        </div>
                         <div className="relative mb-6">
                            <span className="absolute inset-y-0 left-0 flex items-center pl-3">{renderIcon("phone", "w-5 h-5 text-gray-400")}</span>
                            <input
                                type="tel"
                                value={userInfo.phone}
                                onChange={(e) => setUserInfo({ ...userInfo, phone: e.target.value })}
                                className="w-full pl-10 p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                placeholder="Phone Number"
                            />
                        </div>
                        <div className="relative mb-6">
                           <span className="absolute inset-y-0 left-0 flex items-center pl-3">{renderIcon("mail", "w-5 h-5 text-gray-400")}</span>
                            <input
                                type="email"
                                value={userInfo.email}
                                onChange={(e) => setUserInfo({ ...userInfo, email: e.target.value })}
                                className="w-full pl-10 p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                placeholder="Email Address"
                                required
                            />
                        </div>
                        <button
                            onClick={startQuiz}
                            disabled={!userInfo.name || !userInfo.email}
                            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-4 px-8 rounded-lg transition duration-300 transform hover:scale-105 inline-flex items-center justify-center disabled:bg-gray-400 disabled:transform-none disabled:cursor-not-allowed shadow-lg hover:shadow-indigo-400/50"
                        >
                            Start Quiz {renderIcon("arrow-right", "")}
                        </button>
                    </div>
                </div>
                )}

                {/* ================= Quiz Page ================= */}
                {step === "quiz" && (
                <div id="quiz-page" className="quiz-container max-w-2xl mx-auto transition-all duration-300">
                    <div className="bg-white p-8 rounded-2xl shadow-2xl">
                    <div className="mb-6">
                         <div className="flex justify-between items-center mb-2">
                             <span className="text-gray-600 font-medium text-sm">
                                Question <span className="font-bold text-gray-800">{currentQuestionIndex + 1}</span> of {quizQuestions.length}
                            </span>
                            <span className="text-indigo-600 font-semibold text-sm">{Math.round(progressPercentage)}%</span>
                         </div>
                        <div className="w-full bg-gray-200 rounded-full h-2.5">
                            <div className="bg-gradient-to-r from-indigo-500 to-blue-500 h-2.5 rounded-full transition-all duration-500" style={{ width: `${progressPercentage}%` }}></div>
                        </div>
                    </div>
                    
                    <div id="question-container" className=" p-6 rounded-xl mb-6">
                        <p className="text-xl font-bold text-gray-900 mb-6 text-center">{currentQuestion?.question}</p>
                        <div className="space-y-4">
                        {currentQuestion?.options.map((option, index) => {
                            const isSelected = userAnswers[currentQuestionIndex] === index;
                            return (
                                <button
                                key={index}
                                onClick={() => handleAnswer(index)}
                                className={`w-full flex items-center text-left p-4 rounded-lg border-2 transition-all duration-200 text-lg
                                    ${isSelected
                                    ? "bg-indigo-500 border-indigo-500 text-white font-bold shadow-lg"
                                    : "bg-white border-gray-200 text-gray-800 hover:bg-indigo-50 hover:border-indigo-400"
                                    }`}
                                >
                                <span className={`mr-4 w-6 h-6 rounded-md flex-shrink-0 flex items-center justify-center border-2 ${isSelected ? 'border-indigo-300 bg-white' : 'border-gray-300'}`}>
                                    {isSelected && renderIcon("check", "w-4 h-4 text-indigo-500")}
                                </span>
                                {option}
                                </button>
                            )
                        })}
                        </div>
                    </div>

                    <div className="flex justify-between items-center mt-8">
                        <button
                        onClick={prevQuestion}
                        disabled={currentQuestionIndex === 0}
                        className="bg-gray-200 hover:bg-gray-300 text-gray-800 font-bold py-3 px-6 rounded-lg transition duration-300 disabled:opacity-50 disabled:cursor-not-allowed inline-flex items-center"
                        >
                        {renderIcon("arrow-left", "")} Previous
                        </button>
                        <button
                        onClick={nextQuestion}
                        disabled={userAnswers[currentQuestionIndex] === undefined}
                        className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-6 rounded-lg transition duration-300 inline-flex items-center ml-auto disabled:bg-gray-400 disabled:transform-none disabled:cursor-not-allowed shadow-lg hover:shadow-indigo-400/50"
                        >
                        {currentQuestionIndex < quizQuestions.length - 1 ? "Next" : "Finish Quiz"} {renderIcon("arrow-right", "")}
                        </button>
                    </div>
                    </div>
                </div>
                )}

                {/* ================= Results Page ================= */}
                {step === "results" && (
                <div id="results" className="max-w-5xl mx-auto">
                    <div className="text-center mb-12">
                    <h2 className="text-5xl font-extrabold text-gray-800 mb-4">Quiz Results</h2>
                    <p className="text-xl text-gray-600">Here's your performance breakdown, {userInfo.name}.</p>
                    </div>

                    <div className="bg-white p-8 rounded-3xl shadow-2xl mb-8 border-t-8 border-indigo-500">
                         <div className="flex flex-col md:flex-row items-center justify-between gap-8">
                            <div className="text-center md:text-left">
                                <h3 className="text-3xl font-bold text-gray-800 mb-2">
                                    {isKnowledgeQuiz ? "Final Score" : "Interest Profile"}
                                </h3>
                                <p className="text-lg text-gray-500 mb-4">A summary of your performance.</p>
                                <div className="flex items-center justify-center md:justify-start gap-2 text-6xl font-extrabold text-indigo-600">
                                    {score}
                                    <span className="text-3xl text-gray-400 font-medium">/ {quizQuestions.length}</span>
                                </div>
                                <p className="mt-2 font-medium text-gray-700">{isKnowledgeQuiz ? 'Correct Answers' : 'Positive Interests'}</p>
                            </div>
                            <div className="w-full md:w-auto flex flex-col sm:flex-row gap-4">
                                <button onClick={downloadReport} className="bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-6 rounded-lg transition-transform duration-300 inline-flex items-center justify-center shadow-lg hover:shadow-green-400/50">
                                    {renderIcon("download", "")} Download Report
                                </button>
                                <button onClick={restartQuiz} className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-6 rounded-lg transition-transform duration-300 inline-flex items-center justify-center shadow-lg hover:shadow-indigo-400/50">
                                    {renderIcon("refresh-cw", "")} Take Again
                                </button>
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 mb-12">
                        <div className="lg:col-span-2 bg-white p-6 rounded-2xl shadow-xl">
                            <h3 className="text-xl font-bold text-gray-800 mb-4">Score Summary</h3>
                            <div className="h-64 flex items-center justify-center">
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                <Pie
                                    data={performanceData}
                                    dataKey="value"
                                    nameKey="name"
                                    cx="50%"
                                    cy="50%"
                                    outerRadius={90}
                                    innerRadius={70}
                                    fill="#8884d8"
                                    paddingAngle={5}
                                    cornerRadius={8}
                                >
                                    {performanceData.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={entry.color} />
                                    ))}
                                </Pie>
                                <Tooltip />
                                <Legend iconType="circle" verticalAlign="bottom" height={40} formatter={(value) => <span className="text-gray-600 font-medium">{value}</span>} />
                                </PieChart>
                            </ResponsiveContainer>
                            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                                <span className="text-4xl font-extrabold text-gray-800">{overallPercentage}%</span>
                                <span className="text-sm text-gray-500 font-semibold">{isKnowledgeQuiz ? 'Accuracy' : 'Match'}</span>
                            </div>
                            </div>
                        </div>

                        <div className="lg:col-span-3 bg-white p-6 rounded-2xl shadow-xl">
                            <h3 className="text-xl font-bold text-gray-800 mb-4">Category Performance</h3>
                            <div className="h-64 flex items-center justify-center">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={categoryData} barSize={30} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                                <XAxis dataKey="category" tick={{fontSize: 12}} />
                                <YAxis />
                                <Tooltip cursor={{fill: 'rgba(238, 242, 255, 0.6)'}} />
                                <Legend iconType='circle' />
                                <Bar dataKey="correct" stackId="a" fill="#4f46e5" name={isKnowledgeQuiz ? "Correct" : "Yes"} radius={[8, 8, 0, 0]} />
                                <Bar dataKey="incorrect" stackId="a" fill="#e0e7ff" name={isKnowledgeQuiz ? "Incorrect" : "No/Maybe"} radius={[8, 8, 0, 0]}/>
                                </BarChart>
                            </ResponsiveContainer>
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="bg-white p-6 rounded-2xl shadow-xl">
                            <h3 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
                                <span className="text-green-500 mr-3">{renderIcon("check-circle", "w-8 h-8")}</span>
                                Strong Areas
                            </h3>
                            <ul className="space-y-3 text-gray-700">
                                {strengths.length > 0 ? (
                                strengths.map((s, index) => <li key={index} className="flex items-center bg-green-50 p-3 rounded-lg"><span className="font-semibold">{s}</span></li>)
                                ) : (
                                <li className="bg-gray-100 p-3 rounded-lg">No particular strengths identified</li>
                                )}
                            </ul>
                        </div>
                        <div className="bg-white p-6 rounded-2xl shadow-xl">
                            <h3 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
                                <span className="text-red-500 mr-3">{renderIcon("alert-circle", "w-8 h-8")}</span>
                                Areas to Improve
                            </h3>
                            <ul className="space-y-3 text-gray-700">
                                {weaknesses.length > 0 ? (
                                weaknesses.map((w, index) => <li key={index} className="flex items-center bg-red-50 p-3 rounded-lg"><span className="font-semibold">{w}</span></li>)
                                ) : (
                                <li className="bg-gray-100 p-3 rounded-lg">No major weaknesses identified</li>
                                )}
                            </ul>
                        </div>
                    </div>
                </div>
                )}
            </div>
        </div>
    </div>
  );
}

