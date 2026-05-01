import Anthropic from '@anthropic-ai/sdk';
import { prisma } from '@/utils/prisma';

const client = new Anthropic({
  apiKey: process.env.CLAUDE_API_KEY,
});

const ANALYSIS_PROMPT = `You are an expert code reviewer. Analyze the provided code diff and identify:
1. Security vulnerabilities (SQL injection, XSS, auth flaws, etc.)
2. Performance issues (N+1 queries, memory leaks, inefficient algorithms)
3. Code quality issues (naming, complexity, duplication)
4. Best practices violations

For each issue found, provide:
- File path and line number
- Issue type (security/performance/quality/style)
- Severity (critical/warning/info)
- Clear message explaining the issue
- Suggested fix (if applicable)
- Confidence score (0-1)

Format your response as a JSON array of suggestions.`;

interface Suggestion {
  filePath: string;
  lineNumber: number;
  type: 'SECURITY' | 'PERFORMANCE' | 'QUALITY' | 'STYLE';
  severity: 'CRITICAL' | 'WARNING' | 'INFO';
  message: string;
  suggestedFix?: string;
  confidence: number;
}

export async function analyzePRDiff(diff: string): Promise<Suggestion[]> {
  try {
    const response = await client.messages.create({
      model: 'claude-3-5-sonnet-20241022',
      max_tokens: 4096,
      system: ANALYSIS_PROMPT,
      messages: [
        {
          role: 'user',
          content: `Please analyze this code diff:\n\n${diff}`,
        },
      ],
    });

    const content = response.content[0];
    if (content.type !== 'text') {
      throw new Error('Unexpected response type');
    }

    // Parse JSON from response
    const jsonMatch = content.text.match(/\[[\s\S]*\]/);
    if (!jsonMatch) {
      return [];
    }

    const suggestions = JSON.parse(jsonMatch[0]) as Suggestion[];
    return suggestions;
  } catch (error) {
    console.error('Error analyzing PR:', error);
    throw error;
  }
}

export async function fetchPRDiff(
  repoFullName: string,
  prNumber: number
): Promise<string> {
  const token = process.env.GITHUB_TOKEN;

  const response = await fetch(
    `https://api.github.com/repos/${repoFullName}/pulls/${prNumber}`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: 'application/vnd.github.v3.diff',
      },
    }
  );

  if (!response.ok) {
    throw new Error(`Failed to fetch PR diff: ${response.statusText}`);
  }

  return response.text();
}

export async function postReviewComment(
  repoFullName: string,
  prNumber: number,
  suggestions: Suggestion[]
): Promise<void> {
  const token = process.env.GITHUB_TOKEN;

  // Group suggestions by file
  const suggestionsByFile = suggestions.reduce(
    (acc, suggestion) => {
      if (!acc[suggestion.filePath]) {
        acc[suggestion.filePath] = [];
      }
      acc[suggestion.filePath].push(suggestion);
      return acc;
    },
    {} as Record<string, Suggestion[]>
  );

  // Post review comment
  const body = Object.entries(suggestionsByFile)
    .map(([file, fileSuggestions]) => {
      const criticalCount = fileSuggestions.filter((s) => s.severity === 'CRITICAL').length;
      const warningCount = fileSuggestions.filter((s) => s.severity === 'WARNING').length;

      let comment = `## 📋 Code Review: ${file}\n`;
      comment += `🔴 ${criticalCount} critical | 🟡 ${warningCount} warnings\n\n`;

      fileSuggestions.forEach((s) => {
        const icon = s.severity === 'CRITICAL' ? '🔴' : s.severity === 'WARNING' ? '🟡' : '🔵';
        comment += `${icon} **${s.type}** (Line ${s.lineNumber})\n`;
        comment += `${s.message}\n`;
        if (s.suggestedFix) {
          comment += `\n**Suggested fix:**\n\`\`\`\n${s.suggestedFix}\n\`\`\`\n`;
        }
        comment += '\n';
      });

      return comment;
    })
    .join('\n---\n');

  await fetch(`https://api.github.com/repos/${repoFullName}/issues/${prNumber}/comments`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: 'application/vnd.github.v3+json',
    },
    body: JSON.stringify({ body }),
  });
}
