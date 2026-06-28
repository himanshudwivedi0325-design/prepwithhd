import { useState } from 'react';
import { aptitudeTopics, aptitudeData } from '../data/aptitude';

const topicNotes: Record<string, { notes: string; formulas: string[]; tricks: string[] }> = {
  "Percentage": {
    notes: "Percentage means 'per hundred'. It's a way to express a number as a fraction of 100. Understanding percentages is crucial for data interpretation, profit/loss, and many other topics.",
    formulas: ["Percentage = (Value / Total) × 100", "Value = (Percentage / 100) × Total", "Percentage Change = (New - Old) / Old × 100", "Successive % change = a + b + (a×b)/100"],
    tricks: ["To find 10% of any number, just move decimal one place left", "x% of y = y% of x (commutative)", "Use fraction equivalents: 50%=1/2, 25%=1/4, 33.33%=1/3, 20%=1/5"]
  },
  "Profit & Loss": {
    notes: "Profit and Loss deals with transactions where goods are bought (Cost Price) and sold (Selling Price). The difference determines profit or loss, expressed as percentage of CP.",
    formulas: ["Profit = SP - CP", "Profit% = (Profit/CP) × 100", "Loss = CP - SP", "Loss% = (Loss/CP) × 100", "SP = CP × (1 + P%/100) or CP × (1 - L%/100)"],
    tricks: ["Always calculate percentage on CP (unless specified otherwise)", "MP (Marked Price) → Discount → SP", "Successive discounts: net discount = d1 + d2 - (d1×d2)/100"]
  },
  "Time & Work": {
    notes: "Time and Work problems deal with the rate of work done by individuals or groups. The key formula is: Work = Rate × Time.",
    formulas: ["Work Done = Rate × Time", "If A takes 'a' days, A's 1-day work = 1/a", "Combined work rate = sum of individual rates", "M1×D1×W2 = M2×D2×W1 (if work differs)"],
    tricks: ["Take LCM for total work to make calculations easier", "Efficiency ratio method: If A:B efficiency = 2:1, A takes 1/2 the time of B", "Pipes filling/emptying: Treat emptying as negative work"]
  },
  "Probability": {
    notes: "Probability measures the likelihood of an event occurring. It ranges from 0 (impossible) to 1 (certain).",
    formulas: ["P(Event) = Favorable Outcomes / Total Outcomes", "P(not E) = 1 - P(E)", "P(A or B) = P(A) + P(B) - P(A and B)", "P(A and B) = P(A) × P(B) for independent events"],
    tricks: ["Draw sample space for clarity", "Use complement rule for 'at least one' problems", "For dice, total outcomes = 6^n for n dice"]
  },
  "Number System": {
    notes: "Number Systems form the foundation of mathematics. It includes natural numbers, integers, rational numbers, prime numbers, divisibility, and more.",
    formulas: ["Divisibility tests for 2,3,4,5,6,8,9,10,11", "Even + Even = Even; Odd + Odd = Even; Even + Odd = Odd", "Product of n consecutive numbers divisible by n!"],
    tricks: ["For remainder with powers, find cycle (modular arithmetic)", "Use digit sum for quick divisibility check by 3 or 9", "Prime factorization for HCF/LCM"]
  },
  "Ratio": {
    notes: "Ratio compares two quantities of the same unit. Proportion states that two ratios are equal. These concepts are widely used in mixture, partnership, and distribution problems.",
    formulas: ["A:B = k means A = k × B (in proportion)", "If A:B = m:n, then A = m×k, B = n×k", "Mean proportional: If a:b = b:c, then b² = ac"],
    tricks: ["Convert all ratios to a common base for comparison", "Use alligation method for mixture problems", "Cross-multiplication for checking proportions"]
  },
  "Speed Distance Time": {
    notes: "Speed, Distance, and Time are fundamental concepts in physics and mathematics. The relationship is: Speed = Distance / Time.",
    formulas: ["Speed = Distance / Time", "Average Speed = Total Distance / Total Time", "Relative Speed (same direction) = S1 - S2", "Relative Speed (opposite) = S1 + S2", "km/h to m/s: multiply by 5/18"],
    tricks: ["Use ratio method when distance is constant (S1×T1 = S2×T2)", "For train problems, include train length in distance", "Boats: downstream speed = B+R, upstream = B-R"]
  },
};

