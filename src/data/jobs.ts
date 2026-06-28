export interface Job {
  jobId: string;
  company: string;
  role: string;
  location: string;
  package: string;
  eligibility: string;
  deadline: string;
  description: string;
}

export interface Application {
  appId: string;
  studentName: string;
  email: string;
  jobId: string;
  resume: string;
  appliedDate: string;
}

export const jobsData: Job[] = [
  { jobId: "J001", company: "Google", role: "Software Engineer", location: "Bangalore", package: "35 LPA", eligibility: "B.Tech/B.E. - CS/IT, CGPA 8+", deadline: "2026-03-15", description: "Join Google's engineering team to build products that matter." },
  { jobId: "J002", company: "Microsoft", role: "SDE-1", location: "Hyderabad", package: "28 LPA", eligibility: "B.Tech/B.E. - All Branches, CGPA 7.5+", deadline: "2026-03-20", description: "Work on cutting-edge cloud and AI solutions at Microsoft." },
  { jobId: "J003", company: "Amazon", role: "SDE Intern", location: "Chennai", package: "25 LPA", eligibility: "B.Tech/B.E. - CS/IT, CGPA 7+", deadline: "2026-04-01", description: "Build scalable distributed systems at Amazon." },
  { jobId: "J004", company: "Tata Consultancy Services", role: "Systems Engineer", location: "Mumbai", package: "7 LPA", eligibility: "B.Tech/B.E./MCA, 60% throughout", deadline: "2026-03-25", description: "Join TCS Digital cadre for exciting projects." },
  { jobId: "J005", company: "Infosys", role: "Specialist Programmer", location: "Pune", package: "9.5 LPA", eligibility: "B.Tech/B.E./MCA, CGPA 7+", deadline: "2026-03-30", description: "Specialist Programmer role at Infosys for top talent." },
  { jobId: "J006", company: "Wipro", role: "Project Engineer", location: "Bangalore", package: "6.5 LPA", eligibility: "B.Tech/B.E., 60% all academics", deadline: "2026-04-05", description: "Wipro Turbo hiring for elite engineers." },
  { jobId: "J007", company: "Accenture", role: "Associate Software Engineer", location: "Delhi NCR", package: "8 LPA", eligibility: "B.Tech/B.E./MCA, CGPA 6.5+", deadline: "2026-04-10", description: "Join Accenture's technology practice." },
  { jobId: "J008", company: "Capgemini", role: "Analyst", location: "Kolkata", package: "7.5 LPA", eligibility: "B.Tech/B.E./MCA, 60%+", deadline: "2026-04-15", description: "Capgemini Exceller program for top graduates." },
  { jobId: "J009", company: "Cognizant", role: "GenC Developer", location: "Chennai", package: "6 LPA", eligibility: "B.Tech/B.E., CGPA 6+", deadline: "2026-04-20", description: "Cognizant GenC Next program for bright minds." },
  { jobId: "J010", company: "Microsoft", role: "Data Scientist", location: "Bangalore", package: "30 LPA", eligibility: "B.Tech/M.Tech CS/AI/ML, CGPA 8+", deadline: "2026-03-18", description: "Apply ML at scale in Microsoft's AI division." },
  { jobId: "J011", company: "Google", role: "UI/UX Engineer", location: "Bangalore", package: "32 LPA", eligibility: "B.Tech/B.Des, Portfolio required", deadline: "2026-03-22", description: "Design beautiful and functional products at Google." },
  { jobId: "J012", company: "Amazon", role: "DevOps Engineer", location: "Hyderabad", package: "26 LPA", eligibility: "B.Tech/B.E. CS/IT, CGPA 7.5+", deadline: "2026-04-08", description: "Manage AWS infrastructure at scale." },
];

export const applicationsData: Application[] = [];

export const savedJobsData: string[] = [];
