"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Search } from "lucide-react";
import { TECH_GROUPS, type TechCategoryKey } from "@/data/profile";

export default function TechMatrix() {
  const [selectedCategory, setSelectedCategory] = useState<
    TechCategoryKey | "All"
  >("All");
  const [query, setQuery] = useState("");

  const totalCount = TECH_GROUPS.reduce((sum, g) => sum + g.items.length, 0);

  const visibleGroups = TECH_GROUPS.filter(
    (g) => selectedCategory === "All" || g.category === selectedCategory
  ).map((g) => ({
    ...g,
    items: query.trim()
      ? g.items.filter((item) =>
          item.toLowerCase().includes(query.trim().toLowerCase())
        )
      : g.items,
  }));

  const categories: Array<TechCategoryKey | "All"> = [
    "All",
    ...TECH_GROUPS.map((g) => g.category),
  ];

  return (
    <section
      id="stack"
      className="scroll-mt-20 py-20 sm:py-24 px-4 sm:px-6 lg:px-8 border-t border-[#22252B]"
    >
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-8 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 border-b border-[#22252B] pb-6">
          <div>
            <span className="font-mono text-xs tracking-wider text-[#5E6AD2]">
              Tech Stack
            </span>
            <h2 className="mt-1.5 text-3xl sm:text-4xl font-bold tracking-tight text-[#F7F8F8]">
              Skills &amp; Tools
            </h2>
          </div>

          <div className="relative w-full lg:w-72">
            <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#62666D]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={`Search ${totalCount} skills...`}
              aria-label="Search tech stack"
              className="w-full rounded-lg border border-[#22252B] bg-[#121316] py-2 pl-9 pr-3 font-mono text-xs text-[#F7F8F8] placeholder:text-[#62666D] focus:border-[#5E6AD2] focus:outline-none"
            />
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="mb-8 flex flex-wrap gap-2">
          {categories.map((cat) => {
            const isSelected = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`relative rounded-lg px-3.5 py-2 font-mono text-xs transition-colors cursor-pointer ${
                  isSelected
                    ? "text-white font-semibold"
                    : "border border-[#22252B] bg-[#121316] text-[#8A8F98] hover:text-[#F7F8F8]"
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="techTabPill"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-lg bg-[#5E6AD2]"
                  />
                )}
                <span className="relative z-10">
                  {cat === "All" ? `All (${totalCount})` : cat}
                </span>
              </button>
            );
          })}
        </div>

        {/* Editorial Rows (No Heavy Repetitive Boxes) */}
        <div className="divide-y divide-[#22252B] border-y border-[#22252B]">
          {visibleGroups.map((group) => (
            <div
              key={group.category}
              className="grid grid-cols-1 md:grid-cols-12 gap-4 py-5 items-baseline"
            >
              <div className="md:col-span-4 flex items-baseline justify-between md:justify-start md:gap-3">
                <h3 className="text-sm sm:text-base font-semibold text-[#F7F8F8]">
                  {group.category}
                </h3>
                <span className="font-mono text-[11px] text-[#62666D]">
                  {group.items.length}
                </span>
              </div>

              <div className="md:col-span-8 flex flex-wrap gap-2">
                {group.items.length > 0 ? (
                  group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-md border border-[#22252B] bg-[#121316] px-3 py-1.5 font-mono text-xs text-[#F7F8F8] hover:border-[#5E6AD2]/60 transition-colors"
                    >
                      {item}
                    </span>
                  ))
                ) : (
                  <span className="font-mono text-xs text-[#62666D]">
                    No matching skills in this category.
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
