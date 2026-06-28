import { useApp } from '../context/AppContext';
import { Link } from 'react-router-dom';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

export default function Dashboard() {
  const { user, jobs, applications, savedJobs, getDSAProgress, getTestScores } = useApp();
  const progress = getDSAProgress();
  const scores = getTestScores();

  const recentJobs = jobs.slice(-5).reverse();
  const myApplications = applications.filter(a => a.email === user?.email);
  const mySavedJobs = jobs.filter(j => savedJobs.includes(j.jobId));

  const progressData = [
    { name: 'Completed', value: progress.completed, color: '#22c55e' },
    { name: 'Remaining', value: progress.total - progress.completed, color: '#e5e7eb' },
  ];

  const scoreData = [
    { name: 'Aptitude', score: scores.aptitude },
    { name: 'Technical', score: scores.technical },
    { name: 'DSA', score: scores.dsa },
  ];

  const statCards = [
    { label: 'Total Jobs', value: jobs.length, icon: '💼', color: 'from-blue-500 to-blue-600' },
    { label: 'My Applications', value: myApplications.length, icon: '📋', color: 'from-green-500 to-green-600' },
    { label: 'Saved Jobs', value: mySavedJobs.length, icon: '⭐', color: 'from-yellow-500 to-orange-600' },
    { label: 'DSA Progress', value: `${progress.percentage}%`, icon: '📊', color: 'from-purple-500 to-purple-600' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Dashboard</h1>
        <p className="text-gray-500 dark:text-gray-400">Welcome back, {user?.name || 'Student'}! Here's your placement preparation overview.</p>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((card, i) => (
          <div key={i} className="bg-white dark:bg-gray-800 rounded-xl p-5 shadow-sm border border-gray-100 dark:border-gray-700 hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400">{card.label}</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">{card.value}</p>
              </div>
              <div className={`w-12 h-12 bg-gradient-to-br ${card.color} rounded-xl flex items-center justify-center text-2xl shadow-lg`}>
                {card.icon}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-gray-800 rounded-xl p-5 shadow-sm border border-gray-100 dark:border-gray-700">
          <h3 className="font-semibold text-gray-900 dark:text-white mb-4">DSA Progress</h3>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie data={progressData} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={60} outerRadius={100} paddingAngle={5}>
                {progressData.map((entry, i) => <Cell key={i} fill={entry.color} />)}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
          <p className="text-center text-sm text-gray-500 mt-2">{progress.completed} of {progress.total} problems completed</p>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-xl p-5 shadow-sm border border-gray-100 dark:border-gray-700">
          <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Mock Test Scores</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={scoreData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="name" tick={{ fontSize: 12 }} />
              <YAxis domain={[0, 100]} tick={{ fontSize: 12 }} />
              <Tooltip />
              <Bar dataKey="score" fill="#3b82f6" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent Jobs and My Applications */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-gray-800 rounded-xl p-5 shadow-sm border border-gray-100 dark:border-gray-700">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-gray-900 dark:text-white">Recent Jobs</h3>
            <Link to="/jobs" className="text-blue-600 dark:text-blue-400 text-sm font-medium hover:underline">View All →</Link>
          </div>
          <div className="space-y-3">
            {recentJobs.map(job => (
              <Link key={job.jobId} to="/jobs" className="block p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors border border-gray-100 dark:border-gray-700">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="font-medium text-gray-900 dark:text-white text-sm">{job.role}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">{job.company} • {job.location}</p>
                  </div>
                  <span className="text-xs font-semibold text-green-600 dark:text-green-400 bg-green-50 dark:bg-green-900/30 px-2 py-1 rounded-full">{job.package}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-xl p-5 shadow-sm border border-gray-100 dark:border-gray-700">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-gray-900 dark:text-white">My Applications</h3>
            <Link to="/jobs" className="text-blue-600 dark:text-blue-400 text-sm font-medium hover:underline">Apply More →</Link>
          </div>
          {myApplications.length === 0 ? (
            <div className="text-center py-8 text-gray-400">
              <p className="text-4xl mb-2">📭</p>
              <p className="text-sm">No applications yet. Start applying!</p>
            </div>
          ) : (
            <div className="space-y-2">
              {myApplications.slice(-5).reverse().map(app => {
                const job = jobs.find(j => j.jobId === app.jobId);
                return (
                  <div key={app.appId} className="p-3 rounded-lg bg-green-50 dark:bg-green-900/20 border border-green-100 dark:border-green-800">
                    <p className="font-medium text-gray-900 dark:text-white text-sm">{job?.role || 'Unknown Role'}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">{job?.company} • Applied: {app.appliedDate}</p>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
