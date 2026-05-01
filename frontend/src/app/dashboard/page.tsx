'use client';

import { useQuery } from '@tanstack/react-query';
import { apiClient } from '@/lib/api';
import { ProtectedRoute } from '@/components/ProtectedRoute';

export default function DashboardPage() {
  const { data: teams, isLoading } = useQuery({
    queryKey: ['teams'],
    queryFn: () => apiClient.getTeams(),
  });

  return (
    <ProtectedRoute>
      <div>
        <h1 className="text-3xl font-bold mb-8">Dashboard</h1>

        {isLoading ? (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          </div>
        ) : teams && teams.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {teams.map((team: any) => (
              <div
                key={team.id}
                className="bg-gray-900 rounded-lg p-6 border border-gray-800 hover:border-gray-700 transition cursor-pointer"
                onClick={() => (window.location.href = `/dashboard/teams/${team.id}`)}
              >
                <h2 className="text-xl font-semibold mb-2">{team.name}</h2>
                <p className="text-gray-400 text-sm mb-4">
                  {team.repos?.length || 0} repositories
                </p>
                <div className="flex gap-2">
                  <span className="inline-block px-3 py-1 bg-blue-900 text-blue-200 rounded-full text-xs font-medium">
                    {team.plan}
                  </span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-gray-400 mb-4">No teams yet</p>
            <a
              href="/dashboard/teams/new"
              className="inline-block px-6 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg font-semibold transition"
            >
              Create Team
            </a>
          </div>
        )}
      </div>
    </ProtectedRoute>
  );
}
