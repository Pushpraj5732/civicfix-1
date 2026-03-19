import React from 'react';
import { useGetMe } from '../api/user';
import { useGetAllIssues } from '../api/issues';
import ComplaintCard from '../components/ComplaintCard';
import { LayoutDashboard, ListFilter, CheckCircle, Clock, AlertTriangle } from 'lucide-react';

const AuthorityDashboard = () => {
  const { data: user } = useGetMe();
  // Fetch issues assigned to this authority
  const { data: issues, isLoading } = useGetAllIssues({ authority_id: user?.id });

  const stats = {
    total: issues?.length || 0,
    pending: issues?.filter(i => i.status === 0).length || 0,
    inProgress: issues?.filter(i => i.status === 1).length || 0,
    resolved: issues?.filter(i => i.status === 2).length || 0,
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pt-20 pb-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
              <LayoutDashboard className="w-8 h-8 text-indigo-600" />
              Authority Dashboard
            </h1>
            <p className="mt-1 text-gray-600 dark:text-gray-400">
              Welcome back, {user?.name}! Manage grievances in your zone.
            </p>
          </div>
          <div className="bg-white dark:bg-gray-800 p-2 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
            <span className="text-sm font-medium text-gray-500 dark:text-gray-400">Zone: </span>
            <span className="text-sm font-bold text-indigo-600 dark:text-indigo-400">{user?.district || 'General'}</span>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <StatCard icon={<Clock className="text-blue-500" />} label="Total Assigned" value={stats.total} />
          <StatCard icon={<AlertTriangle className="text-red-500" />} label="Pending" value={stats.pending} />
          <StatCard icon={<Clock className="text-yellow-500" />} label="In Progress" value={stats.inProgress} />
          <StatCard icon={<CheckCircle className="text-green-500" />} label="Resolved" value={stats.resolved} />
        </div>

        {/* Issues List */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl overflow-hidden border border-gray-200 dark:border-gray-700">
          <div className="p-6 border-b border-gray-200 dark:border-gray-700 flex justify-between items-center">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
              <ListFilter className="w-5 h-5 text-indigo-500" />
              Grievances to Address
            </h2>
          </div>
          
          <div className="p-6">
            {isLoading ? (
              <div className="flex justify-center py-12">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
              </div>
            ) : issues?.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {issues.map(issue => (
                  <ComplaintCard key={issue.id} complaint={issue} />
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <p className="text-gray-500 dark:text-gray-400">No issues assigned to you yet.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

const StatCard = ({ icon, label, value }) => (
  <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-700">
    <div className="flex items-center gap-4">
      <div className="p-3 bg-gray-50 dark:bg-gray-700 rounded-xl">
        {icon}
      </div>
      <div>
        <p className="text-sm text-gray-500 dark:text-gray-400">{label}</p>
        <p className="text-2xl font-bold text-gray-900 dark:text-white">{value}</p>
      </div>
    </div>
  </div>
);

export default AuthorityDashboard;
