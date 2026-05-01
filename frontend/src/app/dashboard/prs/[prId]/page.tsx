'use client';

import { useQuery } from '@tanstack/react-query';
import { apiClient } from '@/lib/api';
import { ProtectedRoute } from '@/components/ProtectedRoute';
import { useParams } from 'next/navigation';
import Editor from '@monaco-editor/react';
import { useState } from 'react';

export default function PRReviewPage() {
  const params = useParams();
  const prId = params.prId as string;
  const [selectedFile, setSelectedFile] = useState<string | null>(null);

  const { data: pr, isLoading } = useQuery({
    queryKey: ['pr', prId],
    queryFn: () => apiClient.getPR(prId),
  });

  if (isLoading) {
    return (
      <ProtectedRoute>
        <div className="text-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
        </div>
      </ProtectedRoute>
    );
  }

  if (!pr) {
    return (
      <ProtectedRoute>
        <div className="text-center py-12">
          <p className="text-gray-400">PR not found</p>
        </div>
      </ProtectedRoute>
    );
  }

  const review = pr.reviews?.[0];
  const suggestions = review?.suggestions || [];
  const fileGroups = suggestions.reduce(
    (acc: Record<string, any[]>, s: any) => {
      if (!acc[s.filePath]) acc[s.filePath] = [];
      acc[s.filePath].push(s);
      return acc;
    },
    {}
  );

  const currentFile = selectedFile || Object.keys(fileGroups)[0];
  const currentSuggestions = fileGroups[currentFile] || [];

  return (
    <ProtectedRoute>
      <div className="space-y-6">
        {/* PR Header */}
        <div className="bg-gray-900 rounded-lg p-6 border border-gray-800">
          <div className="flex justify-between items-start mb-4">
            <div>
              <h1 className="text-3xl font-bold mb-2">#{pr.githubPrId} - {pr.title}</h1>
              <p className="text-gray-400">{pr.description}</p>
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

          {review && (
            <div className="flex gap-4 text-sm">
              <div>
                <span className="text-gray-400">Status:</span>
                <span className="ml-2 font-semibold">
                  {review.status === 'COMPLETED' ? '✓ Completed' : 'In Progress'}
                </span>
              </div>
              {review.analysisTime && (
                <div>
                  <span className="text-gray-400">Analysis time:</span>
                  <span className="ml-2 font-semibold">{(review.analysisTime / 1000).toFixed(2)}s</span>
                </div>
              )}
              <div>
                <span className="text-gray-400">Issues found:</span>
                <span className="ml-2 font-semibold">{suggestions.length}</span>
              </div>
            </div>
          )}
        </div>

        {/* Review Content */}
        {suggestions.length > 0 ? (
          <div className="grid grid-cols-3 gap-6">
            {/* File List */}
            <div className="col-span-1">
              <div className="bg-gray-900 rounded-lg border border-gray-800 overflow-hidden">
                <div className="p-4 border-b border-gray-800">
                  <h2 className="font-semibold">Files with Issues</h2>
                </div>
                <div className="divide-y divide-gray-800">
                  {Object.entries(fileGroups).map(([file, fileSuggestions]: [string, any[]]) => (
                    <button
                      key={file}
                      onClick={() => setSelectedFile(file)}
                      className={`w-full text-left px-4 py-3 transition ${
                        currentFile === file
                          ? 'bg-blue-900 text-blue-100'
                          : 'hover:bg-gray-800'
                      }`}
                    >
                      <div className="text-sm font-mono truncate">{file}</div>
                      <div className="text-xs text-gray-400 mt-1">
                        {fileSuggestions.length} issue{fileSuggestions.length !== 1 ? 's' : ''}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Suggestions */}
            <div className="col-span-2 space-y-4">
              {currentSuggestions.map((suggestion: any) => (
                <SuggestionCard
                  key={suggestion.id}
                  suggestion={suggestion}
                  reviewId={review.id}
                />
              ))}
            </div>
          </div>
        ) : (
          <div className="bg-gray-900 rounded-lg p-12 border border-gray-800 text-center">
            <p className="text-gray-400 mb-2">✓ No issues found</p>
            <p className="text-sm text-gray-500">Great code quality!</p>
          </div>
        )}
      </div>
    </ProtectedRoute>
  );
}

function SuggestionCard({ suggestion, reviewId }: { suggestion: any; reviewId: string }) {
  const [isApproving, setIsApproving] = useState(false);

  const handleApprove = async (status: 'APPROVED' | 'DISMISSED') => {
    setIsApproving(true);
    try {
      if (status === 'APPROVED') {
        await apiClient.approveSuggestion(reviewId, suggestion.id);
      } else {
        await apiClient.dismissSuggestion(reviewId, suggestion.id);
      }
      // Refresh page or update state
      window.location.reload();
    } catch (error) {
      console.error('Error updating suggestion:', error);
    } finally {
      setIsApproving(false);
    }
  };

  const severityColor = {
    CRITICAL: 'bg-red-900 text-red-200',
    WARNING: 'bg-yellow-900 text-yellow-200',
    INFO: 'bg-blue-900 text-blue-200',
  };

  const typeIcon = {
    SECURITY: '🔒',
    PERFORMANCE: '⚡',
    QUALITY: '✨',
    STYLE: '🎨',
  };

  return (
    <div className="bg-gray-900 rounded-lg p-6 border border-gray-800">
      <div className="flex justify-between items-start mb-4">
        <div className="flex gap-3">
          <span className="text-2xl">{typeIcon[suggestion.type as keyof typeof typeIcon]}</span>
          <div>
            <div className="flex gap-2 items-center mb-2">
              <span className={`px-2 py-1 rounded text-xs font-semibold ${severityColor[suggestion.severity as keyof typeof severityColor]}`}>
                {suggestion.severity}
              </span>
              <span className="text-sm text-gray-400">{suggestion.type}</span>
            </div>
            <p className="font-semibold">Line {suggestion.lineNumber}</p>
          </div>
        </div>
        <span className="text-xs text-gray-400">
          Confidence: {(suggestion.confidence * 100).toFixed(0)}%
        </span>
      </div>

      <p className="text-gray-300 mb-4">{suggestion.message}</p>

      {suggestion.suggestedFix && (
        <div className="mb-4 bg-gray-800 rounded p-3">
          <p className="text-xs text-gray-400 mb-2">Suggested fix:</p>
          <pre className="text-sm text-gray-200 overflow-x-auto">
            <code>{suggestion.suggestedFix}</code>
          </pre>
        </div>
      )}

      <div className="flex gap-2">
        <button
          onClick={() => handleApprove('APPROVED')}
          disabled={isApproving || suggestion.status !== 'PENDING'}
          className="px-4 py-2 bg-green-900 hover:bg-green-800 disabled:opacity-50 rounded text-sm font-semibold transition"
        >
          ✓ Approve
        </button>
        <button
          onClick={() => handleApprove('DISMISSED')}
          disabled={isApproving || suggestion.status !== 'PENDING'}
          className="px-4 py-2 bg-gray-800 hover:bg-gray-700 disabled:opacity-50 rounded text-sm font-semibold transition"
        >
          ✕ Dismiss
        </button>
      </div>

      {suggestion.status !== 'PENDING' && (
        <p className="text-xs text-gray-400 mt-2">
          Status: {suggestion.status}
        </p>
      )}
    </div>
  );
}
