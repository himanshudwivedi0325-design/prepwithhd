import { useState } from 'react';
import { uniqueCompanies, companiesData } from '../data/companies';

const companyLogos: Record<string, string> = {
  "Tata Consultancy Services": "🔷",
  "Infosys": "🔵",
  "Wipro": "🟢",
  "Accenture": "🟣",
  "Capgemini": "🔶",
  "Cognizant": "🔹",
  "Google": "🌈",
  "Amazon": "📦",
  "Microsoft": "🪟",
};

export default function Companies() {
  const [selectedCompany, setSelectedCompany] = useState(uniqueCompanies[0]);
  const companyRounds = companiesData.filter(c => c.company === selectedCompany);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white">🏢 Company Hiring Processes</h1>

      {/* Company Selection */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
        {uniqueCompanies.map(c => (
          <button key={c} onClick={() => setSelectedCompany(c)}
            className={`p-4 rounded-xl text-center transition-all ${
              selectedCompany === c
                ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/25 scale-105'
                : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 border border-gray-200 dark:border-gray-700 hover:scale-102'
            }`}>
            <div className="text-3xl mb-1">{companyLogos[c] || '🏢'}</div>
            <p className="text-xs font-medium leading-tight">{c}</p>
          </button>
        ))}
      </div>

      {/* Company Detail */}
      {companyRounds.length > 0 && (
        <div className="space-y-4">
          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
            <div className="flex items-center gap-4 mb-4">
              <div className="text-4xl">{companyLogos[selectedCompany] || '🏢'}</div>
              <div>
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">{selectedCompany}</h2>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  {companyRounds[0]?.package} • {companyRounds[0]?.eligibility.split(',')[0]}
                </p>
              </div>
            </div>

            <div className="space-y-4 mt-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">📋 Hiring Process</h3>
              <div className="relative">
                {/* Timeline line */}
                <div className="absolute left-5 top-0 bottom-0 w-0.5 bg-blue-200 dark:bg-blue-800" />
                {companyRounds.map((round, idx) => (
                  <div key={idx} className="relative pl-14 pb-6 last:pb-0">
                    <div className="absolute left-3.5 top-0 w-3 h-3 rounded-full bg-blue-600 border-2 border-white dark:border-gray-800 shadow" />
                    <div className="bg-gray-50 dark:bg-gray-700/50 rounded-xl p-4">
                      <h4 className="font-semibold text-gray-900 dark:text-white text-sm">{round.round}</h4>
                      <p className="text-xs text-gray-600 dark:text-gray-300 mt-1"><strong>Pattern:</strong> {round.pattern}</p>
                      <p className="text-xs text-gray-600 dark:text-gray-300"><strong>Syllabus:</strong> {round.syllabus}</p>
                      {round.eligibility !== 'Cleared previous rounds' && round.eligibility !== 'Cleared Round 1' && round.eligibility !== 'Cleared Round 2' && round.eligibility !== 'Cleared technical' && round.eligibility !== 'Cleared all rounds' && round.eligibility !== 'Cleared coding' && round.eligibility !== 'Cleared onsite' && round.eligibility !== 'Final round' && round.eligibility !== 'Cleared online test' && round.eligibility !== 'Cleared OA' && round.eligibility !== 'Cleared phone screen' && (
                        <p className="text-xs text-gray-600 dark:text-gray-300"><strong>Eligibility:</strong> {round.eligibility}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Quick Info Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-sm border border-gray-100 dark:border-gray-700">
              <p className="text-xs text-gray-500 dark:text-gray-400">Total Rounds</p>
              <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">{companyRounds.length}</p>
            </div>
            <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-sm border border-gray-100 dark:border-gray-700">
              <p className="text-xs text-gray-500 dark:text-gray-400">Package</p>
              <p className="text-2xl font-bold text-green-600 dark:text-green-400">{companyRounds[0]?.package || 'Varies'}</p>
            </div>
            <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-sm border border-gray-100 dark:border-gray-700">
              <p className="text-xs text-gray-500 dark:text-gray-400">Rounds Include</p>
              <p className="text-sm font-medium text-gray-900 dark:text-white mt-1">
                {[...new Set(companyRounds.map(r => {
                  if (r.round.includes('Aptitude')) return 'Aptitude';
                  if (r.round.includes('Coding')) return 'Coding';
                  if (r.round.includes('Technical')) return 'Technical';
                  if (r.round.includes('HR')) return 'HR';
                  return 'Interview';
                }))].join(' → ')}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
