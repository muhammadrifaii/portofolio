import {
  SiPython,
  SiReact,
  SiTypescript,
  SiTailwindcss,
  SiLeaflet,
  SiSupabase,
  SiArduino,
  SiVite,
  SiEspressif,
  SiVuedotjs,
  SiNodedotjs,
  SiExpress,
  SiSqlite,
} from "react-icons/si";
import { FiCpu, FiWifi, FiTrendingUp, FiShoppingBag } from "react-icons/fi";

const TECH_ICON_MAP = {
  Python: SiPython,
  "AI / RAG": FiCpu,
  IoT: FiWifi,
  Arduino: SiArduino,
  ESP: SiEspressif,
  React: SiReact,
  "React 19": SiReact,
  TypeScript: SiTypescript,
  "Tailwind CSS": SiTailwindcss,
  Vite: SiVite,
  AutoGluon: FiTrendingUp,
  "Machine Learning": FiCpu,
  Leaflet: SiLeaflet,
  Supabase: SiSupabase,
  "Vue 3": SiVuedotjs,
  "Node.js": SiNodedotjs,
  Express: SiExpress,
  SQLite: SiSqlite,
  "E-Commerce": FiShoppingBag,
};

/**
 * Shared technology badge pills rendered in ChromaGrid cards and ProjectModal.
 */
const ProjectBadges = ({ badges, variant = "card" }) => {
  if (!badges || badges.length === 0) return null;

  const isModal = variant === "modal";

  return (
    <div
      className={`flex flex-wrap items-center gap-1.5 ${
        isModal ? "gap-2" : "mt-auto pt-2"
      }`}
    >
      {badges.map((badge) => {
        const Icon = TECH_ICON_MAP[badge];
        return (
          <span
            key={badge}
            className={
              isModal
                ? "inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-zinc-800 border border-zinc-700 text-violet-300"
                : "inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-white/10 border border-white/15 text-zinc-200"
            }
          >
            {Icon && (
              <Icon
                className={
                  isModal
                    ? "w-3.5 h-3.5 text-violet-400 shrink-0"
                    : "w-3 h-3 text-violet-300 shrink-0"
                }
              />
            )}
            <span>{badge}</span>
          </span>
        );
      })}
    </div>
  );
};

export default ProjectBadges;
