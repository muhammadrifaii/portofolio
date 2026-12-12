import { useState, useMemo } from "react";
import { motion as Motion, AnimatePresence } from "motion/react";
import { FiClock, FiBookOpen, FiUsers } from "react-icons/fi";
import ShinyText from "../ShinyText/ShinyText";
import TimelineItem from "./TimelineItem";
import {
  journeyHero,
  journeyTabs,
  journeyItems,
  getJourneyByCategory,
} from "../../data/journeyData";

const TAB_ICONS = {
  linimasa: FiClock,
  pendidikan: FiBookOpen,
  organisasi: FiUsers,
};

const JourneySection = () => {
  const [activeTab, setActiveTab] = useState("linimasa");

  const visibleItems = useMemo(
    () => getJourneyByCategory(activeTab),
    [activeTab]
  );

  const counts = useMemo(
    () => ({
      linimasa: journeyItems.length,
      pendidikan: journeyItems.filter((i) => i.category === "pendidikan").length,
      organisasi: journeyItems.filter((i) => i.category === "organisasi").length,
    }),
    []
  );

  return (
    <section
      id="journey"
      className="journey mt-24 md:mt-32 py-6"
      aria-labelledby="journey-heading"
    >
      {/* Hero Header */}
      <div
        className="text-center max-w-2xl mx-auto mb-10 md:mb-12"
        data-aos="fade-up"
        data-aos-duration="900"
        data-aos-once="true"
      >
        <h2
          id="journey-heading"
          className="text-3xl sm:text-4xl font-bold mb-3 text-white"
        >
          <ShinyText
            text={journeyHero.title}
            disabled={false}
            speed={3}
            className="custom-class"
          />{" "}
          <span className="text-zinc-400 font-semibold">
            / {journeyHero.subtitle}
          </span>
        </h2>
        <p className="text-sm sm:text-base leading-relaxed text-zinc-400">
          {journeyHero.description}
        </p>
      </div>

      {/* Navigation Tabs */}
      <div
        className="flex justify-center mb-10 md:mb-12"
        data-aos="fade-up"
        data-aos-duration="900"
        data-aos-delay="150"
        data-aos-once="true"
      >
        <div
          role="tablist"
          aria-label="Kategori perjalanan"
          className="inline-flex flex-wrap items-center justify-center gap-1.5 p-1.5 rounded-2xl sm:rounded-full bg-zinc-900/80 border border-zinc-700/80 backdrop-blur-md shadow-lg"
        >
          {journeyTabs.map((tab) => {
            const isActive = activeTab === tab.id;
            const Icon = TAB_ICONS[tab.id] || FiClock;

            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-controls={`journey-panel-${tab.id}`}
                onClick={() => setActiveTab(tab.id)}
                className={`relative inline-flex items-center gap-2 px-4 sm:px-5 py-2 sm:py-2.5 rounded-full text-sm font-medium transition-colors duration-200 cursor-pointer ${
                  isActive ? "text-white" : "text-zinc-400 hover:text-zinc-200"
                }`}
              >
                {isActive && (
                  <Motion.span
                    layoutId="journeyActiveTab"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-violet-600/90 border border-violet-400/50 shadow-[0_0_20px_rgba(139,92,246,0.35)]"
                  />
                )}
                <Icon className="relative z-10 w-4 h-4 shrink-0" />
                <span className="relative z-10">{tab.label}</span>
                <span
                  className={`relative z-10 text-xs px-1.5 py-0.5 rounded-full ${
                    isActive
                      ? "bg-white/20 text-white"
                      : "bg-zinc-800 text-zinc-400"
                  }`}
                >
                  {counts[tab.id]}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Vertical Timeline Container */}
      <div className="max-w-3xl mx-auto">
        <AnimatePresence mode="wait">
          <Motion.div
            key={activeTab}
            id={`journey-panel-${activeTab}`}
            role="tabpanel"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
          >
            {visibleItems.map((item, idx) => (
              <TimelineItem
                key={item.id}
                item={item}
                index={idx}
                isLast={idx === visibleItems.length - 1}
              />
            ))}
          </Motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};

export default JourneySection;
