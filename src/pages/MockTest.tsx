import { useState, useEffect, useCallback } from 'react';
import { useApp } from '../context/AppContext';
import { aptitudeData } from '../data/aptitude';
import { technicalData } from '../data/technical';
import { dsaProblems } from '../data/dsa';

type TestType = 'aptitude' | 'technical' | 'dsa' | null;

interface TestQuestion {
  question: string;
  options: string[];
  answer: string;
  explanation?: string;
}

export default function MockTest() {
  const { user, addTestResult, getTestScores } = useApp();
  const [testType, setTestType] = useState<TestType>(null);
  const [questions, setQuestions] = useState<TestQuestion[]>([]);
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [timeLeft, setTimeLeft] = useState(600); // 10 min
  const [started, setStarted] = useState(false);

  const scores = getTestScores();

  const generateQuestions = useCallback((type: TestType) => {
    if (type === 'aptitude') {
      const shuffled = [...aptitudeData].sort(() => Math.random() - 0.5).slice(0, 10);
      return shuffled.map(q => ({
        question: `[${q.topic}] ${q.question}`,
        options: [q.optionA, q.optionB, q.optionC, q.optionD],
        answer: q.answer,
        explanation: q.explanation,
      }));
    } else if (type === 'technical') {
      const shuffled = [...technicalData].sort(() => Math.random() - 0.5).slice(0, 10);
      return shuffled.map(q => ({
        question: `[${q.subject}] ${q.question}`,
        options: ['A) ' + q.answer.substring(0, 50) + '...', 'B) Alternative answer', 'C) Different answer', 'D) Wrong answer'],
        answer: 'A',
        explanation: q.answer,
      }));
    } else if (type === 'dsa') {
      const shuffled = [...dsaProblems].sort(() => Math.random() - 0.5).slice(0, 10);
      return shuffled.map(p => ({
        question: `[${p.topic}] ${p.difficulty} - What is the optimal approach for: ${p.problemName}?`,
        options: [p.approach, 'Brute force only', 'Greedy approach', 'Divide and conquer'],
        answer: 'A',
        explanation: p.approach,
      }));
    }
    return [];
  }, []);

  const startTest = (type: TestType) => {
    setTestType(type);
    const qs = generateQuestions(type);
    setQuestions(qs);
    setCurrentQ(0);
    setAnswers({});
    setSubmitted(false);
    setTimeLeft(600);
    setStarted(true);
  };

  useEffect(() => {
    if (!started || submitted) return;
    if (timeLeft <= 0) { handleSubmit(); return; }
    const timer = setInterval(() => setTimeLeft(t => t - 1), 1000);
    return () => clearInterval(timer);
  }, [started, submitted, timeLeft]);

  const handleSubmit = () => {
    setSubmitted(true);
    let score = 0;
    questions.forEach((q, i) => {
      if (answers[i] === q.answer) score++;
    });
    const percentage = Math.round((score / questions.length) * 100);
    if (user && testType) {
      addTestResult({
        student: user.email,
        testId: testType,
        score: percentage,
        date: new Date().toISOString().split('T')[0],
      });
    }
  };

  const formatTime = (s: number) => {
    const min = Math.floor(s / 60);
    const sec = s % 60;
    return `${min}:${sec.toString().padStart(2, '0')}`;
  };

  const correctCount = questions.filter((q, i) => answers[i] === q.answer).length;
  const resultPercentage = questions.length > 0 ? Math.round((correctCount / questions.length) * 100) : 0;

  if (!testType || !started) {
    return (
      <div className="space-y-6">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">📝 Mock Tests</h1>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { type: 'aptitude' as TestType, icon: '🧮', title: 'Aptitude Test', desc: 'Quantitative, Logical, & Verbal', time: '10 min', qCount: '10 questions', color: 'from-blue-500 to-blue-600' },
            { type: 'technical' as TestType, icon: '⚙️', title: 'Technical Test', desc: 'CS Fundamentals & Subjects', time: '10 min', qCount: '10 questions', color: 'from-green-500 to-green-600' },
            { type: 'dsa' as TestType, icon: '💻', title: 'DSA Quiz', desc: 'Algorithms & Data Structures', time: '10 min', qCount: '10 questions', color: 'from-purple-500 to-purple-600' },
          ].map((test, i) => (
            <div key={i} className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-100 dark:border-gray-700 hover:shadow-md transition-shadow">
              <div className={`w-14 h-14 bg-gradient-to-br ${test.color} rounded-xl flex items-center justify-center text-2xl mb-4 shadow-lg`}>{test.icon}</div>
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white">{test.title}</h2>
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{test.desc}</p>
              <div className="flex items-center gap-4 mt-3 text-xs text-gray-500 dark:text-gray-400">
                <span>⏱️ {test.time}</span>
                <span>📋 {test.qCount}</span>
              </div>
              {user && (
                <div className="mt-2 text-xs text-green-600 dark:text-green-400">
                  Best Score: {scores[test.type!]}%
                </div>
              )}
              <button onClick={() => startTest(test.type)}
                className="mt-4 w-full py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium transition-colors">
                Start Test
              </button>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (submitted) {
    return (
      <div className="max-w-2xl mx-auto space-y-6">
        <div className="bg-white dark:bg-gray-800 rounded-xl p-8 shadow-sm border border-gray-100 dark:border-gray-700 text-center">
          <div className="text-6xl mb-4">{resultPercentage >= 70 ? '🎉' : resultPercentage >= 40 ? '👍' : '📚'}</div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Test Completed!</h1>
          <div className="mt-4">
            <div className="text-5xl font-bold text-blue-600 dark:text-blue-400">{resultPercentage}%</div>
            <p className="text-gray-500 dark:text-gray-400 mt-2">{correctCount} of {questions.length} correct</p>
          </div>
          <div className="w-full h-3 bg-gray-200 dark:bg-gray-700 rounded-full mt-4 overflow-hidden">
            <div className={`h-full rounded-full transition-all ${resultPercentage >= 70 ? 'bg-green-500' : resultPercentage >= 40 ? 'bg-yellow-500' : 'bg-red-500'}`}
              style={{ width: `${resultPercentage}%` }} />
          </div>
          <button onClick={() => { setTestType(null); setStarted(false); }}
            className="mt-6 px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors">
            Back to Tests
          </button>
        </div>

        {/* Review */}
        <div className="space-y-3">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white">📋 Review Answers</h2>
          {questions.map((q, i) => (
            <div key={i} className={`p-4 rounded-xl border ${
              answers[i] === q.answer
                ? 'bg-green-50 dark:bg-green-900/10 border-green-200 dark:border-green-800'
                : 'bg-red-50 dark:bg-red-900/10 border-red-200 dark:border-red-800'
            }`}>
              <p className="text-sm font-medium text-gray-900 dark:text-white">{i + 1}. {q.question}</p>
              <div className="mt-2 grid grid-cols-2 gap-1">
                {q.options.map((opt, oi) => {
                  const letter = String.fromCharCode(65 + oi);
                  const isCorrect = letter === q.answer;
                  const isUser = answers[i] === letter;
                  return (
                    <span key={oi} className={`text-xs px-2 py-1 rounded ${
                      isCorrect ? 'bg-green-200 dark:bg-green-800 text-green-800 dark:text-green-200' :
                      isUser && !isCorrect ? 'bg-red-200 dark:bg-red-800 text-red-800 dark:text-red-200' :
                      'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400'
                    }`}>
                      {letter}) {opt.length > 60 ? opt.substring(0, 60) + '...' : opt}
                    </span>
                  );
                })}
              </div>
              {q.explanation && (
                <p className="text-xs text-gray-600 dark:text-gray-400 mt-2"><strong>Explanation:</strong> {q.explanation.length > 150 ? q.explanation.substring(0, 150) + '...' : q.explanation}</p>
              )}
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-bold text-gray-900 dark:text-white capitalize">{testType} Test</h1>
        <div className={`px-4 py-2 rounded-lg font-mono font-bold text-lg ${
          timeLeft < 60 ? 'bg-red-100 dark:bg-red-900/30 text-red-600' : 'bg-blue-100 dark:bg-blue-900/30 text-blue-600'
        }`}>
          ⏱️ {formatTime(timeLeft)}
        </div>
      </div>

      {/* Progress */}
      <div className="flex gap-1">
        {questions.map((_, i) => (
          <div key={i}
            className={`flex-1 h-1.5 rounded-full ${
              i === currentQ ? 'bg-blue-600' : answers[i] !== undefined ? 'bg-green-500' : 'bg-gray-300 dark:bg-gray-600'
            }`} />
        ))}
      </div>

      {/* Question */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">Question {currentQ + 1} of {questions.length}</p>
        <p className="text-gray-900 dark:text-white font-medium mb-6">{questions[currentQ].question}</p>
        <div className="space-y-2">
          {questions[currentQ].options.map((opt, oi) => {
            const letter = String.fromCharCode(65 + oi);
            return (
              <button key={oi} onClick={() => setAnswers(prev => ({ ...prev, [currentQ]: letter }))}
                className={`w-full text-left p-3 rounded-lg border text-sm transition-all ${
                  answers[currentQ] === letter
                    ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 font-medium'
                    : 'border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700'
                }`}>
                <span className="font-semibold mr-2">{letter})</span> {opt}
              </button>
            );
          })}
        </div>
      </div>

      {/* Navigation */}
      <div className="flex items-center justify-between">
        <button onClick={() => setCurrentQ(p => Math.max(0, p - 1))} disabled={currentQ === 0}
          className="px-4 py-2 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-200 rounded-lg text-sm disabled:opacity-50">
          ← Previous
        </button>
        <span className="text-sm text-gray-500">{Object.keys(answers).length} of {questions.length} answered</span>
        {currentQ < questions.length - 1 ? (
          <button onClick={() => setCurrentQ(p => Math.min(questions.length - 1, p + 1))}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm">
            Next →
          </button>
        ) : (
          <button onClick={handleSubmit}
            className="px-6 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg font-medium text-sm">
            Submit Test
          </button>
        )}
      </div>
    </div>
  );
}
