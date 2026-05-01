'use client';

import { useAuth } from '@/hooks/useAuth';
import { useEffect } from 'react';
import { apiClient } from '@/lib/api';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user, token, logout } = useAuth();

  useEffect(() => {
    if (token) {
      apiClient.setToken(token);
    }
  }, [token]);

  if (!user) {
    return null;
  }

  return (
    <div className="flex h-screen bg-gray-950">
      {/* Sidebar */}
      <aside className="w-64 border-r border-gray-800 bg-gray-900">
        <div className="p-6">
          <h1 className="text-xl font-bold">Code Review</h1>
        </div>

        <nav className="space-y-2 px-4">
          <a
            href="/dashboard"
            className="block px-4 py-2 rounded-lg hover:bg-gray-800 transition"
          >
            Dashboard
          </a>
          <a
            href="/dashboard/repos"
            className="block px-4 py-2 rounded-lg hover:bg-gray-800 transition"
          >
            Repositories
          </a>
          <a
            href="/dashboard/settings"
            className="block px-4 py-2 rounded-lg hover:bg-gray-800 transition"
          >
            Settings
          </a>
        </nav>

        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-800">
          <div className="flex items-center gap-3 mb-4">
            {user.avatarUrl && (
              <img
                src={user.avatarUrl}
                alt={user.name}
                className="w-8 h-8 rounded-full"
              />
            )}
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium truncate">{user.name}</p>
              <p className="text-xs text-gray-400 truncate">{user.email}</p>
            </div>
          </div>
          <button
            onClick={logout}
            className="w-full px-4 py-2 text-sm bg-gray-800 hover:bg-gray-700 rounded-lg transition"
          >
            Logout
          </button>
        </div>
      </aside>

      {/* Main content */}
      <main className="flex-1 overflow-auto">
        <div className="p-8">{children}</div>
      </main>
    </div>
  );
}
