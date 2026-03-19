import React from 'react';
import { useGetAllIssues } from '../api/issues';
import { useGetAllUsers } from '../api/user';
import { Shield, Users, FileText, Activity } from 'lucide-react';
import ComplaintCard from '../components/ComplaintCard';

const AdminDashboard = () => {
  const { data: issues, isLoading: issuesLoading } = useGetAllIssues();
  const { data: users, isLoading: usersLoading } = useGetAllUsers();

  const stats = {
    totalIssues: issues?.length || 0,
    totalUsers: users?.length || 0,
    resolvedIssues: issues?.filter(i => i.status === 2).length || 0,
    pendingIssues: issues?.filter(i => i.status === 0).length || 0,
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pt-20 pb-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
            <Shield className="w-8 h-8 text-red-600" />
            Admin Control Panel
          </h1>
          <p className="mt-1 text-gray-600 dark:text-gray-400">
            System-wide overview and management.
          </p>
        </div>

        {/* stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <AdminStatCard icon={<FileText className="text-blue-500" />} label="All Grievances" value={stats.totalIssues} />
          <AdminStatCard icon={<Users className="text-purple-500" />} label="Registered Users" value={stats.totalUsers} />
          <AdminStatCard icon={<Activity className="text-yellow-500" />} label="Pending Actions" value={stats.pendingIssues} />
          <AdminStatCard icon={<Shield className="text-green-500" />} label="Resolved Global" value={stats.resolvedIssues} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Recent Issues */}
          <div className="lg:col-span-2 bg-white dark:bg-gray-800 rounded-2xl shadow-xl overflow-hidden border border-gray-200 dark:border-gray-700">
            <div className="p-6 border-b border-gray-200 dark:border-gray-700">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white">Recent Global Issues</h2>
            </div>
            <div className="p-6">
              {issuesLoading ? (
                 <p>Loading...</p>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {issues?.slice(0, 4).map(issue => (
                    <ComplaintCard key={issue.id} complaint={issue} />
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* User List summary */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl overflow-hidden border border-gray-200 dark:border-gray-700">
            <div className="p-6 border-b border-gray-200 dark:border-gray-700">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white">Registered Users</h2>
            </div>
            <div className="p-6">
              {usersLoading ? (
                <p>Loading...</p>
              ) : (
                <div className="space-y-4">
                  {users?.slice(0, 8).map(user => (
                    <div key={user.id} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                      <div>
                        <p className="font-medium text-gray-900 dark:text-white">{user.name}</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">{user.email}</p>
                      </div>
                      <span className={`px-2 py-0.5 rounded-full text-[10px] uppercase font-bold ${
                        user.role === 2 ? 'bg-red-100 text-red-700' : 
                        user.role === 1 ? 'bg-blue-100 text-blue-700' : 
                        'bg-gray-100 text-gray-700'
                      }`}>
                        {user.role === 2 ? 'Admin' : user.role === 1 ? 'Auth' : 'User'}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const AdminStatCard = ({ icon, label, value }) => (
  <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-700">
    <div className="flex items-center gap-4">
      {icon}
      <div>
        <p className="text-sm text-gray-500 dark:text-gray-400">{label}</p>
        <p className="text-2xl font-bold text-gray-900 dark:text-white">{value}</p>
      </div>
    </div>
  </div>
);

export default AdminDashboard;
