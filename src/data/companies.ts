export interface CompanyProcess {
  company: string;
  round: string;
  pattern: string;
  syllabus: string;
  eligibility: string;
  package: string;
}

export const companiesData: CompanyProcess[] = [
  { company: "Tata Consultancy Services", round: "Round 1: Aptitude & Verbal", pattern: "80 Q in 90 min. Analytical, Verbal, Logical", syllabus: "Quantitative Aptitude, English, Logical Reasoning", eligibility: "B.Tech/B.E./MCA, 60%+ throughout", package: "7-9.5 LPA (TCS Digital)" },
  { company: "Tata Consultancy Services", round: "Round 2: Coding", pattern: "2 coding problems, 90 min", syllabus: "Data Structures, Algorithms, Programming", eligibility: "B.Tech/B.E./MCA, 60%+ throughout", package: "7-9.5 LPA" },
  { company: "Tata Consultancy Services", round: "Round 3: Technical Interview", pattern: "30-45 min interview", syllabus: "DSA, DBMS, OS, OOPs, Project discussion", eligibility: "Cleared previous rounds", package: "7-9.5 LPA" },
  { company: "Tata Consultancy Services", round: "Round 4: HR Interview", pattern: "15-20 min HR discussion", syllabus: "Communication, fit, behavioral questions", eligibility: "Cleared technical round", package: "7-9.5 LPA" },
  { company: "Infosys", round: "Round 1: Online Test", pattern: "Aptitude + Logical + Verbal, 100 min", syllabus: "Quant, Logical Reasoning, English", eligibility: "B.Tech/B.E./MCA, 65%+", package: "9.5 LPA (SP Role)" },
  { company: "Infosys", round: "Round 2: Coding Test", pattern: "3 coding problems, 3 hours", syllabus: "DSA, problem solving", eligibility: "Cleared Round 1", package: "9.5 LPA" },
  { company: "Infosys", round: "Round 3: Technical Interview", pattern: "45-60 min technical round", syllabus: "Projects, DSA, OOPs, DBMS", eligibility: "Cleared Round 2", package: "9.5 LPA" },
  { company: "Infosys", round: "Round 4: HR Interview", pattern: "20 min HR round", syllabus: "Behavioral, communication, fitment", eligibility: "Cleared technical", package: "9.5 LPA" },
  { company: "Google", round: "Round 1: Phone Screen", pattern: "1 coding problem, 45 min", syllabus: "Data Structures, Algorithms", eligibility: "B.Tech/M.Tech, strong DSA fundamentals", package: "30-40 LPA" },
  { company: "Google", round: "Round 2: Onsite (4-5 rounds)", pattern: "4-5 technical interviews, 45 min each", syllabus: "DSA, System Design, Googleyness", eligibility: "Cleared phone screen", package: "30-40 LPA" },
  { company: "Google", round: "Round 3: Team Matching", pattern: "Discussion with teams", syllabus: "Team fit, interests, projects", eligibility: "Cleared onsite", package: "30-40 LPA" },
  { company: "Amazon", round: "Round 1: Online Assessment", pattern: "Coding + Work Style Assessment", syllabus: "DSA, Amazon Leadership Principles", eligibility: "B.Tech/B.E., CGPA 7+", package: "25-35 LPA" },
  { company: "Amazon", round: "Round 2: Technical (3 rounds)", pattern: "3 interviews, 60 min each", syllabus: "DSA, System Design, LP", eligibility: "Cleared OA", package: "25-35 LPA" },
  { company: "Amazon", round: "Round 3: Bar Raiser", pattern: "60 min, cross-functional", syllabus: "Leadership Principles, behavioral", eligibility: "Final round", package: "25-35 LPA" },
  { company: "Microsoft", round: "Round 1: Online Test", pattern: "Coding + MCQs, 90 min", syllabus: "DSA, CS fundamentals", eligibility: "B.Tech/B.E., CGPA 7.5+", package: "28-35 LPA" },
  { company: "Microsoft", round: "Round 2: Onsite (4 rounds)", pattern: "4 interviews including Design", syllabus: "DSA, System Design, OOPs", eligibility: "Cleared online test", package: "28-35 LPA" },
  { company: "Wipro", round: "Round 1: Aptitude Test", pattern: "Aptitude + Verbal + Logical", syllabus: "Quant, English, Reasoning", eligibility: "B.Tech/B.E., 60%+", package: "6.5 LPA (Turbo)" },
  { company: "Wipro", round: "Round 2: Coding Test", pattern: "2 problems, 60 min", syllabus: "Basic to medium DSA", eligibility: "Cleared Round 1", package: "6.5 LPA" },
  { company: "Wipro", round: "Round 3: Technical + HR", pattern: "Combined interview, 45 min", syllabus: "Technical + behavioral", eligibility: "Cleared Round 2", package: "6.5 LPA" },
  { company: "Accenture", round: "Round 1: Cognitive Assessment", pattern: "Aptitude + English + Coding, 90 min", syllabus: "Quant, English, Basic coding", eligibility: "B.Tech/B.E./MCA, 60%+", package: "8-10 LPA" },
  { company: "Accenture", round: "Round 2: Coding Round", pattern: "2 problems, 45 min", syllabus: "Basic DSA", eligibility: "Cleared Round 1", package: "8-10 LPA" },
  { company: "Accenture", round: "Round 3: Communication Assessment", pattern: "20 min spoken English test", syllabus: "Speaking, listening comprehension", eligibility: "Cleared coding", package: "8-10 LPA" },
  { company: "Accenture", round: "Round 4: Technical + HR", pattern: "60 min combined", syllabus: "Technical + HR questions", eligibility: "Cleared all rounds", package: "8-10 LPA" },
  { company: "Capgemini", round: "Round 1: Aptitude Test", pattern: "Quant + Logical + English", syllabus: "Aptitude, reasoning, English", eligibility: "B.Tech/B.E./MCA, 60%+", package: "7.5 LPA (Exceller)" },
  { company: "Capgemini", round: "Round 2: Technical + HR", pattern: "Combined interview", syllabus: "CS fundamentals + behavioral", eligibility: "Cleared Round 1", package: "7.5 LPA" },
  { company: "Cognizant", round: "Round 1: Aptitude + Coding", pattern: "Aptitude + 2 coding problems", syllabus: "Quant, English, DSA", eligibility: "B.Tech/B.E., 60%+", package: "6-7 LPA (GenC Next)" },
  { company: "Cognizant", round: "Round 2: Technical Interview", pattern: "30-45 min", syllabus: "DSA, DBMS, OOPs", eligibility: "Cleared Round 1", package: "6-7 LPA" },
  { company: "Cognizant", round: "Round 3: HR Interview", pattern: "15-20 min", syllabus: "Behavioral, communication", eligibility: "Cleared technical", package: "6-7 LPA" },
];

export const uniqueCompanies = [...new Set(companiesData.map(c => c.company))];
