import "remixicon/fonts/remixicon.css";
import Dock from "./Dock/Dock";
import { VscHome, VscArchive, VscAccount, VscMilestone } from "react-icons/vsc";

const Footer = () => {
  const items = [
    {
      icon: <VscHome size={18} />,
      label: "Home",
      onClick: () =>
        document.getElementById("home")?.scrollIntoView({ behavior: "smooth" }),
    },
    {
      icon: <VscAccount size={18} />,
      label: "About Me",
      onClick: () =>
        document.getElementById("about")?.scrollIntoView({ behavior: "smooth" }),
    },
    {
      icon: <VscMilestone size={18} />,
      label: "Journey",
      onClick: () =>
        document.getElementById("journey")?.scrollIntoView({ behavior: "smooth" }),
    },
    {
      icon: <VscArchive size={18} />,
      label: "Project",
      onClick: () =>
        document.getElementById("project")?.scrollIntoView({ behavior: "smooth" }),
    },
  ];

  return (
    <footer className="mt-24 md:mt-32 pt-10 pb-8 border-t border-zinc-800/80 flex flex-col items-center relative z-10">
      <div className="w-full flex flex-col md:flex-row items-center md:justify-between gap-8 md:gap-6">
        {/* Judul */}
        <h2 className="text-2xl font-bold order-1 md:order-none text-white">
          Portofolio
        </h2>

        {/* Ikon Sosmed */}
        <div className="flex items-center gap-4 order-2 md:order-none">
          <a
            href="https://github.com/muhammadrifaii/portofolio"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="text-zinc-300 hover:text-white transition-colors"
          >
            <i className="ri-github-fill ri-2x" />
          </a>
          <a
            href="https://www.instagram.com/bungfaiq_/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="text-zinc-300 hover:text-white transition-colors"
          >
            <i className="ri-instagram-fill ri-2x" />
          </a>
          <a
            href="https://www.youtube.com/@ytbungfaiq9678"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="YouTube"
            className="text-zinc-300 hover:text-white transition-colors"
          >
            <i className="ri-youtube-fill ri-2x" />
          </a>
          <a
            href="https://www.linkedin.com/me?trk=p_mwlite_feed-secondary_nav"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="text-zinc-300 hover:text-white transition-colors"
          >
            <i className="ri-linkedin-box-fill ri-2x" />
          </a>
        </div>

        {/* Dock */}
        <div className="order-3 md:order-none pt-2 md:pt-0">
          <Dock
            items={items}
            panelHeight={52}
            baseItemSize={44}
            magnification={64}
          />
        </div>
      </div>
    </footer>
  );
};

export default Footer;
