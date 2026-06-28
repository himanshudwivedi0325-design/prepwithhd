import { useState } from 'react';
import { useApp } from '../context/AppContext';
import type { Job } from '../data/jobs';

export default function Jobs() {
  const { jobs, user, applyToJob, savedJobs, toggleSaveJob, applications, addJob, editJob, deleteJob } = useApp();
  const [search, setSearch] = useState('');
  const [companyFilter, setCompanyFilter] = useState('');
  const [roleFilter, setRoleFilter] = useState('');
  const [locationFilter, setLocationFilter] = useState('');
  const [showApplyModal, setShowApplyModal] = useState<string | null>(null);
  const [resumeText, setResumeText] = useState('');
  const [showAdminPanel, setShowAdminPanel] = useState(false);
  const [editingJob, setEditingJob] = useState<Job | null>(null);
  const [newJob, setNewJob] = useState<Partial<Job>>({
    company: '', role: '', location: '', package: '', eligibility: '', deadline: '', description: '',
  });

  const companies = [...new Set(jobs.map(j => j.company))];
  const locations = [...new Set(jobs.map(j => j.location))];
  const roles = [...new Set(jobs.map(j => j.role))];

  const filtered = jobs.filter(j => {
    const matchesSearch = !search || j.company.toLowerCase().includes(search.toLowerCase()) || j.role.toLowerCase().includes(search.toLowerCase());
    const matchesCompany = !companyFilter || j.company === companyFilter;
    const matchesRole = !roleFilter || j.role === roleFilter;
    const matchesLocation = !locationFilter || j.location === locationFilter;
    return matchesSearch && matchesCompany && matchesRole && matchesLocation;
  });

  const hasApplied = (jobId: string) => applications.some(a => a.email === user?.email && a.jobId === jobId);

  const handleApply = (jobId: string) => {
    if (!resumeText.trim()) return;
    applyToJob(jobId, resumeText);
    setResumeText('');
    setShowApplyModal(null);
  };

  const handleAddJob = () => {
    if (!newJob.company || !newJob.role) return;
    const job: Job = {
      jobId: `J${String(jobs.length + 1).padStart(3, '0')}`,
      company: newJob.company!,
      role: newJob.role!,
      location: newJob.location || 'Remote',
      package: newJob.package || 'Not disclosed',
      eligibility: newJob.eligibility || 'Graduates',
      deadline: newJob.deadline || '2026-12-31',
      description: newJob.description || '',
    };
    addJob(job);
    setNewJob({ company: '', role: '', location: '', package: '', eligibility: '', deadline: '', description: '' });
  };

  const handleEditJob = () => {
    if (!editingJob) return;
    editJob(editingJob);
    setEditingJob(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Job Portal</h1>
          <p className="text-gray-500 dark:text-gray-400 text-sm">{jobs.length} jobs available</p>
        </div>
        <button
          onClick={() => setShowAdminPanel(!showAdminPanel)}
          className="px-4 py-2 bg-orange-500 hover:bg-orange-600 text-white rounded-lg text-sm font-medium transition-colors"
        >
          {showAdminPanel ? 'Close Admin' : '🔧 Admin Panel'}
        </button>
      </div>

      {/* Search and Filters */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-sm border border-gray-100 dark:border-gray-700">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          <input type="text" value={search} onChange={e => setSearch(e.target.value)}
            className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-sm focus:ring-2 focus:ring-blue-500 outline-none" placeholder="🔍 Search jobs..." />
          <select value={companyFilter} onChange={e => setCompanyFilter(e.target.value)}
            className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-sm focus:ring-2 focus:ring-blue-500 outline-none">
            <option value="">All Companies</option>
            {companies.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
          <select value={roleFilter} onChange={e => setRoleFilter(e.target.value)}
            className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-sm focus:ring-2 focus:ring-blue-500 outline-none">
            <option value="">All Roles</option>
            {roles.map(r => <option key={r} value={r}>{r}</option>)}
          </select>
          <select value={locationFilter} onChange={e => setLocationFilter(e.target.value)}
            className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-sm focus:ring-2 focus:ring-blue-500 outline-none">
            <option value="">All Locations</option>
            {locations.map(l => <option key={l} value={l}>{l}</option>)}
          </select>
          <button onClick={() => { setSearch(''); setCompanyFilter(''); setRoleFilter(''); setLocationFilter(''); }}
            className="px-4 py-2 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-200 rounded-lg text-sm hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors">
            Clear Filters
          </button>
        </div>
      </div>

      {/* Admin Panel */}
      {showAdminPanel && (
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Admin Panel - Add Job</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <input placeholder="Company" value={newJob.company || ''} onChange={e => setNewJob({...newJob, company: e.target.value})}
              className="px-3 py-2 border rounded-lg dark:bg-gray-700 dark:border-gray-600 text-sm" />
            <input placeholder="Role" value={newJob.role || ''} onChange={e => setNewJob({...newJob, role: e.target.value})}
              className="px-3 py-2 border rounded-lg dark:bg-gray-700 dark:border-gray-600 text-sm" />
            <input placeholder="Location" value={newJob.location || ''} onChange={e => setNewJob({...newJob, location: e.target.value})}
              className="px-3 py-2 border rounded-lg dark:bg-gray-700 dark:border-gray-600 text-sm" />
            <input placeholder="Package" value={newJob.package || ''} onChange={e => setNewJob({...newJob, package: e.target.value})}
              className="px-3 py-2 border rounded-lg dark:bg-gray-700 dark:border-gray-600 text-sm" />
            <input placeholder="Eligibility" value={newJob.eligibility || ''} onChange={e => setNewJob({...newJob, eligibility: e.target.value})}
              className="px-3 py-2 border rounded-lg dark:bg-gray-700 dark:border-gray-600 text-sm" />
            <input placeholder="Deadline (YYYY-MM-DD)" value={newJob.deadline || ''} onChange={e => setNewJob({...newJob, deadline: e.target.value})}
              className="px-3 py-2 border rounded-lg dark:bg-gray-700 dark:border-gray-600 text-sm" />
            <input placeholder="Description" value={newJob.description || ''} onChange={e => setNewJob({...newJob, description: e.target.value})}
              className="px-3 py-2 border rounded-lg dark:bg-gray-700 dark:border-gray-600 text-sm" />
            <button onClick={handleAddJob}
              className="px-4 py-2 bg-green-600 text-white rounded-lg text-sm hover:bg-green-700 transition-colors">Add Job</button>
          </div>
        </div>
      )}

      {/* Editing Modal */}
      {editingJob && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 w-full max-w-lg mx-4 space-y-3">
            <h2 className="text-lg font-semibold">Edit Job</h2>
            {['company', 'role', 'location', 'package', 'eligibility', 'deadline', 'description'].map(field => (
              <input key={field} placeholder={field} value={(editingJob as any)[field] || ''}
                onChange={e => setEditingJob({...editingJob, [field]: e.target.value})}
                className="w-full px-3 py-2 border rounded-lg dark:bg-gray-700 dark:border-gray-600 text-sm" />
            ))}
            <div className="flex gap-3">
              <button onClick={handleEditJob} className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm">Save</button>
              <button onClick={() => setEditingJob(null)} className="px-4 py-2 bg-gray-300 dark:bg-gray-600 rounded-lg text-sm">Cancel</button>
            </div>
          </div>
        </div>
      )}

      {/* Job Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {filtered.map(job => (
          <div key={job.jobId} className="bg-white dark:bg-gray-800 rounded-xl p-5 shadow-sm border border-gray-100 dark:border-gray-700 hover:shadow-md transition-all group">
            <div className="flex justify-between items-start mb-3">
              <div className="flex-1">
                <h3 className="font-semibold text-gray-900 dark:text-white">{job.role}</h3>
                <p className="text-sm text-blue-600 dark:text-blue-400 font-medium">{job.company}</p>
              </div>
              <button onClick={() => toggleSaveJob(job.jobId)}
                className={`text-xl transition-transform hover:scale-110 ${savedJobs.includes(job.jobId) ? '' : 'grayscale opacity-50'}`}>
                {savedJobs.includes(job.jobId) ? '⭐' : '☆'}
              </button>
            </div>
            <div className="space-y-2 text-sm text-gray-600 dark:text-gray-300">
              <div className="flex justify-between">
                <span>📍 {job.location}</span>
                <span className="font-semibold text-green-600 dark:text-green-400">{job.package}</span>
              </div>
              <p>🎓 {job.eligibility}</p>
              <p className="text-xs text-gray-400">📅 Deadline: {job.deadline}</p>
              <p className="text-xs text-gray-500 dark:text-gray-400 line-clamp-2">{job.description}</p>
            </div>
            <div className="flex gap-2 mt-4">
              {user && (
                hasApplied(job.jobId) ? (
                  <span className="px-4 py-2 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 rounded-lg text-sm font-medium flex-1 text-center">✓ Applied</span>
                ) : (
                  <button onClick={() => setShowApplyModal(job.jobId)}
                    className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium flex-1 transition-colors">Apply Now</button>
                )
              )}
              {showAdminPanel && (
                <div className="flex gap-1">
                  <button onClick={() => setEditingJob(job)} className="px-2 py-2 bg-yellow-500 text-white rounded-lg text-xs">✏️</button>
                  <button onClick={() => deleteJob(job.jobId)} className="px-2 py-2 bg-red-500 text-white rounded-lg text-xs">🗑️</button>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Apply Modal */}
      {showApplyModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 w-full max-w-md mx-4">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Apply for Job</h2>
            <p className="text-sm text-gray-500 mb-4">{jobs.find(j => j.jobId === showApplyModal)?.role} at {jobs.find(j => j.jobId === showApplyModal)?.company}</p>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Paste your Resume / Cover Letter</label>
            <textarea value={resumeText} onChange={e => setResumeText(e.target.value)} rows={5}
              className="w-full px-3 py-2 border rounded-lg dark:bg-gray-700 dark:border-gray-600 text-sm mb-4"
              placeholder="Paste your resume text or cover letter here..." />
            <div className="flex gap-3">
              <button onClick={() => handleApply(showApplyModal)}
                className="flex-1 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors">Submit Application</button>
              <button onClick={() => { setShowApplyModal(null); setResumeText(''); }}
                className="px-4 py-2 bg-gray-300 dark:bg-gray-600 rounded-lg text-sm">Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
