import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Job, Application, jobsData, applicationsData, savedJobsData } from '../data/jobs';
import { AptitudeQuestion, aptitudeData } from '../data/aptitude';
import { DSAProblem, dsaProblems } from '../data/dsa';
import { CompanyProcess, companiesData } from '../data/companies';

interface User {
  name: string;
  email: string;
  password: string;
}

interface Progress {
  studentId: string;
  problemId: string;
  status: 'Completed' | 'Revision Needed' | 'Pending';
}

interface TestResult {
  student: string;
  testId: string;
  score: number;
  date: string;
}

interface AppContextType {
  darkMode: boolean;
  toggleDarkMode: () => void;
  user: User | null;
  login: (email: string, password: string) => boolean;
  register: (name: string, email: string, password: string) => boolean;
  logout: () => void;
  jobs: Job[];
  addJob: (job: Job) => void;
  editJob: (job: Job) => void;
  deleteJob: (jobId: string) => void;
  applications: Application[];
  applyToJob: (jobId: string, resume: string) => void;
  savedJobs: string[];
  toggleSaveJob: (jobId: string) => void;
  aptitudeQuestions: AptitudeQuestion[];
  dsaProblems: DSAProblem[];
  progress: Progress[];
  updateProgress: (problemId: string, status: 'Completed' | 'Revision Needed' | 'Pending') => void;
  getDSAProgress: () => { completed: number; total: number; percentage: number };
  testResults: TestResult[];
  addTestResult: (result: TestResult) => void;
  getTestScores: () => { aptitude: number; technical: number; dsa: number };
  companies: CompanyProcess[];
}

const AppContext = createContext<AppContextType | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [darkMode, setDarkMode] = useState(() => localStorage.getItem('darkMode') === 'true');
  const [user, setUser] = useState<User | null>(() => {
    const u = localStorage.getItem('prephire_user');
    return u ? JSON.parse(u) : null;
  });
  const [jobs, setJobs] = useState<Job[]>(() => {
    const j = localStorage.getItem('prephire_jobs');
    return j ? JSON.parse(j) : jobsData;
  });
  const [applications, setApplications] = useState<Application[]>(() => {
    const a = localStorage.getItem('prephire_applications');
    return a ? JSON.parse(a) : applicationsData;
  });
  const [savedJobs, setSavedJobs] = useState<string[]>(() => {
    const s = localStorage.getItem('prephire_savedJobs');
    return s ? JSON.parse(s) : savedJobsData;
  });
  const [progress, setProgress] = useState<Progress[]>(() => {
    const p = localStorage.getItem('prephire_progress');
    return p ? JSON.parse(p) : [];
  });
  const [testResults, setTestResults] = useState<TestResult[]>(() => {
    const t = localStorage.getItem('prephire_testResults');
    return t ? JSON.parse(t) : [];
  });

  const [users, setUsers] = useState<User[]>(() => {
    const u = localStorage.getItem('prephire_users');
    return u ? JSON.parse(u) : [];
  });

  useEffect(() => {
    localStorage.setItem('darkMode', String(darkMode));
    document.documentElement.classList.toggle('dark', darkMode);
  }, [darkMode]);

  useEffect(() => { localStorage.setItem('prephire_user', JSON.stringify(user)); }, [user]);
  useEffect(() => { localStorage.setItem('prephire_jobs', JSON.stringify(jobs)); }, [jobs]);
  useEffect(() => { localStorage.setItem('prephire_applications', JSON.stringify(applications)); }, [applications]);
  useEffect(() => { localStorage.setItem('prephire_savedJobs', JSON.stringify(savedJobs)); }, [savedJobs]);
  useEffect(() => { localStorage.setItem('prephire_progress', JSON.stringify(progress)); }, [progress]);
  useEffect(() => { localStorage.setItem('prephire_testResults', JSON.stringify(testResults)); }, [testResults]);
  useEffect(() => { localStorage.setItem('prephire_users', JSON.stringify(users)); }, [users]);

  const toggleDarkMode = () => setDarkMode(prev => !prev);

  const register = (name: string, email: string, password: string): boolean => {
    if (users.find(u => u.email === email)) return false;
    const newUser = { name, email, password };
    setUsers(prev => [...prev, newUser]);
    setUser(newUser);
    return true;
  };

  const login = (email: string, password: string): boolean => {
    const found = users.find(u => u.email === email && u.password === password);
    if (found) { setUser(found); return true; }
    return false;
  };

  const logout = () => setUser(null);

  const addJob = (job: Job) => setJobs(prev => [...prev, { ...job, jobId: `J${String(prev.length + 1).padStart(3, '0')}` }]);
  const editJob = (job: Job) => setJobs(prev => prev.map(j => j.jobId === job.jobId ? job : j));
  const deleteJob = (jobId: string) => setJobs(prev => prev.filter(j => j.jobId !== jobId));

  const applyToJob = (jobId: string, resume: string) => {
    if (!user) return;
    const app: Application = {
      appId: `A${String(applications.length + 1).padStart(4, '0')}`,
      studentName: user.name,
      email: user.email,
      jobId,
      resume,
      appliedDate: new Date().toISOString().split('T')[0],
    };
    setApplications(prev => [...prev, app]);
  };

  const toggleSaveJob = (jobId: string) => {
    setSavedJobs(prev => prev.includes(jobId) ? prev.filter(id => id !== jobId) : [...prev, jobId]);
  };

  const updateProgress = (problemId: string, status: 'Completed' | 'Revision Needed' | 'Pending') => {
    if (!user) return;
    setProgress(prev => {
      const filtered = prev.filter(p => !(p.studentId === user.email && p.problemId === problemId));
      return [...filtered, { studentId: user.email, problemId, status }];
    });
  };

  const getDSAProgress = () => {
    const userProgress = progress.filter(p => p.studentId === user?.email);
    const completed = userProgress.filter(p => p.status === 'Completed').length;
    return { completed, total: dsaProblems.length, percentage: Math.round((completed / dsaProblems.length) * 100) };
  };

  const addTestResult = (result: TestResult) => {
    setTestResults(prev => [...prev, result]);
  };

  const getTestScores = () => {
    const userResults = testResults.filter(r => r.student === user?.email);
    const latest = (testId: string) => {
      const filtered = userResults.filter(r => r.testId === testId);
      return filtered.length > 0 ? Math.max(...filtered.map(r => r.score)) : 0;
    };
    return { aptitude: latest('aptitude'), technical: latest('technical'), dsa: latest('dsa') };
  };

  return (
    <AppContext.Provider value={{
      darkMode, toggleDarkMode, user, login, register, logout,
      jobs, addJob, editJob, deleteJob,
      applications, applyToJob,
      savedJobs, toggleSaveJob,
      aptitudeQuestions: aptitudeData,
      dsaProblems,
      progress, updateProgress, getDSAProgress,
      testResults, addTestResult, getTestScores,
      companies: companiesData,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be inside AppProvider');
  return ctx;
}
