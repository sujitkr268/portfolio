import { NextResponse } from "next/server";
import { PROFILE } from "@/data/profile";

interface LanguageSlice {
  name: string;
  count: number;
  percent: number;
}

interface LiveStatsPayload {
  github: {
    publicRepos: number | null;
    followers: number | null;
    totalStars: number | null;
    mergedPrs: number | null;
    totalPrs: number | null;
    topLanguages: LanguageSlice[];
  };
  codeforces: {
    rating: number | null;
    maxRating: number | null;
    rank: string | null;
  };
  leetcode: {
    totalSolved: number | null;
    easy: number | null;
    medium: number | null;
    hard: number | null;
  };
}

export async function GET() {
  const username = PROFILE.username;
  const cfHandle = PROFILE.codeforcesHandle;
  const lcHandle = PROFILE.leetcodeUsername;

  const payload: LiveStatsPayload = {
    github: {
      publicRepos: null,
      followers: null,
      totalStars: null,
      mergedPrs: null,
      totalPrs: null,
      topLanguages: [],
    },
    codeforces: { rating: null, maxRating: null, rank: null },
    leetcode: { totalSolved: null, easy: null, medium: null, hard: null },
  };

  const [ghUserRes, ghReposRes, ghPrsRes, ghMergedRes, cfResult, lcResult] =
    await Promise.allSettled([
      fetch(`https://api.github.com/users/${username}`, {
        headers: { Accept: "application/vnd.github+json" },
        signal: AbortSignal.timeout(3500),
        next: { revalidate: 3600 },
      }).then((r) => (r.ok ? r.json() : null)),

      fetch(
        `https://api.github.com/users/${username}/repos?per_page=100&sort=updated`,
        {
          headers: { Accept: "application/vnd.github+json" },
          signal: AbortSignal.timeout(3500),
          next: { revalidate: 3600 },
        }
      ).then((r) => (r.ok ? r.json() : null)),

      fetch(
        `https://api.github.com/search/issues?q=author:${username}+type:pr&per_page=1`,
        {
          headers: { Accept: "application/vnd.github+json" },
          signal: AbortSignal.timeout(3500),
          next: { revalidate: 3600 },
        }
      ).then((r) => (r.ok ? r.json() : null)),

      fetch(
        `https://api.github.com/search/issues?q=author:${username}+type:pr+is:merged&per_page=1`,
        {
          headers: { Accept: "application/vnd.github+json" },
          signal: AbortSignal.timeout(3500),
          next: { revalidate: 3600 },
        }
      ).then((r) => (r.ok ? r.json() : null)),

    fetch(`https://codeforces.com/api/user.info?handles=${cfHandle}`, {
      signal: AbortSignal.timeout(3500),
      next: { revalidate: 3600 },
    }).then((r) => (r.ok ? r.json() : null)),

    fetch("https://leetcode.com/graphql", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        query: `query userProfile($username: String!) {
          matchedUser(username: $username) {
            submitStatsGlobal {
              acSubmissionNum {
                difficulty
                count
              }
            }
          }
        }`,
        variables: { username: lcHandle },
      }),
      signal: AbortSignal.timeout(3500),
      next: { revalidate: 3600 },
    }).then((r) => (r.ok ? r.json() : null)),
  ]);

  if (ghUserRes.status === "fulfilled" && ghUserRes.value) {
    const gh = ghUserRes.value;
    if (typeof gh.public_repos === "number") {
      payload.github.publicRepos = gh.public_repos;
    }
    if (typeof gh.followers === "number") {
      payload.github.followers = gh.followers;
    }
  }

  if (ghReposRes.status === "fulfilled" && Array.isArray(ghReposRes.value)) {
    const repos = ghReposRes.value as Array<{
      language?: string | null;
      stargazers_count?: number;
    }>;
    let stars = 0;
    const langCounts: Record<string, number> = {};
    for (const repo of repos) {
      if (typeof repo.stargazers_count === "number") {
        stars += repo.stargazers_count;
      }
      if (repo.language) {
        langCounts[repo.language] = (langCounts[repo.language] ?? 0) + 1;
      }
    }
    payload.github.totalStars = stars;
    const totalTyped = Object.values(langCounts).reduce((a, b) => a + b, 0);
    if (totalTyped > 0) {
      payload.github.topLanguages = Object.entries(langCounts)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 5)
        .map(([name, count]) => ({
          name,
          count,
          percent: Math.round((count / totalTyped) * 100),
        }));
    }
  }

  if (ghPrsRes.status === "fulfilled" && ghPrsRes.value) {
    if (typeof ghPrsRes.value.total_count === "number") {
      payload.github.totalPrs = ghPrsRes.value.total_count;
    }
  }

  if (ghMergedRes.status === "fulfilled" && ghMergedRes.value) {
    if (typeof ghMergedRes.value.total_count === "number") {
      payload.github.mergedPrs = ghMergedRes.value.total_count;
    }
  }

  if (
    cfResult.status === "fulfilled" &&
    cfResult.value?.status === "OK" &&
    Array.isArray(cfResult.value.result) &&
    cfResult.value.result[0]
  ) {
    const cf = cfResult.value.result[0];
    payload.codeforces.rating = typeof cf.rating === "number" ? cf.rating : null;
    payload.codeforces.maxRating =
      typeof cf.maxRating === "number" ? cf.maxRating : null;
    payload.codeforces.rank = typeof cf.rank === "string" ? cf.rank : null;
  }

  if (lcResult.status === "fulfilled" && lcResult.value?.data?.matchedUser) {
    const stats =
      lcResult.value.data.matchedUser.submitStatsGlobal?.acSubmissionNum;
    if (Array.isArray(stats)) {
      const findCount = (diff: string) => {
        const entry = stats.find(
          (s: { difficulty?: string; count?: number }) => s.difficulty === diff
        );
        return entry && typeof entry.count === "number" ? entry.count : null;
      };
      payload.leetcode.totalSolved = findCount("All");
      payload.leetcode.easy = findCount("Easy");
      payload.leetcode.medium = findCount("Medium");
      payload.leetcode.hard = findCount("Hard");
    }
  }

  return NextResponse.json(payload);
}
