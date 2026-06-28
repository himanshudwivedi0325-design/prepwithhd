import { useState } from 'react';
import { hrData } from '../data/hr';

export default function HR() {
  const [expandedQA, setExpandedQA] = useState<Record<number, boolean>>({});

  const hrTips = [
    { emoji: "👔", title: "Dress Professionally", desc: "Wear clean, ironed formal attire. First impressions matter." },
    { emoji: "🗣️", title: "Speak Clearly", desc: "Maintain moderate pace, clarity, and confidence in your voice." },
    { emoji: "👀", title: "Maintain Eye Contact", desc: "Shows confidence and honesty. Don't stare, but engage naturally." },
    { emoji: "🤝", title: "Be Honest", desc: "Never lie about skills or experience. Integrity is valued above all." },
    { emoji: "📚", title: "Research the Company", desc: "Know their products, mission, and recent news before the interview." },
    { emoji: "⏰", title: "Be On Time", desc: "Arrive 10-15 min early for in-person or join virtual calls 5 min early." },
    { emoji: "💡", title: "Use STAR Method", desc: "Situation, Task, Action, Result — structure your answers clearly." },
    { emoji: "❤️", title: "Show Enthusiasm", desc: "Express genuine interest in the role and the company." },
  ];

  const commonMistakes = [
    "❌ Bad-mouthing previous employers or college",
    "❌ Speaking too much or rambling without a point",
    "❌ Not having any questions for the interviewer",
    "❌ Focusing only on salary and benefits",
    "❌ Giving memorized, robotic answers",
    "❌ Interrupting the interviewer",
    "❌ Lack of confidence / excessive nervousness",
    "❌ Not following up with a thank-you email",
  ];

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white">🎤 HR Interview Preparation</h1>

      {/* Tips Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {hrTips.map((tip, i) => (
          <div key={i} className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-sm border border-gray-100 dark:border-gray-700 hover:shadow-md transition-shadow">
            <div className="text-3xl mb-2">{tip.emoji}</div>
            <h3 className="font-semibold text-gray-900 dark:text-white text-sm">{tip.title}</h3>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{tip.desc}</p>
          </div>
        ))}
      </div>

      {/* Common Mistakes */}
      <div className="bg-red-50 dark:bg-red-900/10 rounded-xl p-5 border border-red-100 dark:border-red-800">
        <h2 className="text-lg font-semibold text-red-700 dark:text-red-400 mb-3">⚠️ Common Mistakes to Avoid</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {commonMistakes.map((m, i) => (
            <p key={i} className="text-sm text-red-600 dark:text-red-400">{m}</p>
          ))}
        </div>
      </div>

      {/* HR Questions & Answers */}
      <div className="space-y-3">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white">📋 Top HR Interview Questions</h2>
        {hrData.map((q, idx) => (
          <div key={idx} className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden">
            <button onClick={() => setExpandedQA(prev => ({ ...prev, [idx]: !prev[idx] }))}
              className="w-full p-5 text-left flex items-start justify-between gap-3 hover:bg-gray-50 dark:hover:bg-gray-750 transition-colors">
              <div className="flex-1">
                <span className="text-xs font-medium text-purple-600 dark:text-purple-400 bg-purple-50 dark:bg-purple-900/30 px-2 py-0.5 rounded-full">Q{idx + 1}</span>
                <p className="font-medium text-gray-900 dark:text-white mt-2">{q.question}</p>
              </div>
              <span className="text-gray-400 mt-1">{expandedQA[idx] ? '▲' : '▼'}</span>
            </button>
            {expandedQA[idx] && (
              <div className="px-5 pb-5 border-t border-gray-100 dark:border-gray-700 pt-3 space-y-3">
                <div>
                  <p className="text-xs font-semibold text-green-600 dark:text-green-400 uppercase mb-1">💬 Sample Answer</p>
                  <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">{q.sampleAnswer}</p>
                </div>
                <div>
                  <p className="text-xs font-semibold text-orange-600 dark:text-orange-400 uppercase mb-1">💡 Tips</p>
                  <p className="text-sm text-gray-600 dark:text-gray-300">{q.tips}</p>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
