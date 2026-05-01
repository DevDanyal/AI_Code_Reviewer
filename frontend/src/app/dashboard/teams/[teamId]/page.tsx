'use client';

import { useQuery } from '@tanstack/react-query';
import { apiClient } from '@/lib/api';
import { ProtectedRoute } from '@/components/ProtectedRoute';
import { useParams } from 'next/navigation';

export default function RepositoriesPage() {
  const params = useParams();
  const teamId = params.teamId as string;

  const { data: team, isLoading } = useQuery({
    queryKey: ['team', teamId],
    queryFn: () => apiClient.getTeam(teamId),
  });

  return (
    <ProtectedRoute>
      <div>
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold">{team?.name} - Repositories</h1>
          <button className="px-6 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg font-semibold transition">
            Add Repository
          </button>
        </div>

        {isLoading ? (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          </div>
        ) : team?.repos && team.repos.length > 0 ? (
          <div className="space-y-4">
            {team.repos.map((repo: any) => (
              <div
                key={repo.id}
                className="bg-gray-900 rounded-lg p-6 border border-gray-800 hover:border-gray-700 transition cursor-pointer"
                onClick={() => (window.location.href = `/dashboard/repos/${repo.id}/prs`)}
              >
                <div className="flex justify-between items-start">
                  <div>
                    <h2 className="text-xl font-semibold mb-2">{repo.name}</h2>
                    <p className="text-gray-400 text-sm">{repo.url}</p>
                  </div>
                  {repo.language && (
                    <span className="px-3 py-1 bg-gray-800 rounded-full text-xs font-medium">
                      {repo.language}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-gray-400">No repositories yet</p>
          </div>
        )}
      </div>
    </ProtectedRoute>
  );
}
