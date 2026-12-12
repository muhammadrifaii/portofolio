import { motion as Motion } from "motion/react";
import { FiBookOpen, FiUsers, FiCalendar, FiBookmark } from "react-icons/fi";

const TimelineItem = ({ item, index, isLast }) => {
  const isEducation = item.category === "pendidikan";
  const Icon = isEducation ? FiBookOpen : FiUsers;

  return (
    <Motion.article
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.35,
        delay: index * 0.08,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={`relative pl-10 sm:pl-14 ${isLast ? "pb-0" : "pb-8 sm:pb-10"} group`}
    >
      {/* Vertical connector line */}
      {!isLast && (
        <span
          aria-hidden="true"
          className="absolute left-[15px] sm:left-[19px] top-10 bottom-0 w-px bg-gradient-to-b from-violet-500/60 via-violet-500/25 to-zinc-800"
        />
      )}

      {/* Timeline node indicator */}
      <span
        aria-hidden="true"
        className="absolute left-0 top-1 flex h-8 w-8 sm:h-10 sm:w-10 items-center justify-center rounded-full bg-zinc-900 border-2 border-violet-500/60 text-violet-400 shadow-[0_0_15px_rgba(168,85,247,0.28)] group-hover:scale-110 group-hover:border-violet-400 group-hover:text-violet-300 transition-all duration-300"
      >
        <Icon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
      </span>

      {/* Timeline Card */}
      <div className="rounded-2xl border border-zinc-700/80 bg-gradient-to-br from-[#0e0e11] via-[#131318] to-[#1a1a20] p-5 sm:p-6 shadow-lg transition-all duration-300 group-hover:border-violet-500/60 group-hover:-translate-y-0.5 group-hover:shadow-[0_10px_30px_-10px_rgba(168,85,247,0.25)]">
        {/* Top Meta Row */}
        <div className="flex flex-wrap items-center justify-between gap-2.5 mb-3">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-zinc-800/90 border border-zinc-700 text-xs font-medium text-zinc-300">
            <FiCalendar className="w-3.5 h-3.5 text-violet-400 shrink-0" />
            <span>{item.period}</span>
          </span>

          <span
            className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium border ${
              isEducation
                ? "bg-violet-500/10 border-violet-500/30 text-violet-300"
                : "bg-teal-500/10 border-teal-500/30 text-teal-300"
            }`}
          >
            {item.categoryLabel}
          </span>
        </div>

        {/* Title & Subtitle */}
        <div className="mb-2">
          <h3 className="text-lg sm:text-xl font-bold text-white group-hover:text-violet-300 transition-colors">
            {item.institution}
          </h3>
          {item.subtitle && (
            <p className="text-xs sm:text-sm text-zinc-400 mt-0.5">
              {item.subtitle}
            </p>
          )}
        </div>

        {/* Role / Program Studi */}
        <p className="text-sm sm:text-base font-semibold text-violet-400 mb-3">
          {item.role}
        </p>

        {/* Description */}
        <p className="text-sm sm:text-base text-zinc-300 leading-relaxed mb-4">
          {item.description}
        </p>

        {/* Highlights */}
        {item.highlights && item.highlights.length > 0 && (
          <div className="flex flex-wrap gap-2 pt-3 border-t border-zinc-800/90">
            {item.highlights.map((highlight) => (
              <span
                key={highlight}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-zinc-900/80 border border-zinc-700/80 text-xs font-medium text-zinc-200"
              >
                <FiBookmark className="w-3 h-3 text-violet-400 shrink-0" />
                <span>{highlight}</span>
              </span>
            ))}
          </div>
        )}
      </div>
    </Motion.article>
  );
};

export default TimelineItem;
