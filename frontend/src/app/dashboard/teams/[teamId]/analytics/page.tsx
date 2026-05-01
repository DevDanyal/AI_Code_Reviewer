'use client';

import { useQuery } from '@tanstack/react-query';
import { apiClient } from '@/lib/api';
import { ProtectedRoute } from '@/components/ProtectedRoute';
import { useParams } from 'next/navigation';

export default function AnalyticsPage() {
  const params = useParams();
  const teamId = params.teamId as string;

  const { data: team } = useQuery({
    queryKey: ['team', teamId],
    queryFn: () => apiClient.getTeam(teamId),
  });

  // Calculate analytics from reviews
  const allReviews = team?.repos?.flatMap((r: any) => r.prs?.flatMap((p: any) => p.reviews) || []) || [];
  const completedReviews = allReviews.filter((r: any) => r.status === 'COMPLETED');
  const totalSuggestions = completedReviews.reduce((sum: number, r: any) => sum + (r.suggestions?.length || 0), 0);
  const avgAnalysisTime = completedReviews.length > 0
    ? completedReviews.reduce((sum: number, r: any) => sum + (r.analysisTime || 0), 0) / completedReviews.length
    : 0;

  const suggestionsByType = completedReviews
    .flatMap((r: any) => r.suggestions || [])
    .reduce(
      (acc: Record<string, number>, s: any) => {
        acc[s.type] = (acc[s.type] || 0) + 1;
        return acc;
      },
      {}
    );

  const suggestionsBySeverity = completedReviews
    .flatMap((r: any) => r.suggestions || [])
    .reduce(
      (acc: Record<string, number>, s: any) => {
        acc[s.severity] = (acc[s.severity] || 0) + 1;
        return acc;
      },
      {}
    );

  return (
    <ProtectedRoute>
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-bold mb-2">Analytics</h1>
          <p className="text-gray-400">{team?.name} - Code Review Metrics</p>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <MetricCard
            label="Total Reviews"
            value={completedReviews.length}
            icon="📊"
          />
          <MetricCard
            label="Issues Found"
            value={totalSuggestions}
            icon="🔍"
          />
          <MetricCard
            label="Avg Analysis Time"
            value={`${(avgAnalysisTime / 1000).toFixed(2)}s`}
            icon="⚡"
          />
          <MetricCard
            label="Repositories"
            value={team?.repos?.length || 0}
            icon="📦"
          />
        </div>

        {/* Issue Breakdown */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-gray-900 rounded-lg p-6 border border-gray-800">
            <h2 className="text-xl font-semibold mb-4">Issues by Type</h2>
            <div className="space-y-3">
              {Object.entries(suggestionsByType).map(([type, count]) => (
                <div key={type} className="flex justify-between items-center">
                  <span className="text-gray-300">{type}</span>
                  <div className="flex items-center gap-2">
                    <div className="w-32 bg-gray-800 rounded-full h-2">
                      <div
                        className="bg-blue-600 h-2 rounded-full"
                        style={{
                          width: `${(count as number / totalSuggestions) * 100}%`,
                        }}
                      />
                    </div>
                    <span className="text-gray-400 text-sm w-8 text-right">{count}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-gray-900 rounded-lg p-6 border border-gray-800">
            <h2 className="text-xl font-semibold mb-4">Issues by Severity</h2>
            <div className="space-y-3">
              {Object.entries(suggestionsBySeverity).map(([severity, count]) => {
                const colors = {
                  CRITICAL: 'bg-red-600',
                  WARNING: 'bg-yellow-600',
                  INFO: 'bg-blue-600',
                };
                return (
                  <div key={severity} className="flex justify-between items-center">
                    <span className="text-gray-300">{severity}</span>
                    <div className="flex items-center gap-2">
                      <div className="w-32 bg-gray-800 rounded-full h-2">
                        <div
                          className={`h-2 rounded-full ${colors[severity as keyof typeof colors]}`}
                          style={{
                            width: `${(count as number / totalSuggestions) * 100}%`,
                          }}
                        />
                      </div>
                      <span className="text-gray-400 text-sm w-8 text-right">{count}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </ProtectedRoute>
  );
}

function MetricCard({ label, value, icon }: { label: string; value: string | number; icon: string }) {
  return (
    <div className="bg-gray-900 rounded-lg p-6 border border-gray-800">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-gray-400 text-sm">{label}</p>
          <p className="text-3xl font-bold mt-2">{value}</p>
        </div>
        <span className="text-4xl">{icon}</span>
      </div>
    </div>
  );
}
