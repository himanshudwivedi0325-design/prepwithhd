import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { dsaTopics, dsaProblems } from '../data/dsa';

const difficultyColors: Record<string, string> = {
  Easy: 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400',
  Medium: 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400',
  Hard: 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400',
};

const dsaNotes: Record<string, { concept: string; syntax: string; complexity: string; examples: string }> = {
  "Arrays": { concept: "Arrays store elements of same type in contiguous memory. Access is O(1) using index.", syntax: "int arr[5] = {1,2,3,4,5}; // C++\narr = [1,2,3,4,5] # Python", complexity: "Access: O(1), Search: O(n), Insert: O(n), Delete: O(n)", examples: "Two Sum, Maximum Subarray, Merge Intervals" },
  "Strings": { concept: "Strings are sequences of characters. In most languages, strings are immutable.", syntax: "string s = \"hello\"; // C++\ns = \"hello\" # Python", complexity: "Access: O(1), Concatenation: O(n), Substring: O(n)", examples: "Valid Anagram, Palindrome, Pattern Matching" },
  "Linked List": { concept: "Linear data structure where elements (nodes) point to the next node. Dynamic size.", syntax: "struct Node { int data; Node* next; }; // C++\nclass Node: def __init__(self, val): self.val=val; self.next=None", complexity: "Access: O(n), Insert/Delete at head: O(1), Search: O(n)", examples: "Reverse LL, Cycle Detection, Merge Sorted" },
  "Stack": { concept: "LIFO (Last In First Out) data structure. Operations: push, pop, peek/top.", syntax: "stack<int> s; s.push(1); s.pop(); // C++\nstack = []; stack.append(1); stack.pop() # Python", complexity: "Push: O(1), Pop: O(1), Peek: O(1)", examples: "Valid Parentheses, Next Greater Element" },
  "Queue": { concept: "FIFO (First In First Out) data structure. Operations: enqueue, dequeue.", syntax: "queue<int> q; q.push(1); q.pop(); // C++\nfrom collections import deque; q = deque(); q.append(1); q.popleft()", complexity: "Enqueue: O(1), Dequeue: O(1)", examples: "BFS, Sliding Window, Queue using Stacks" },
  "Tree": { concept: "Hierarchical structure with root and child nodes. Binary tree has max 2 children per node.", syntax: "struct TreeNode { int val; TreeNode *left, *right; };", complexity: "Traversal: O(n), BST operations: O(h) avg, O(n) worst", examples: "Max Depth, Validate BST, LCA" },
  "Graph": { concept: "Set of vertices connected by edges. Can be directed/undirected, weighted/unweighted.", syntax: "Adjacency List: vector<int> adj[n]; // C++\nAdjacency Matrix: int graph[n][n];", complexity: "BFS/DFS: O(V+E), Dijkstra: O((V+E)logV)", examples: "Number of Islands, Course Schedule" },
  "Heap": { concept: "Complete binary tree. Min-heap: parent ≤ children. Max-heap: parent ≥ children.", syntax: "priority_queue<int> maxHeap; // C++\nimport heapq; heapq.heapify(arr) # Python (min-heap)", complexity: "Insert: O(log n), Extract Min/Max: O(log n), Peek: O(1)", examples: "Kth Largest, Top K Frequent" },
  "Recursion": { concept: "Function calls itself. Needs base case to terminate. Powerful for tree/graph problems.", syntax: "int fact(int n) { if(n<=1) return 1; return n*fact(n-1); }", complexity: "Time: depends on recurrence. Space: O(depth) for call stack", examples: "Subsets, Permutations, Tower of Hanoi" },
  "Dynamic Programming": { concept: "Break problem into overlapping subproblems. Store results to avoid recomputation (memoization/tabulation).", syntax: "dp[i] = optimal(dp[i-1], dp[i-2], ...); // Tabulation (bottom-up)", complexity: "Usually O(n) or O(n²) depending on state transitions", examples: "Climbing Stairs, LIS, Knapsack, Edit Distance" },
  "Greedy": { concept: "Make locally optimal choice at each step hoping for global optimum. Works when problem has greedy-choice property.", syntax: "sort by some criteria, then iterate making greedy choices", complexity: "Usually O(n log n) due to sorting", examples: "Jump Game, Minimum Platforms, Activity Selection" },
  "Binary Search": { concept: "Divide and conquer on sorted data. Eliminate half the search space each iteration.", syntax: "while(l <= r) { int mid = l+(r-l)/2; if(arr[mid]==x) return mid; else if(arr[mid]<x) l=mid+1; else r=mid-1; }", complexity: "O(log n)", examples: "Search in Rotated Array, Find First & Last Position" },
  "Sliding Window": { concept: "Maintain a window of elements satisfying certain constraints. Slide window to explore all possibilities.", syntax: "int l=0; for(int r=0; r<n; r++) { add(arr[r]); while(invalid()) remove(arr[l++]); update(ans); }", complexity: "O(n) as each element is added/removed at most once", examples: "Longest Substring Without Repeating, Minimum Window Substring" },
};

