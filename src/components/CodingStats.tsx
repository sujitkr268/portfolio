"use client";

import { useEffect, useState } from "react";
import {
  ArrowUpRight,
  Code2,
  GitBranch,
  Star,
  TerminalSquare,
  Trophy,
  Users,
} from "lucide-react";
import { PROFILE } from "@/data/profile";
import MagneticButton from "./MagneticButton";
import { GithubIcon } from "./Icons";

interface LanguageSlice {
  name: string;
  count: number;
  percent: number;
}

interface LiveStatsResponse {
  github: {
    publicRepos: number | null;
    followers: number | null;
    totalStars: number | null;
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

const LANG_COLORS = ["#5E6AD2", "#94A3B8", "#3FB950", "#FACC15", "#62666D"];

const VERIFIED_BASELINE_LANGS: LanguageSlice[] = [
  { name: "JavaScript", count: 8, percent: 30 },
  { name: "TypeScript", count: 6, percent: 22 },
  { name: "Python", count: 5, percent: 19 },
  { name: "HTML", count: 4, percent: 15 },
  { name: "Java", count: 2, percent: 7 },
];

export default function CodingStats() {
  const [liveRepos, setLiveRepos] = useState<string>(
    PROFILE.githubStats.repositories
  );
  const [followers, setFollowers] = useState<number>(2);
  const [stars, setStars] = useState<number>(1);
  const [topLanguages, setTopLanguages] = useState<LanguageSlice[]>(
    VERIFIED_BASELINE_LANGS
  );
  const [lcStats, setLcStats] = useState<LiveStatsResponse["leetcode"]>({
    totalSolved: null,
    easy: null,
    medium: null,
    hard: null,
  });
  const [cfStats, setCfStats] = useState<{
    rating: number | null;
    rank: string | null;
  }>({ rating: null, rank: null });

  useEffect(() => {
    let active = true;
    fetch("/api/stats")
      .then((res) =>
        res.ok ? (res.json() as Promise<LiveStatsResponse>) : null
      )
      .then((data) => {
        if (!active || !data) return;
        if (typeof data.github.publicRepos === "number") {
          setLiveRepos(`${data.github.publicRepos} Public Repositories`);
        }
        if (typeof data.github.followers === "number") {
          setFollowers(data.github.followers);
        }
        if (typeof data.github.totalStars === "number") {
          setStars(data.github.totalStars);
        }
        if (
          Array.isArray(data.github.topLanguages) &&
          data.github.topLanguages.length > 0
        ) {
          setTopLanguages(data.github.topLanguages);
        }
        if (data.leetcode.totalSolved !== null) {
          setLcStats(data.leetcode);
        }
        if (data.codeforces.rating !== null || data.codeforces.rank !== null) {
          setCfStats({
            rating: data.codeforces.rating,
            rank: data.codeforces.rank,
          });
        }
      })
      .catch(() => {
        // Fallback to verified baseline data
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <section
      id="stats"
      className="scroll-mt-20 py-20 sm:py-24 px-4 sm:px-6 lg:px-8 border-t border-white/10"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="mb-12 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 border-b border-white/10 pb-6">
          <div>
            <span className="font-mono text-xs tracking-wider text-[#94A3B8]">
              Activity
            </span>
            <h2 className="mt-1.5 text-3xl sm:text-4xl font-bold tracking-tight text-[#FAFAFA]">
              GitHub, LeetCode &amp; Codeforces
            </h2>
          </div>
          <span className="font-mono text-xs text-zinc-400">
            HANDLE: {PROFILE.handle}
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* GitHub Live Analysis Card */}
          <div
            data-aos="zoom-in-up"
            data-aos-delay="100"
            suppressHydrationWarning
            className="lg:col-span-7 lab-card rounded-2xl p-6 sm:p-8 flex flex-col justify-between gap-6"
          >
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#5E6AD2]/30 bg-[#5E6AD2]/10 text-[#5E6AD2]">
                  <GithubIcon className="h-5 w-5" />
                </div>
                <div>
                  <div className="font-mono text-xs text-zinc-400">
                    GITHUB // @{PROFILE.username}
                  </div>
                  <h3 className="text-xl font-bold text-[#FAFAFA]">
                    Live Repository &amp; Language Telemetry
                  </h3>
                </div>
              </div>

              <MagneticButton
                href={PROFILE.social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-[#08090A] px-3.5 py-2 font-mono text-xs text-zinc-200 hover:border-[#5E6AD2]/60 hover:text-[#5E6AD2] transition-colors"
              >
                <span>VIEW GITHUB</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </MagneticButton>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="rounded-xl border border-white/10 bg-[#08090A] p-4">
                <div className="flex items-center gap-2 font-mono text-[11px] text-zinc-400">
                  <GitBranch className="h-3.5 w-3.5 text-[#5E6AD2]" />
                  REPOSITORIES
                </div>
                <div className="mt-2 text-lg font-bold tracking-tight text-[#5E6AD2]">
                  {liveRepos}
                </div>
              </div>

              <div className="rounded-xl border border-white/10 bg-[#08090A] p-4">
                <div className="flex items-center gap-2 font-mono text-[11px] text-zinc-400">
                  <Star className="h-3.5 w-3.5 text-[#94A3B8]" />
                  STARS &amp; FOLLOWERS
                </div>
                <div className="mt-2 text-lg font-bold tracking-tight text-[#94A3B8]">
                  {stars} ★ · {followers} Followers
                </div>
              </div>

              <div className="rounded-xl border border-white/10 bg-[#08090A] p-4">
                <div className="flex items-center gap-2 font-mono text-[11px] text-zinc-400">
                  <Trophy className="h-3.5 w-3.5 text-[#5E6AD2]" />
                  ACHIEVEMENTS
                </div>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {PROFILE.githubStats.achievements.map((badge) => (
                    <span
                      key={badge}
                      className="rounded border border-[#94A3B8]/30 bg-[#94A3B8]/10 px-2 py-0.5 font-mono text-[10px] text-[#94A3B8]"
                    >
                      {badge}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Live GitHub Top Languages Bar */}
            <div className="rounded-xl border border-white/10 bg-[#08090A] p-4">
              <div className="mb-3 flex items-center justify-between font-mono text-[11px] text-zinc-400">
                <span className="flex items-center gap-1.5">
                  <Users className="h-3.5 w-3.5 text-[#5E6AD2]" />
                  TOP REPOSITORY LANGUAGES
                </span>
                <span className="text-[#5E6AD2]">LIVE GITHUB API</span>
              </div>

              {topLanguages.length > 0 ? (
                <>
                  <div className="flex h-2.5 w-full overflow-hidden rounded-full bg-white/10">
                    {topLanguages.map((lang, idx) => (
                      <div
                        key={lang.name}
                        style={{
                          width: `${lang.percent}%`,
                          backgroundColor: LANG_COLORS[idx % LANG_COLORS.length],
                        }}
                        title={`${lang.name}: ${lang.percent}%`}
                      />
                    ))}
                  </div>
                  <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 font-mono text-xs">
                    {topLanguages.map((lang, idx) => (
                      <span
                        key={lang.name}
                        className="inline-flex items-center gap-1.5 text-zinc-300"
                      >
                        <span
                          className="h-2 w-2 rounded-full"
                          style={{
                            backgroundColor:
                              LANG_COLORS[idx % LANG_COLORS.length],
                          }}
                        />
                        <span>{lang.name}</span>
                        <span className="text-zinc-500">
                          {lang.percent}% ({lang.count})
                        </span>
                      </span>
                    ))}
                  </div>
                </>
              ) : (
                <div className="font-mono text-xs text-zinc-500">
                  JavaScript, TypeScript, Python, Java, SQL, HTML/CSS across 48
                  repositories.
                </div>
              )}
            </div>
          </div>

          {/* Right Column: LeetCode & Codeforces (Side-by-side on Tablet md, stacked on Mobile & Desktop) */}
          <div className="lg:col-span-5 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 gap-6">
            <div
              data-aos="zoom-in-up"
              data-aos-delay="200"
              suppressHydrationWarning
              className="lab-card group rounded-2xl p-6 sm:p-7 flex-1 flex flex-col justify-between hover:border-[#5E6AD2]/50 transition-colors"
            >
              <div className="flex items-center gap-3.5">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#5E6AD2]/30 bg-[#5E6AD2]/10 text-[#5E6AD2]">
                  <Code2 className="h-5 w-5" />
                </div>
                <div>
                  <div className="font-mono text-xs text-zinc-400">
                    LEETCODE // @{PROFILE.leetcodeUsername}
                  </div>
                  <h3 className="text-xl font-bold text-[#FAFAFA]">
                    Data Structures &amp; Algorithms
                  </h3>
                </div>
              </div>

              <p className="mt-4 text-sm text-zinc-400 leading-relaxed">
                Consistent algorithmic problem solving across graphs, dynamic
                programming, trees, and sliding-window patterns.
              </p>

              {lcStats.totalSolved !== null && (
                <div className="mt-4 flex flex-wrap gap-2 font-mono text-xs">
                  <span className="rounded-md border border-[#5E6AD2]/30 bg-[#5E6AD2]/10 px-2.5 py-1 text-[#5E6AD2] font-bold">
                    SOLVED: {lcStats.totalSolved}
                  </span>
                  {lcStats.easy !== null && (
                    <span className="rounded-md border border-white/10 bg-[#08090A] px-2.5 py-1 text-zinc-300">
                      E: {lcStats.easy} · M: {lcStats.medium ?? 0} · H:{" "}
                      {lcStats.hard ?? 0}
                    </span>
                  )}
                </div>
              )}

              <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4">
                <span className="font-mono text-xs text-[#5E6AD2]">
                  leetcode.com/u/{PROFILE.leetcodeUsername}
                </span>
                <MagneticButton
                  href={PROFILE.social.leetcode}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-[#08090A] px-3.5 py-2 font-mono text-xs text-zinc-200 hover:border-[#5E6AD2]/60 hover:text-[#5E6AD2] transition-colors"
                >
                  <span>PROFILE</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </MagneticButton>
              </div>
            </div>

            <div
              data-aos="zoom-in-up"
              data-aos-delay="300"
              suppressHydrationWarning
              className="lab-card group rounded-2xl p-6 sm:p-7 flex-1 flex flex-col justify-between hover:border-[#94A3B8]/50 transition-colors"
            >
              <div className="flex items-center gap-3.5">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#94A3B8]/30 bg-[#94A3B8]/10 text-[#94A3B8]">
                  <TerminalSquare className="h-5 w-5" />
                </div>
                <div>
                  <div className="font-mono text-xs text-zinc-400">
                    CODEFORCES // @{PROFILE.codeforcesHandle}
                  </div>
                  <h3 className="text-xl font-bold text-[#FAFAFA]">
                    Competitive Programming
                  </h3>
                </div>
              </div>

              <p className="mt-4 text-sm text-zinc-400 leading-relaxed">
                Timed contest practice sharpening speed, edge-case analysis, and
                optimal complexity under constraints.
              </p>

              {(cfStats.rating !== null || cfStats.rank !== null) && (
                <div className="mt-4 inline-flex items-center gap-2 rounded-md border border-[#94A3B8]/30 bg-[#94A3B8]/10 px-3 py-1 font-mono text-xs text-[#94A3B8]">
                  <span>
                    {cfStats.rank ? cfStats.rank.toUpperCase() : "RATING"}
                  </span>
                  {cfStats.rating !== null && (
                    <span className="font-bold">({cfStats.rating})</span>
                  )}
                </div>
              )}

              <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4">
                <span className="font-mono text-xs text-[#94A3B8]">
                  codeforces.com/profile/{PROFILE.codeforcesHandle}
                </span>
                <MagneticButton
                  href={PROFILE.social.codeforces}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-[#08090A] px-3.5 py-2 font-mono text-xs text-zinc-200 hover:border-[#94A3B8]/60 hover:text-[#94A3B8] transition-colors"
                >
                  <span>PROFILE</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </MagneticButton>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