export default function Aptitude() {
  const [selectedTopic, setSelectedTopic] = useState(aptitudeTopics[0]);
  const [showAnswers, setShowAnswers] = useState<Record<number, boolean>>({});
  const [searchTerm, setSearchTerm] = useState('');

  const filteredQuestions = aptitudeData
    .filter(q => q.topic === selectedTopic)
    .filter(q => !searchTerm || q.question.toLowerCase().includes(searchTerm.toLowerCase()));

  const toggleAnswer = (idx: number) => {
    setShowAnswers(prev => ({ ...prev, [idx]: !prev[idx] }));
  };

  const notes = topicNotes[selectedTopic];

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white">🧮 Aptitude Preparation</h1>

      {/* Topic Selection */}
      <div className="flex flex-wrap gap-2">
        {aptitudeTopics.map(t => (
          <button key={t} onClick={() => { setSelectedTopic(t); setShowAnswers({}); setSearchTerm(''); }}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              selectedTopic === t
                ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/25'
                : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 border border-gray-200 dark:border-gray-700'
            }`}>{t}</button>
        ))}
      </div>

      {/* Notes Section */}
      {notes && (
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">{selectedTopic} - Notes</h2>
          <p className="text-sm text-gray-600 dark:text-gray-300 mb-4">{notes.notes}</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <h3 className="text-sm font-semibold text-blue-600 dark:text-blue-400 mb-2">📐 Formulas</h3>
              <ul className="space-y-1">
                {notes.formulas.map((f, i) => (
                  <li key={i} className="text-sm text-gray-600 dark:text-gray-300 bg-blue-50 dark:bg-blue-900/20 px-3 py-1.5 rounded-lg font-mono">{f}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-orange-600 dark:text-orange-400 mb-2">💡 Tricks</h3>
              <ul className="space-y-1">
                {notes.tricks.map((t, i) => (
                  <li key={i} className="text-sm text-gray-600 dark:text-gray-300 bg-orange-50 dark:bg-orange-900/20 px-3 py-1.5 rounded-lg">{t}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* Search */}
      <input type="text" placeholder="🔍 Search questions in this topic..." value={searchTerm} onChange={e => setSearchTerm(e.target.value)}
        className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-sm focus:ring-2 focus:ring-blue-500 outline-none" />

      {/* Questions */}
      <div className="space-y-3">
        {filteredQuestions.map((q, idx) => (
          <div key={idx} className="bg-white dark:bg-gray-800 rounded-xl p-5 shadow-sm border border-gray-100 dark:border-gray-700 hover:shadow-md transition-shadow">
            <div className="flex justify-between items-start gap-4">
              <div className="flex-1">
                <span className="text-xs font-medium text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/30 px-2 py-0.5 rounded-full">Q{idx + 1}</span>
                <p className="font-medium text-gray-900 dark:text-white mt-2">{q.question}</p>
                <div className="grid grid-cols-2 gap-2 mt-3">
                  {[['A', q.optionA], ['B', q.optionB], ['C', q.optionC], ['D', q.optionD]].map(([letter, val]) => (
                    <div key={letter} className={`p-2 rounded-lg text-sm border ${
                      showAnswers[idx] && letter === q.answer
                        ? 'border-green-500 bg-green-50 dark:bg-green-900/30 text-green-700 dark:text-green-400 font-medium'
                        : 'border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300'
                    }`}>
                      <span className="font-semibold mr-1">{letter}.</span> {val}
                    </div>
                  ))}
                </div>
                {showAnswers[idx] && (
                  <div className="mt-3 p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg text-sm text-gray-700 dark:text-gray-300">
                    <strong>✅ Answer: Option {q.answer}</strong>
                    <p className="mt-1"><strong>Explanation:</strong> {q.explanation}</p>
                  </div>
                )}
              </div>
            </div>
            <button onClick={() => toggleAnswer(idx)}
              className="mt-3 text-sm font-medium text-blue-600 dark:text-blue-400 hover:underline">
              {showAnswers[idx] ? 'Hide Solution ▲' : 'Show Solution ▼'}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