export default function DSA() {
  const { user, progress, updateProgress, getDSAProgress } = useApp();
  const [selectedTopic, setSelectedTopic] = useState(dsaTopics[0]);
  const [difficultyFilter, setDifficultyFilter] = useState<string>('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [expandedProblem, setExpandedProblem] = useState<string | null>(null);

  const filtered = dsaProblems
    .filter(p => p.topic === selectedTopic)
    .filter(p => difficultyFilter === 'All' || p.difficulty === difficultyFilter)
    .filter(p => !searchTerm || p.problemName.toLowerCase().includes(searchTerm.toLowerCase()));

  const getStatus = (problemId: string): 'Completed' | 'Revision Needed' | 'Pending' => {
    const p = progress.find(pr => pr.studentId === user?.email && pr.problemId === problemId);
    return p?.status || 'Pending';
  };

  const statusColors: Record<string, string> = {
    Completed: 'bg-green-500',
    'Revision Needed': 'bg-yellow-500',
    Pending: 'bg-gray-300 dark:bg-gray-600',
  };

  const progressData = getDSAProgress();
  const notes = dsaNotes[selectedTopic];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">💻 DSA Tracker</h1>
        {user && (
          <div className="flex items-center gap-3 bg-white dark:bg-gray-800 rounded-xl px-4 py-2 shadow-sm">
            <div className="text-sm text-gray-600 dark:text-gray-300">
              <span className="font-semibold text-green-600">{progressData.completed}</span>/{progressData.total} completed
            </div>
            <div className="w-32 h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
              <div className="h-full bg-green-500 rounded-full transition-all" style={{ width: `${progressData.percentage}%` }} />
            </div>
            <span className="text-sm font-bold text-gray-900 dark:text-white">{progressData.percentage}%</span>
          </div>
        )}
      </div>

      {/* Topic Selection */}
      <div className="flex flex-wrap gap-2">
        {dsaTopics.map(t => (
          <button key={t} onClick={() => { setSelectedTopic(t); setExpandedProblem(null); setSearchTerm(''); }}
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
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">{selectedTopic} - Concept Notes</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <p className="text-sm text-gray-600 dark:text-gray-300"><strong>📖 Concept:</strong> {notes.concept}</p>
              <p className="text-sm text-gray-600 dark:text-gray-300"><strong>⚡ Complexity:</strong> {notes.complexity}</p>
            </div>
            <div className="space-y-2">
              <div className="bg-gray-50 dark:bg-gray-700 p-3 rounded-lg font-mono text-xs text-gray-700 dark:text-gray-300">
                <strong>Syntax:</strong><pre className="mt-1 whitespace-pre-wrap">{notes.syntax}</pre>
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-300"><strong>📝 Key Examples:</strong> {notes.examples}</p>
            </div>
          </div>
        </div>
      )}

      {/* Filters */}
      <div className="flex gap-3">
        <input type="text" placeholder="🔍 Search problems..." value={searchTerm} onChange={e => setSearchTerm(e.target.value)}
          className="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-sm focus:ring-2 focus:ring-blue-500 outline-none" />
        <select value={difficultyFilter} onChange={e => setDifficultyFilter(e.target.value)}
          className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-sm">
          <option value="All">All Difficulties</option>
          <option value="Easy">Easy</option>
          <option value="Medium">Medium</option>
          <option value="Hard">Hard</option>
        </select>
      </div>

      {/* Problem List */}
      <div className="space-y-3">
        {filtered.map((p, idx) => {
          const status = getStatus(p.problemName);
          const isExpanded = expandedProblem === p.problemName;
          return (
            <div key={idx} className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden hover:shadow-md transition-shadow">
              <div className="p-4 flex items-center gap-4">
                <div className="flex items-center gap-3 flex-1 min-w-0 cursor-pointer" onClick={() => setExpandedProblem(isExpanded ? null : p.problemName)}>
                  <span className={`inline-block w-3 h-3 rounded-full ${statusColors[status]}`} />
                  <div className="flex-1 min-w-0">
                    <h3 className="font-medium text-gray-900 dark:text-white text-sm truncate">{p.problemName}</h3>
                  </div>
                  <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${difficultyColors[p.difficulty]}`}>{p.difficulty}</span>
                </div>
                {user && (
                  <select value={status} onChange={e => updateProgress(p.problemName, e.target.value as any)}
                    className="text-xs px-2 py-1 rounded-lg border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-700 dark:text-gray-300">
                    <option value="Pending">Pending</option>
                    <option value="Completed">Completed</option>
                    <option value="Revision Needed">Revision</option>
                  </select>
                )}
              </div>
              {isExpanded && (
                <div className="px-4 pb-4 border-t border-gray-100 dark:border-gray-700 pt-3 space-y-2">
                  <p className="text-sm text-gray-600 dark:text-gray-300"><strong>📋 Statement:</strong> {p.statement}</p>
                  <p className="text-sm text-gray-600 dark:text-gray-300"><strong>💡 Approach:</strong> {p.approach}</p>
                  <a href={p.link} target="_blank" rel="noopener noreferrer"
                    className="inline-block text-sm text-blue-600 dark:text-blue-400 hover:underline mt-1">🔗 Solve on Platform →</a>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
