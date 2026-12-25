import { useCallback, useEffect, useState } from 'react';
import { portfolioData } from '../data/portfolio';

const GITHUB_USER = 'dhirajkumar-09';
const CACHE_KEY = 'dhiraj_gh_merged_prs_v1';

const FALLBACK_MILESTONE = portfolioData.community.milestones.find(
  (m) => Array.isArray(m.breakdown)
);

const DEFAULT_STATE = {
  totalMergedPRs: portfolioData.community.totalMergedPRs,
  breakdown: FALLBACK_MILESTONE?.breakdown || [],
  isLive: false,
  lastSyncedAt: null,
};

function readSessionFallback() {
  try {
    const raw = window.sessionStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (
      typeof parsed?.totalMergedPRs === 'number' &&
      Array.isArray(parsed?.breakdown)
    ) {
      return parsed;
    }
  } catch {
    // ignore storage errors
  }
  return null;
}

export function useGitHubMergedPRs() {
  const [state, setState] = useState(DEFAULT_STATE);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const fetchLivePRs = useCallback(async (signal) => {
    setIsRefreshing(true);
    try {
      const response = await fetch(
        `https://api.github.com/search/issues?q=author:${GITHUB_USER}+type:pr+is:merged&per_page=100`,
        {
          headers: { Accept: 'application/vnd.github+json' },
          cache: 'no-store',
          signal,
        }
      );

      if (!response.ok) {
        const cached = readSessionFallback();
        if (cached) setState(cached);
        return;
      }

      const data = await response.json();
      if (typeof data?.total_count !== 'number' || !Array.isArray(data?.items)) {
        return;
      }

      const repoMap = new Map();
      for (const item of data.items) {
        const repoUrl = item?.repository_url;
        if (!repoUrl) continue;
        const repoName = repoUrl.split('/').pop();
        if (!repoName) continue;
        repoMap.set(repoName, (repoMap.get(repoName) || 0) + 1);
      }

      // If total_count > 100 in future, fetch additional pages cleanly (up to 300 PRs)
      if (data.total_count > 100) {
        const maxPages = Math.min(Math.ceil(data.total_count / 100), 3);
        for (let page = 2; page <= maxPages; page += 1) {
          const nextResp = await fetch(
            `https://api.github.com/search/issues?q=author:${GITHUB_USER}+type:pr+is:merged&per_page=100&page=${page}`,
            {
              headers: { Accept: 'application/vnd.github+json' },
              cache: 'no-store',
              signal,
            }
          );
          if (!nextResp.ok) break;
          const nextData = await nextResp.json();
          if (!Array.isArray(nextData?.items)) break;
          for (const item of nextData.items) {
            const repoName = item?.repository_url?.split('/').pop();
            if (repoName) repoMap.set(repoName, (repoMap.get(repoName) || 0) + 1);
          }
        }
      }

      const breakdown = Array.from(repoMap.entries())
        .map(([repo, count]) => ({ repo, count }))
        .sort((a, b) => b.count - a.count || a.repo.localeCompare(b.repo));

      const nextState = {
        totalMergedPRs: data.total_count,
        breakdown: breakdown.length > 0 ? breakdown : DEFAULT_STATE.breakdown,
        isLive: true,
        lastSyncedAt: new Date().toISOString(),
      };

      setState(nextState);
      try {
        window.sessionStorage.setItem(CACHE_KEY, JSON.stringify(nextState));
      } catch {
        // ignore storage quota
      }
    } catch {
      const cached = readSessionFallback();
      if (cached) setState(cached);
    } finally {
      setIsRefreshing(false);
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    fetchLivePRs(controller.signal);
    return () => controller.abort();
  }, [fetchLivePRs]);

  const refresh = useCallback(() => {
    fetchLivePRs();
  }, [fetchLivePRs]);

  return {
    ...state,
    isRefreshing,
    refresh,
  };
}
