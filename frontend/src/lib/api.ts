const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';

class APIClient {
  private token: string | null = null;

  setToken(token: string | null) {
    this.token = token;
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<T> {
    const headers: HeadersInit = {
      'Content-Type': 'application/json',
      ...options.headers,
    };

    if (this.token) {
      headers.Authorization = `Bearer ${this.token}`;
    }

    const response = await fetch(`${API_URL}${endpoint}`, {
      ...options,
      headers,
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || 'API request failed');
    }

    return response.json();
  }

  // Auth endpoints
  async getMe() {
    return this.request('/auth/me');
  }

  async logout() {
    return this.request('/auth/logout', { method: 'POST' });
  }

  async refreshToken() {
    return this.request('/auth/refresh', { method: 'POST' });
  }

  // Team endpoints
  async getTeams() {
    return this.request('/teams');
  }

  async createTeam(name: string) {
    return this.request('/teams', {
      method: 'POST',
      body: JSON.stringify({ name }),
    });
  }

  async getTeam(teamId: string) {
    return this.request(`/teams/${teamId}`);
  }

  async addRepository(teamId: string, githubUrl: string) {
    return this.request(`/teams/${teamId}/repos`, {
      method: 'POST',
      body: JSON.stringify({ githubUrl }),
    });
  }

  async removeRepository(teamId: string, repoId: string) {
    return this.request(`/teams/${teamId}/repos/${repoId}`, {
      method: 'DELETE',
    });
  }

  // Repository endpoints
  async getRepositoryPRs(repoId: string) {
    return this.request(`/repos/${repoId}/prs`);
  }

  // PR endpoints
  async getPR(prId: string) {
    return this.request(`/prs/${prId}`);
  }

  // Review endpoints
  async getReview(reviewId: string) {
    return this.request(`/reviews/${reviewId}`);
  }

  async approveSuggestion(reviewId: string, suggestionId: string) {
    return this.request(`/reviews/${reviewId}/suggestions/${suggestionId}/action`, {
      method: 'POST',
      body: JSON.stringify({ status: 'APPROVED' }),
    });
  }

  async dismissSuggestion(reviewId: string, suggestionId: string) {
    return this.request(`/reviews/${reviewId}/suggestions/${suggestionId}/action`, {
      method: 'POST',
      body: JSON.stringify({ status: 'DISMISSED' }),
    });
  }
}

export const apiClient = new APIClient();
