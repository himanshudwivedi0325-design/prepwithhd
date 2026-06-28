export interface DSAProblem {
  topic: string;
  problemName: string;
  difficulty: "Easy" | "Medium" | "Hard";
  statement: string;
  approach: string;
  link: string;
}

export const dsaTopics = [
  "Arrays", "Strings", "Linked List", "Stack", "Queue",
  "Tree", "Graph", "Heap", "Recursion", "Dynamic Programming",
  "Greedy", "Binary Search", "Sliding Window"
];

export const dsaProblems: DSAProblem[] = [
  { topic: "Arrays", problemName: "Two Sum", difficulty: "Easy", statement: "Given an array of integers nums and an integer target, return indices of two numbers that add up to target.", approach: "Use hashmap to store complement. O(n) time, O(n) space.", link: "https://leetcode.com/problems/two-sum/" },
  { topic: "Arrays", problemName: "Maximum Subarray", difficulty: "Medium", statement: "Find the contiguous subarray with the largest sum.", approach: "Kadane's Algorithm. Keep track of current sum and max sum. O(n).", link: "https://leetcode.com/problems/maximum-subarray/" },
  { topic: "Arrays", problemName: "Buy and Sell Stock", difficulty: "Easy", statement: "Maximize profit by buying and selling a stock once.", approach: "Track minimum price so far and max profit. O(n).", link: "https://leetcode.com/problems/best-time-to-buy-and-sell-stock/" },
  { topic: "Arrays", problemName: "Trapping Rain Water", difficulty: "Hard", statement: "Compute how much water can be trapped between bars.", approach: "Two-pointer technique or precompute left/right max arrays. O(n).", link: "https://leetcode.com/problems/trapping-rain-water/" },
  { topic: "Arrays", problemName: "Merge Intervals", difficulty: "Medium", statement: "Merge all overlapping intervals.", approach: "Sort by start time, then merge overlapping intervals. O(n log n).", link: "https://leetcode.com/problems/merge-intervals/" },
  { topic: "Strings", problemName: "Valid Anagram", difficulty: "Easy", statement: "Check if two strings are anagrams of each other.", approach: "Sort both strings and compare, or use frequency array. O(n log n) or O(n).", link: "https://leetcode.com/problems/valid-anagram/" },
  { topic: "Strings", problemName: "Longest Palindrome Substring", difficulty: "Medium", statement: "Find the longest palindromic substring in a string.", approach: "Expand around center for each position. O(n²).", link: "https://leetcode.com/problems/longest-palindromic-substring/" },
  { topic: "Strings", problemName: "Group Anagrams", difficulty: "Medium", statement: "Group strings that are anagrams of each other.", approach: "Use sorted string as key in hashmap. O(n * k log k).", link: "https://leetcode.com/problems/group-anagrams/" },
  { topic: "Linked List", problemName: "Reverse Linked List", difficulty: "Easy", statement: "Reverse a singly linked list.", approach: "Iterative: prev, curr, next pointers. Recursive also possible. O(n).", link: "https://leetcode.com/problems/reverse-linked-list/" },
  { topic: "Linked List", problemName: "Detect Cycle", difficulty: "Easy", statement: "Determine if a linked list has a cycle.", approach: "Floyd's Cycle Detection (slow and fast pointers). O(n).", link: "https://leetcode.com/problems/linked-list-cycle/" },
  { topic: "Linked List", problemName: "Merge Two Sorted Lists", difficulty: "Easy", statement: "Merge two sorted linked lists into one sorted list.", approach: "Use two pointers comparing values. Dummy head technique. O(n+m).", link: "https://leetcode.com/problems/merge-two-sorted-lists/" },
  { topic: "Linked List", problemName: "LRU Cache", difficulty: "Medium", statement: "Design an LRU (Least Recently Used) cache.", approach: "HashMap + Doubly Linked List for O(1) operations.", link: "https://leetcode.com/problems/lru-cache/" },
  { topic: "Stack", problemName: "Valid Parentheses", difficulty: "Easy", statement: "Check if parentheses string is valid.", approach: "Use stack. Push opening brackets, pop and match closing. O(n).", link: "https://leetcode.com/problems/valid-parentheses/" },
  { topic: "Stack", problemName: "Next Greater Element", difficulty: "Medium", statement: "Find the next greater element for each element in array.", approach: "Monotonic stack from right to left. O(n).", link: "https://leetcode.com/problems/next-greater-element-i/" },
  { topic: "Stack", problemName: "Min Stack", difficulty: "Medium", statement: "Design a stack that supports min in O(1).", approach: "Maintain two stacks: main stack and min stack.", link: "https://leetcode.com/problems/min-stack/" },
  { topic: "Queue", problemName: "Implement Queue using Stacks", difficulty: "Easy", statement: "Implement a FIFO queue using two stacks.", approach: "Use input stack and output stack. Amortized O(1).", link: "https://leetcode.com/problems/implement-queue-using-stacks/" },
  { topic: "Queue", problemName: "Sliding Window Maximum", difficulty: "Hard", statement: "Find max in each sliding window of size k.", approach: "Use monotonic deque. O(n).", link: "https://leetcode.com/problems/sliding-window-maximum/" },
  { topic: "Tree", problemName: "Maximum Depth of Binary Tree", difficulty: "Easy", statement: "Find the maximum depth of a binary tree.", approach: "Recursive DFS: max(left depth, right depth) + 1. O(n).", link: "https://leetcode.com/problems/maximum-depth-of-binary-tree/" },
  { topic: "Tree", problemName: "Validate BST", difficulty: "Medium", statement: "Check if a binary tree is a valid BST.", approach: "Inorder traversal should be strictly increasing. O(n).", link: "https://leetcode.com/problems/validate-binary-search-tree/" },
  { topic: "Tree", problemName: "Lowest Common Ancestor", difficulty: "Medium", statement: "Find LCA of two nodes in a binary tree.", approach: "Recursive DFS. If node matches p or q, return node. O(n).", link: "https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-tree/" },
  { topic: "Graph", problemName: "Number of Islands", difficulty: "Medium", statement: "Count number of islands in a 2D grid.", approach: "DFS/BFS from each unvisited land cell. O(m×n).", link: "https://leetcode.com/problems/number-of-islands/" },
  { topic: "Graph", problemName: "Course Schedule", difficulty: "Medium", statement: "Check if all courses can be finished given prerequisites.", approach: "Topological sort using Kahn's algorithm or DFS cycle detection.", link: "https://leetcode.com/problems/course-schedule/" },
  { topic: "Graph", problemName: "Clone Graph", difficulty: "Medium", statement: "Deep clone a graph.", approach: "DFS/BFS with hashmap to track visited/cloned nodes. O(V+E).", link: "https://leetcode.com/problems/clone-graph/" },
  { topic: "Heap", problemName: "Kth Largest Element", difficulty: "Medium", statement: "Find the kth largest element in an array.", approach: "Min-heap of size k. O(n log k). Quickselect for O(n) average.", link: "https://leetcode.com/problems/kth-largest-element-in-an-array/" },
  { topic: "Heap", problemName: "Top K Frequent Elements", difficulty: "Medium", statement: "Find the k most frequent elements.", approach: "Hashmap for frequency, then heap or bucket sort. O(n log k).", link: "https://leetcode.com/problems/top-k-frequent-elements/" },
  { topic: "Recursion", problemName: "Subsets", difficulty: "Medium", statement: "Generate all possible subsets of an array.", approach: "Backtracking. For each element, include or exclude. O(2^n).", link: "https://leetcode.com/problems/subsets/" },
  { topic: "Recursion", problemName: "Permutations", difficulty: "Medium", statement: "Generate all permutations of distinct integers.", approach: "Backtracking with swap or visited array. O(n!).", link: "https://leetcode.com/problems/permutations/" },
  { topic: "Dynamic Programming", problemName: "Climbing Stairs", difficulty: "Easy", statement: "Count ways to climb n stairs taking 1 or 2 steps.", approach: "DP: dp[i] = dp[i-1] + dp[i-2]. Fibonacci. O(n).", link: "https://leetcode.com/problems/climbing-stairs/" },
  { topic: "Dynamic Programming", problemName: "Longest Increasing Subsequence", difficulty: "Medium", statement: "Find length of longest increasing subsequence.", approach: "DP O(n²) or patience sorting with binary search O(n log n).", link: "https://leetcode.com/problems/longest-increasing-subsequence/" },
  { topic: "Dynamic Programming", problemName: "0/1 Knapsack", difficulty: "Medium", statement: "Maximize value with weight constraint. Each item once.", approach: "2D DP: dp[i][w] = max(dp[i-1][w], val[i] + dp[i-1][w-wt[i]]). O(nW).", link: "https://practice.geeksforgeeks.org/problems/0-1-knapsack-problem/" },
  { topic: "Dynamic Programming", problemName: "Edit Distance", difficulty: "Hard", statement: "Min operations to convert word1 to word2.", approach: "DP: dp[i][j] based on insert/delete/replace. O(mn).", link: "https://leetcode.com/problems/edit-distance/" },
  { topic: "Greedy", problemName: "Jump Game", difficulty: "Medium", statement: "Can you reach the last index jumping at most nums[i] steps?", approach: "Track maxReach. If current index > maxReach, return false. O(n).", link: "https://leetcode.com/problems/jump-game/" },
  { topic: "Greedy", problemName: "Minimum Platforms", difficulty: "Medium", statement: "Min railway platforms needed for given train schedules.", approach: "Sort arrival and departure. Two-pointer sweep. O(n log n).", link: "https://practice.geeksforgeeks.org/problems/minimum-platforms/" },
  { topic: "Binary Search", problemName: "Search in Rotated Array", difficulty: "Medium", statement: "Search target in rotated sorted array.", approach: "Modified binary search. Check which half is sorted. O(log n).", link: "https://leetcode.com/problems/search-in-rotated-sorted-array/" },
  { topic: "Binary Search", problemName: "Find First and Last Position", difficulty: "Medium", statement: "Find starting and ending position of target in sorted array.", approach: "Binary search for lower bound and upper bound. O(log n).", link: "https://leetcode.com/problems/find-first-and-last-position-of-element-in-sorted-array/" },
  { topic: "Binary Search", problemName: "Median of Two Sorted Arrays", difficulty: "Hard", statement: "Find median of two sorted arrays.", approach: "Binary search on smaller array. Partition both arrays. O(log(min(m,n))).", link: "https://leetcode.com/problems/median-of-two-sorted-arrays/" },
  { topic: "Sliding Window", problemName: "Longest Substring Without Repeating", difficulty: "Medium", statement: "Find length of longest substring without repeating chars.", approach: "Sliding window with hashset/map. O(n).", link: "https://leetcode.com/problems/longest-substring-without-repeating-characters/" },
  { topic: "Sliding Window", problemName: "Minimum Window Substring", difficulty: "Hard", statement: "Find min window in s containing all chars of t.", approach: "Sliding window with frequency map. Expand/contract. O(n).", link: "https://leetcode.com/problems/minimum-window-substring/" },
];
