'use client';

import { useQuery } from '@tanstack/react-query';
import { apiClient } from '@/lib/api';
import { ProtectedRoute } from '@/components/ProtectedRoute';
import { useParams } from 'next/navigation';

export default function PRsPage() {
  const params = useParams();
  const repoId = params.repoId as string;

  const { data: prs, isLoading } = useQuery({
    queryKey: ['prs', repoId],
    queryFn: () => apiClient.getRepositoryPRs(repoId),
  });

  return (
    <ProtectedRoute>
      <div>
        <h1 className="text-3xl font-bold mb-8">Pull Requests</h1>

        {isLoading ? (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          </div>
        ) : prs && prs.length > 0 ? (
          <div className="space-y-4">
            {prs.map((pr: any) => (
              <div
                key={pr.id}
                className="bg-gray-900 rounded-lg p-6 border border-gray-800 hover:border-gray-700 transition cursor-pointer"
                onClick={() => (window.location.href = `/dashboard/prs/${pr.id}`)}
              >
                <div className="flex justify-between items-start">
                  <div>
                    <h2 className="text-xl font-semibold mb-2">#{pr.githubPrId} - {pr.title}</h2>
                    <p className="text-gray-400 text-sm">{pr.description}</p>
                  </div>
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-medium ${
                      pr.status === 'OPEN'
                        ? 'bg-green-900 text-green-200'
                        : pr.status === 'MERGED'
                        ? 'bg-purple-900 text-purple-200'
                        : 'bg-red-900 text-red-200'
                    }`}
                  >
                    {pr.status}
                  </span>
                </div>
                {pr.reviews && pr.reviews.length > 0 && (
                  <div className="mt-4 pt-4 border-t border-gray-800">
                    <p className="text-sm text-gray-400">
                      {pr.reviews[0].status === 'COMPLETED'
                        ? `✓ Review completed - ${pr.reviews[0].suggestions?.length || 0} suggestions`
                        : 'Review in progress...'}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-gray-400">No pull requests yet</p>
          </div>
        )}
      </div>
    </ProtectedRoute>
  );
}
