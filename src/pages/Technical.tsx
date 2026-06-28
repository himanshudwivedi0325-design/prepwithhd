import { useState } from 'react';
import { technicalSubjects, technicalData } from '../data/technical';

const subjectNotes: Record<string, { overview: string; keyConcepts: string[] }> = {
  "C Programming": { overview: "C is a procedural, general-purpose programming language. Known as the 'mother of all languages', it provides low-level memory access and is widely used in system programming.", keyConcepts: ["Pointers & Memory Management", "Structures & Unions", "File I/O", "Preprocessor Directives", "Dynamic Memory Allocation"] },
  "C++": { overview: "C++ extends C with object-oriented features. It supports classes, inheritance, polymorphism, and templates. Widely used in competitive programming, game dev, and systems.", keyConcepts: ["OOP (Classes, Inheritance, Polymorphism)", "Templates & STL", "Operator Overloading", "Virtual Functions", "Smart Pointers"] },
  "Java": { overview: "Java is a platform-independent, object-oriented language. 'Write Once, Run Anywhere'. Widely used in enterprise, Android, and web applications.", keyConcepts: ["JVM & Bytecode", "OOP Principles", "Collections Framework", "Multithreading", "Exception Handling"] },
  "Python": { overview: "Python is an interpreted, high-level language emphasizing readability. Popular for AI/ML, web dev, automation, and scripting.", keyConcepts: ["Duck Typing", "List/Dict Comprehensions", "Decorators & Generators", "GIL & Concurrency", "Virtual Environments"] },
  "DBMS": { overview: "Database Management Systems organize and manage structured data. Key to any application backend.", keyConcepts: ["Normalization (1NF to BCNF)", "ACID Properties", "Indexing & B+Trees", "SQL Queries", "Transactions & Concurrency"] },
  "OS": { overview: "Operating Systems manage hardware resources and provide services to applications. Core CS subject for interviews.", keyConcepts: ["Process vs Thread", "Deadlock & Prevention", "Memory Management (Paging)", "CPU Scheduling Algorithms", "File Systems"] },
  "CN": { overview: "Computer Networking deals with communication between computers. Essential for understanding the internet.", keyConcepts: ["OSI & TCP/IP Models", "HTTP/HTTPS, DNS, TCP/UDP", "IP Addressing & Subnetting", "Routing Algorithms", "Network Security Basics"] },
  "OOPs": { overview: "Object-Oriented Programming is a paradigm based on objects containing data and methods. Core to modern software development.", keyConcepts: ["Encapsulation & Abstraction", "Inheritance", "Polymorphism (Compile & Runtime)", "Interfaces & Abstract Classes", "SOLID Principles"] },
  "SQL": { overview: "Structured Query Language is used to interact with relational databases. Essential for any data-driven role.", keyConcepts: ["SELECT, INSERT, UPDATE, DELETE", "JOINs (INNER, LEFT, RIGHT, FULL)", "GROUP BY, HAVING, Aggregates", "Subqueries & CTEs", "Indexing & Performance"] },
  "Web Development": { overview: "Web Development covers building applications for the web - frontend (HTML/CSS/JS) and backend (server, database).", keyConcepts: ["HTML5, CSS3, JavaScript", "React/Angular/Vue", "Node.js, Express, Django", "REST APIs & GraphQL", "Authentication & Security"] },
};

export default function Technical() {
  const [selectedSubject, setSelectedSubject] = useState(technicalSubjects[0]);
  const [searchTerm, setSearchTerm] = useState('');
  const [expandedQA, setExpandedQA] = useState<Record<number, boolean>>({});

  const filtered = technicalData
    .filter(q => q.subject === selectedSubject)
    .filter(q => !searchTerm || q.question.toLowerCase().includes(searchTerm.toLowerCase()) || q.answer.toLowerCase().includes(searchTerm.toLowerCase()));

  const notes = subjectNotes[selectedSubject];

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white">⚙️ Technical Interview Preparation</h1>

      {/* Subject Selection */}
      <div className="flex flex-wrap gap-2">
        {technicalSubjects.map(s => (
          <button key={s} onClick={() => { setSelectedSubject(s); setExpandedQA({}); setSearchTerm(''); }}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              selectedSubject === s
                ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/25'
                : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 border border-gray-200 dark:border-gray-700'
            }`}>{s}</button>
        ))}
      </div>

      {/* Subject Overview */}
      {notes && (
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">{selectedSubject} - Overview</h2>
          <p className="text-sm text-gray-600 dark:text-gray-300 mb-3">{notes.overview}</p>
          <div className="flex flex-wrap gap-2">
            {notes.keyConcepts.map((c, i) => (
              <span key={i} className="px-3 py-1 bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-400 text-xs rounded-full font-medium">{c}</span>
            ))}
          </div>
        </div>
      )}

      {/* Search */}
      <input type="text" placeholder="🔍 Search questions and answers..." value={searchTerm} onChange={e => setSearchTerm(e.target.value)}
        className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-sm focus:ring-2 focus:ring-blue-500 outline-none" />

      {/* Q&A Cards */}
      <div className="space-y-3">
        {filtered.map((q, idx) => (
          <div key={idx} className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden">
            <button onClick={() => setExpandedQA(prev => ({ ...prev, [idx]: !prev[idx] }))}
              className="w-full p-5 text-left flex items-start justify-between gap-3 hover:bg-gray-50 dark:hover:bg-gray-750 transition-colors">
              <div className="flex-1">
                <span className="text-xs font-medium text-orange-600 dark:text-orange-400 bg-orange-50 dark:bg-orange-900/30 px-2 py-0.5 rounded-full">Q{idx + 1}</span>
                <p className="font-medium text-gray-900 dark:text-white mt-2">{q.question}</p>
              </div>
              <span className="text-gray-400 mt-1">{expandedQA[idx] ? '▲' : '▼'}</span>
            </button>
            {expandedQA[idx] && (
              <div className="px-5 pb-5 border-t border-gray-100 dark:border-gray-700 pt-3">
                <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">{q.answer}</p>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
