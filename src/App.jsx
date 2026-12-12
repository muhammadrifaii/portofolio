import { useState, useEffect } from "react";
import ProfileCard from "./components/ProfileCard/ProfileCard";
import ShinyText from "./components/ShinyText/ShinyText";
import BlurText from "./components/BlurText/BlurText";
import { listTools, listProyek } from "./data";
import ChromaGrid from "./components/ChromaGrid/ChromaGrid";
import ProjectModal from "./components/ProjectModal/ProjectModal";
import Aurora from "./components/Aurora/Aurora";
import Lanyard from "./components/Lanyard/Lanyard";
import JourneySection from "./components/Journey/JourneySection";
import { FiMail, FiMapPin, FiArrowUpRight, FiDownload, FiChevronDown, FiChevronUp } from "react-icons/fi";
import AOS from "aos";
// import ChatRoom from "./components/ChatRoom";
import "aos/dist/aos.css";

AOS.init({
  once: true,
});

const INITIAL_VISIBLE_PROJECTS = 6;

function App() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [showAllProjects, setShowAllProjects] = useState(false);

  const hasMoreProjects = listProyek.length > INITIAL_VISIBLE_PROJECTS;
  const visibleProjects = showAllProjects
    ? listProyek
    : listProyek.slice(0, INITIAL_VISIBLE_PROJECTS);

  const handleToggleProjects = () => {
    if (showAllProjects) {
      setShowAllProjects(false);
      document.getElementById("project")?.scrollIntoView({ behavior: "smooth" });
    } else {
      setShowAllProjects(true);
    }
  };

  const handleProjectClick = (project) => {
    setSelectedProject(project);
  };

  const handleCloseModal = () => {
    setSelectedProject(null);
  };

  useEffect(() => {
    const isReload =
      performance.getEntriesByType("navigation")[0]?.type === "reload";

    if (isReload && window.location.hash) {
      window.history.replaceState(
        null,
        "",
        window.location.pathname + window.location.search
      );
      window.scrollTo(0, 0);
    }
  }, []);

  return (
    <>
      <div className="absolute top-0 left-0 w-full h-full -z-10 pointer-events-none">
        <Aurora
          colorStops={["#577870", "#1F97A6", "#127B99"]}
          blend={0.5}
          amplitude={1.0}
          speed={0.5}
        />
      </div>

      <main className="w-full">
        {/* Hero Section */}
        <section className="hero grid md:grid-cols-2 items-center pt-6 md:pt-10 pb-8 gap-10 md:gap-8 grid-cols-1">
          <div className="animate__animated animate__fadeInUp animate__delay-3s">
            <div className="flex items-center gap-3 mb-6 bg-zinc-800/90 border border-zinc-700/80 w-fit px-4 py-3 rounded-2xl shadow-sm">
              <img
                src="./assets/faiq1.jpg"
                alt="Muhammad Rifa'i"
                className="w-10 h-10 object-cover rounded-lg shrink-0"
              />
              <q className="text-sm sm:text-base text-zinc-200">
                Avoid or just undertake it
              </q>
            </div>

            <h1 className="text-4xl sm:text-5xl font-bold mb-5 leading-tight">
              <ShinyText
                text="Hi I'm Muhammad Rifa'i"
                disabled={false}
                speed={3}
                className="custom-class"
              />
            </h1>

            <BlurText
              text="A passionate application and web developer dedicated to crafting modern, high-performance digital experiences through innovative and user-friendly solutions."
              delay={120}
              animateBy="words"
              direction="top"
              className="mb-7 text-zinc-300 leading-relaxed max-w-xl"
            />

            <div className="flex flex-wrap items-center sm:gap-4 gap-3">
              <a
                href="./assets/CV.pdf"
                download="Muhammad_Rifa'i_CV.pdf"
                className="inline-flex items-center justify-center font-semibold bg-[#1a1a1a] py-3.5 px-6 rounded-full border border-zinc-700 hover:bg-[#242424] hover:border-zinc-500 transition-all duration-200"
              >
                <ShinyText
                  text="Download CV"
                  disabled={false}
                  speed={3}
                  className="custom-class"
                />
              </a>

              <a
                href="#project"
                className="inline-flex items-center justify-center font-semibold bg-[#1a1a1a] py-3.5 px-6 rounded-full border border-zinc-700 hover:bg-[#242424] hover:border-zinc-500 transition-all duration-200"
              >
                <ShinyText
                  text="Explore My Projects"
                  disabled={false}
                  speed={3}
                  className="custom-class"
                />
              </a>
            </div>
          </div>

          <div className="w-full flex justify-center md:justify-end animate__animated animate__fadeInUp animate__delay-4s">
            <ProfileCard
              name="Muhammad Rifa'i"
              title="Web Developer"
              handle="muhammadRifai"
              status="Online"
              contactText="Contact Me"
              avatarUrl="./assets/faiq2.jpg"
              showUserInfo={true}
              enableTilt={true}
              enableMobileTilt={false}
              onContactClick={() =>
                document
                  .getElementById("contact")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
            />
          </div>
        </section>

        {/* About Section */}
        <section
          className="mt-16 md:mt-24 mx-auto w-full rounded-3xl border-[5px] border-violet-500/40 shadow-[0_0_30px_rgba(168,85,247,0.35)] bg-gradient-to-br from-[#0a0a0a] via-[#111111] to-[#1a1a1a] p-6 sm:p-8 md:p-10"
          id="about"
        >
          <div
            className="flex flex-col md:flex-row items-center justify-between gap-8 md:gap-10"
            data-aos="fade-up"
            data-aos-duration="1000"
            data-aos-once="true"
          >
            {/* Kolom kiri */}
            <div className="w-full md:basis-7/12 pb-8 md:pb-0 md:pr-8 border-b md:border-b-0 md:border-r border-violet-500/30">
              <div className="text-left">
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-5">
                  About Me
                </h2>

                <BlurText
                  text="I’m Muhammad Rifa'i, a full-stack developer passionate about building modern, high-performance applications with an intuitive user experience. I enjoy working with the latest technologies like Artificial Intelligence, Machine Learning, and cloud-based development, blending creativity with precision to deliver impactful solutions. With over three years of experience and more than 20 completed projects, I’m committed to helping users and businesses grow in the digital era through functional, aesthetic, and scalable digital products."
                  delay={80}
                  animateBy="words"
                  direction="top"
                  className="text-base md:text-lg leading-relaxed mb-8 text-zinc-300"
                />

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-center sm:text-left mb-6">
                  <div>
                    <p className="text-3xl md:text-4xl font-semibold text-white mb-1">
                      20<span className="text-violet-500">+</span>
                    </p>
                    <p className="text-sm text-zinc-300">Project Finished</p>
                  </div>
                  <div>
                    <p className="text-3xl md:text-4xl font-semibold text-white mb-1">
                      3<span className="text-violet-500">+</span>
                    </p>
                    <p className="text-sm text-zinc-300">Years of Experience</p>
                  </div>
                  <div
                    data-aos="fade-up"
                    data-aos-duration="1000"
                    data-aos-delay="300"
                    data-aos-once="true"
                  >
                    <p className="text-3xl md:text-4xl font-semibold text-white mb-1">
                      3.61<span className="text-violet-500">/4.00</span>
                    </p>
                    <p className="text-sm text-zinc-300">GPA</p>
                  </div>
                </div>

                <ShinyText
                  text="Working with heart, creating with mind."
                  disabled={false}
                  speed={3}
                  className="text-sm md:text-base text-violet-400"
                />
              </div>
            </div>

            {/* Kolom kanan */}
            <div className="w-full md:basis-5/12 flex justify-center items-center overflow-hidden">
              <Lanyard position={[0, -0.15, 9.8]} fov={22} gravity={[0, -40, 0]} />
            </div>
          </div>
        </section>

        {/* Journey / Perjalanan */}
        <JourneySection />

        {/* Tools & Technologies */}
        <section className="tools mt-24 md:mt-32">
          <h2
            className="text-3xl sm:text-4xl font-bold mb-3"
            data-aos="fade-up"
            data-aos-duration="1000"
            data-aos-once="true"
          >
            Tools &amp; Technologies
          </h2>
          <p
            className="w-full sm:w-3/4 md:w-2/5 text-base leading-relaxed text-zinc-400"
            data-aos="fade-up"
            data-aos-duration="1000"
            data-aos-delay="200"
            data-aos-once="true"
          >
            My Professional Skills
          </p>

          <div className="tools-box mt-10 md:mt-14 grid lg:grid-cols-4 md:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-4">
            {listTools.map((tool) => (
              <div
                key={tool.id}
                data-aos="fade-up"
                data-aos-duration="800"
                data-aos-delay={tool.dad}
                data-aos-once="true"
                className="flex items-center gap-4 p-4 border border-zinc-700/90 rounded-xl bg-zinc-900/60 backdrop-blur-md hover:bg-zinc-800/80 hover:border-zinc-500 hover:-translate-y-0.5 transition-all duration-300 group shadow-lg"
              >
                <img
                  src={tool.gambar}
                  alt={tool.nama}
                  className="w-14 h-14 object-contain bg-zinc-800 p-2 rounded-lg shrink-0 group-hover:bg-zinc-900 transition-colors duration-300"
                />
                <div className="flex flex-col min-w-0">
                  <div className="truncate">
                    <ShinyText
                      text={tool.nama}
                      disabled={false}
                      speed={3}
                      className="text-base sm:text-lg font-semibold block truncate"
                    />
                  </div>
                  <p className="text-sm text-zinc-400 truncate">{tool.ket}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Project Section */}
        <section className="proyek mt-24 md:mt-32 py-8" id="project">
          <h2
            className="text-center text-3xl sm:text-4xl font-bold mb-3"
            data-aos="fade-up"
            data-aos-duration="1000"
            data-aos-once="true"
          >
            Project
          </h2>
          <p
            className="text-base leading-relaxed text-center text-zinc-400 max-w-2xl mx-auto"
            data-aos="fade-up"
            data-aos-duration="1000"
            data-aos-delay="200"
            data-aos-once="true"
          >
            Showcasing a selection of projects that reflect my skills,
            creativity, and passion for building meaningful digital experiences.
          </p>

          <div className="proyek-box mt-12">
            <div
              style={{ height: "auto", position: "relative" }}
              data-aos="fade-up"
              data-aos-duration="1000"
              data-aos-delay="300"
              data-aos-once="true"
            >
              <ChromaGrid
                items={visibleProjects}
                onItemClick={handleProjectClick}
                radius={500}
                damping={0.45}
                fadeOut={0.6}
                ease="power3.out"
              />
            </div>

            {hasMoreProjects && (
              <div className="mt-10 flex justify-center">
                <button
                  type="button"
                  onClick={handleToggleProjects}
                  aria-expanded={showAllProjects}
                  className="inline-flex items-center justify-center gap-2 font-semibold bg-[#1a1a1a] py-3.5 px-7 rounded-full border border-zinc-700 hover:bg-[#242424] hover:border-violet-500/60 transition-all duration-200 cursor-pointer"
                >
                  <ShinyText
                    text={
                      showAllProjects
                        ? "Show Less"
                        : `Show All Projects (+${listProyek.length - INITIAL_VISIBLE_PROJECTS})`
                    }
                    disabled={false}
                    speed={3}
                    className="custom-class"
                  />
                  {showAllProjects ? (
                    <FiChevronUp className="w-4 h-4 text-violet-400" />
                  ) : (
                    <FiChevronDown className="w-4 h-4 text-violet-400" />
                  )}
                </button>
              </div>
            )}
          </div>
        </section>

        {/* Contact Section */}
        <section className="kontak mt-24 md:mt-32 py-4" id="contact">
          <h2
            className="text-3xl sm:text-4xl mb-3 font-bold text-center"
            data-aos="fade-up"
            data-aos-duration="1000"
            data-aos-once="true"
          >
            Contact &amp; Chat
          </h2>
          <p
            className="text-base leading-relaxed text-center mb-10 text-zinc-400 max-w-xl mx-auto"
            data-aos="fade-up"
            data-aos-duration="1000"
            data-aos-delay="200"
            data-aos-once="true"
          >
            Get in touch with me for collaborations, opportunities, or project
            inquiries.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 items-stretch">
            {/* Direct Contact & Availability Card (ChatRoom tetap tersedia di components/ChatRoom.jsx) */}
            <div
              className="bg-zinc-800/90 border border-zinc-700/80 p-6 sm:p-8 rounded-xl flex flex-col justify-between gap-6"
              data-aos="fade-up"
              data-aos-duration="1000"
              data-aos-delay="300"
              data-aos-once="true"
            >
              {/* <ChatRoom /> */}
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-900 border border-zinc-700 text-xs font-medium text-emerald-400 mb-5">
                  <span className="w-2 h-2 rounded-full bg-emerald-400" />
                  Available for opportunities
                </div>

                <h3 className="text-2xl font-bold text-white mb-3">
                  Let&apos;s work together
                </h3>
                <p className="text-zinc-300 text-sm sm:text-base leading-relaxed mb-6">
                  Feel free to reach out for full-stack web development, AI/ML
                  integration, or IoT engineering projects. I&apos;ll respond as
                  soon as possible.
                </p>

                <div className="space-y-4">
                  <a
                    href="mailto:rissoppa21@gmail.com"
                    className="flex items-center gap-3.5 p-3.5 rounded-lg bg-zinc-900/70 border border-zinc-700/70 hover:border-violet-500/60 transition-colors group"
                  >
                    <div className="w-10 h-10 rounded-lg bg-zinc-800 flex items-center justify-center text-violet-400 shrink-0">
                      <FiMail size={18} />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs text-zinc-400">Email</p>
                      <p className="text-sm sm:text-base font-medium text-white truncate">
                        rissoppa21@gmail.com
                      </p>
                    </div>
                    <FiArrowUpRight className="text-zinc-400 group-hover:text-white transition-colors shrink-0" />
                  </a>

                  <div className="flex items-center gap-3.5 p-3.5 rounded-lg bg-zinc-900/70 border border-zinc-700/70">
                    <div className="w-10 h-10 rounded-lg bg-zinc-800 flex items-center justify-center text-violet-400 shrink-0">
                      <FiMapPin size={18} />
                    </div>
                    <div>
                      <p className="text-xs text-zinc-400">Focus Areas</p>
                      <p className="text-sm sm:text-base font-medium text-white">
                        Web Development, AI/ML &amp; IoT
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-5 border-t border-zinc-700/80 flex flex-wrap items-center justify-between gap-3">
                <a
                  href="./assets/CV.pdf"
                  download="Muhammad_Rifa'i_CV.pdf"
                  className="inline-flex items-center gap-2 text-sm font-medium text-violet-400 hover:text-violet-300 transition-colors"
                >
                  <FiDownload size={16} />
                  <span>Download Resume (PDF)</span>
                </a>
                <div className="flex items-center gap-3 text-zinc-400">
                  <a
                    href="https://github.com/muhammadrifaii/portofolio"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub"
                    className="hover:text-white transition-colors"
                  >
                    <i className="ri-github-fill ri-xl" />
                  </a>
                  <a
                    href="https://www.instagram.com/bungfaiq__"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram"
                    className="hover:text-white transition-colors"
                  >
                    <i className="ri-instagram-fill ri-xl" />
                  </a>
                  <a
                    href="https://www.youtube.com/@ytbungfaiq9678"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="YouTube"
                    className="hover:text-white transition-colors"
                  >
                    <i className="ri-youtube-fill ri-xl" />
                  </a>
                  <a
                    href="https://www.linkedin.com/in/muhammad-rifa-i-616363344/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                    className="hover:text-white transition-colors"
                  >
                    <i className="ri-linkedin-box-fill ri-xl" />
                  </a>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div>
              <form
                action="https://formsubmit.co/rissoppa21@gmail.com"
                method="POST"
                className="bg-zinc-800/90 border border-zinc-700/80 p-6 sm:p-8 lg:p-10 w-full rounded-xl h-full flex flex-col justify-between"
                autoComplete="off"
                data-aos="fade-up"
                data-aos-duration="1000"
                data-aos-delay="400"
                data-aos-once="true"
              >
                <div className="flex flex-col gap-5">
                  <div className="flex flex-col gap-2">
                    <label
                      htmlFor="contact-name"
                      className="text-sm font-semibold text-zinc-200"
                    >
                      Full Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      name="Name"
                      placeholder="Input Name..."
                      className="w-full bg-zinc-900/60 border border-zinc-600 px-3.5 py-2.5 rounded-lg text-white placeholder:text-zinc-400 focus:outline-none focus:border-violet-500 transition-colors"
                      required
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label
                      htmlFor="contact-email"
                      className="text-sm font-semibold text-zinc-200"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      name="Email"
                      placeholder="Input Email..."
                      className="w-full bg-zinc-900/60 border border-zinc-600 px-3.5 py-2.5 rounded-lg text-white placeholder:text-zinc-400 focus:outline-none focus:border-violet-500 transition-colors"
                      required
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label
                      htmlFor="message"
                      className="text-sm font-semibold text-zinc-200"
                    >
                      Message
                    </label>
                    <textarea
                      name="message"
                      id="message"
                      rows="5"
                      placeholder="Message..."
                      className="w-full bg-zinc-900/60 border border-zinc-600 px-3.5 py-2.5 rounded-lg text-white placeholder:text-zinc-400 focus:outline-none focus:border-violet-500 transition-colors resize-y"
                      required
                    ></textarea>
                  </div>
                  <div className="pt-2">
                    <button
                      type="submit"
                      className="font-semibold bg-[#1a1a1a] py-3.5 px-6 rounded-full w-full cursor-pointer border border-zinc-700 hover:bg-[#242424] hover:border-zinc-500 transition-all duration-200"
                    >
                      <ShinyText
                        text="Send"
                        disabled={false}
                        speed={3}
                        className="custom-class"
                      />
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </section>
      </main>

      <ProjectModal
        isOpen={!!selectedProject}
        onClose={handleCloseModal}
        project={selectedProject}
      />
    </>
  );
}

export default App;
