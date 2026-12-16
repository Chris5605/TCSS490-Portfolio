"use client";

import Image from "next/image";
import { useState } from "react";

const projects = [
  {
    number: 1,
    image: "/Placeholder01.png",
    website: "https://tcss-490-portfolio.vercel.app/",
    repo: "https://github.com/Chris5605/TCSS490-Portfolio",
    title: "Portfolio Webpage",
    description:
      "A portfolio webpage showcasing my projects and ideas for the future. Check in later to see what I make!",
    reflection: "This project is still a work in progress, as it won't be able to show many more projects in a visible way. I built the webpage using Next.js, a stack I am quite familiar with, so that the only thing holding me back is my own creativity.",
    tags: ["Next.js", "React", "AI"],
  },
  {
    number: 2,
    image: "/BinarySunDistortion.png",
    website: null,
    repo: "https://github.com/Chris5605/Binary-Sun",
    title: "Binary Sun - VST Distortion Pedal",
    description:
      "I had never been fully happy with any of the virtual distortion effects I have used with my guitar, so I created my own. It comes equipped with a set of two distortion engines, one handling high frequencies and the other handling low, and it allows you to combine them for a truly unique sound.",
    reflection: 
      "This is the first project I have undertaken that truly took advantage of AI. It was unsettling at first, not being in the drivers seat, and it almost felt too easy. However, it allowed me to build out a fairly robust plugin in just a few hours, which would've probably taken weeks without help. I would like to continue to develop these plugins, especially with a more hands-on approach so that I can learn the intricacies of VST, but for now I think this is a good introduction. If you want to use the plugin yourself, go ahead! I will tweak it here and there as I use it for my own use, so stay tuned!",
    tags: ["VST", "C++", "AI"],
  },
  {
    number: 3,
    image: "/PalettePal.png",
    website: "https://palette-pal-three.vercel.app/",
    repo: "https://github.com/Chris5605/Palette-Pal",
    title: "PalettePal",
    description:
      "As a colorblind person, finding outfit colors that match can sometimes be a struggle. With Palette Pal, you can use a photo, a color, or an item from your virtual closet to get suggested color suggestions to make your outfit pop.",
    reflection: "Palette pal was intended to be a full stack project, combining the basic frontend with a backend that would allow users to save information between sessions. This hasn't been implemented yet, but I will do so pretty soon I hope.",
    tags: ["Web App", "Javascript", "AI"],
  },
  {
    number: 4,
    image: "/FatBearOrWeak01.png",
    website: "https://szbro.github.io/Project_For_Someone_Else/",
    repo: "https://github.com/SZBro/Project_For_Someone_Else",
    title: "Fat Bear or Weak",
    description:
      "A cozy top down game where players attempt to eat as much food as possible to become the fattest bear at fat bear week. Users can catch and consume a variety of food, fight other bears over strategic locations, and become the biggest bear the river has ever seen.",
    reflection: 
      "Me and Skyler brainstormed this game to be a fun passtime for us to enjoy with our girlfriends, who both like bears and cozy games. Due to me not having claude access, I left the heavy duty development to Skyler and instead focused on the gameplay, the music, and the overall experience. I really enjoyed working with Skyler, and it was nice to be able to include my human creativity with the AI's technical prowess to create a cohesive game.",
    tags: ["Web App", "Team Project", "AI"],
  },
  {
    number: 5,
    image: "/RT-Forecast.png",
    website: "https://youtu.be/GiQUQMYBAis",
    repo: "https://github.com/SZBro/rt-forecast",
    title: "RT Forecast",
    description:
      "The moonshot project to cap off this course. Me and Skyler reunited to build a project that estimates Rotten Tomatoes scores on Kalshi. We collect a massive amount of data about films, reviews, directors, genres, and more from Kaggle, Kalshi, Rotten Tomatoes, and Wikidata, and have developed priors and trained a LightGBM model to attempt to predict the scores. Ultimately, we failed, producing a winning answer roughly 48% of the time.",
    reflection: "I had a lot of fun working on this project. I was initally quite daunted by its scope, and struggled to find footing in the repository. I faced multiple setbacks, discovering that Rotten Tomatoes scraping and Kalshi Futures Training wouldn't be legal for us, causing us to have to redo a good chunk of our project timeline. Eventually though, I hit my stride and we got an incredible amount of work done. Although we didn't quite achieve what we wanted too, our data collection pipeline was quite extensive and I am proud of the entire project.",
    tags: ["Python", "Data Science", "AI"],
  },
  {
    number: 6,
    image: "/CrossStitcher.png",
    website: "https://chris5605.github.io/Cross-Sticher/",
    repo: "https://github.com/Chris5605/Cross-Sticher",
    title: "Extra Artifact 1: Cross Sticher",
    description:
      "A lightweight webapp allowing users to produce cross-stitch patterns from images. Users can select image size, number of colors, and even select what colors they have available. Patterns can be exported as PNGs or PDFs, and a preview is displayed so a user can stitch their project straight from the browser! Also works on mobile.",
    reflection: "This was my original idea for my 'for someone else' project. My girlfriend is an avid cross-stitcher, and so I designed the project to fit her specifications and feedback. All in all, I had a lot of fun developing this web app, and it proved to be a fairly simple iterative process. Overall, I think this project has been my smoothest experience with AI.",
    tags: ["Web App", "Javascript", "AI"],
  },
  {
    number: 7,
    image: "/timelineinator.png",
    website: "https://chris5605.github.io/timelineinator/",
    repo: "https://github.com/Chris5605/timelineinator",
    title: "Extra Artifact 2: Timelineinator",
    description:
      "A webapp that allows users to create interactive timelines from a set of people and events. The app allows for data to be imported and exported as csv files, as well as importing a large number of collections of intersing items, such as famous inventions, people, or novels. Additionally, people can be grouped by surname, allowing for families to be mapped out in time.", 
    reflection: "This project was conceived out of a conversation with my mom about overlapping timelines of our ancestors and world events. She helped me compile a spreadsheet of my grandparents, great grandparents, and great great grandparents, and I devloped this app around it. I added additional functionality so that other people can use it and to add some perspective onto when things happened, and overall I think it turned out pretty good!",
    tags: ["Web App", "Javascript", "AI"],
  },
];

export default function Home() {
  const [darkMode, setDarkMode] = useState(false);
  const [hoveredProject, setHoveredProject] = useState<number | null>(null);
  const [focusedProject, setFocusedProject] = useState<number | null>(null);
  const [lockedProject, setLockedProject] = useState<number | null>(null);
  const theme = darkMode
    ? {
        page: "bg-[#171815] text-[#f2f1eb]",
        border: "border-white/15",
        muted: "text-[#aaa99f]",
        frame:
          "border-white/10 bg-[#292a25] hover:bg-[#30312b]",
        frameOutline:
          "border-white/10 group-hover:border-white/20",
      }
    : {
        page: "bg-[#f6f5f1] text-[#20221f]",
        border: "border-[#20221f]/15",
        muted: "text-[#77796f]",
        frame:
          "border-[#20221f]/10 bg-[#e9e8e1] hover:bg-[#e2e1d9]",
        frameOutline:
          "border-[#20221f]/10 group-hover:border-[#20221f]/20",
      };

  return (
    <main
      className={`min-h-screen px-6 transition-colors duration-300 sm:px-10 ${theme.page}`}
    >
      <div className="mx-auto max-w-6xl">
        <header
          className={`flex items-center justify-between border-b py-6 ${theme.border}`}
        >
          <a href="#" className="text-sm font-semibold tracking-wide">
            Christopher Pihlman
          </a>
          <button
            type="button"
            role="switch"
            aria-checked={darkMode}
            aria-label="Dark mode"
            onClick={() => setDarkMode((currentMode) => !currentMode)}
            className={`relative h-8 w-14 rounded-full border transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current ${
              darkMode
                ? "border-white/20 bg-[#77796f]"
                : "border-[#20221f]/15 bg-[#e3e2da]"
            }`}
          >
            <span
              aria-hidden="true"
              className={`absolute left-1 top-1 flex size-6 items-center justify-center rounded-full bg-white text-[#20221f] shadow-sm transition-transform duration-300 ${
                darkMode ? "translate-x-6" : "translate-x-0"
              }`}
            >
              {darkMode ? (
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  className="size-4"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M20.2 15.4A8.5 8.5 0 0 1 8.6 3.8 8.5 8.5 0 1 0 20.2 15.4Z"
                  />
                </svg>
              ) : (
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  className="size-4"
                >
                  <circle cx="12" cy="12" r="4" />
                  <path
                    strokeLinecap="round"
                    d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"
                  />
                </svg>
              )}
            </span>
          </button>
        </header>

        <section className="grid gap-12 py-16 sm:py-24 md:grid-cols-[1.2fr_0.8fr] md:items-end">
          <div>
            <p
              className={`mb-5 text-xs font-medium uppercase tracking-[0.22em] ${theme.muted}`}
            >
              Portfolio · 2026
            </p>
            <h1 className="max-w-2xl text-5xl font-medium leading-[1.05] tracking-[-0.055em] sm:text-7xl">
              Sometimes, starting is the hardest part.
            </h1>
          </div>
          <div id="about" className="max-w-sm md:justify-self-end">
            <p
              className={`mb-3 text-xs font-medium uppercase tracking-[0.2em] ${theme.muted}`}
            >
              About
            </p>
            <p
              className={`text-base leading-7 ${darkMode ? "text-[#c4c3ba]" : "text-[#5e6059]"}`}
            >
              Hi, I'm Chris, a software developer with an interest in creating tools that
              change how we look at the world. In a time where every day has a new chaotic headline,
              I strive to combine my passion for technology with my love for music and the arts to 
              create projects that are both innovative and deeply human.
            </p>
          </div>
        </section>

        <section id="projects" aria-label="Project placeholders" className="pb-20">
          <div className="mb-5 flex items-center justify-between">
            <h2
              className={`text-xs font-medium uppercase tracking-[0.2em] ${theme.muted}`}
            >
              Selected work
            </h2>
            <span className={`text-xs ${theme.muted}`}>05 frames</span>
          </div>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {projects.map((project) => {
              const isLocked = lockedProject === project.number;
              const isActive =
                isLocked ||
                (lockedProject === null &&
                  (hoveredProject === project.number ||
                    focusedProject === project.number));

              return (
                <article
                  key={project.number}
                  onMouseEnter={() => setHoveredProject(project.number)}
                  onMouseLeave={() => setHoveredProject(null)}
                  onFocus={() => setFocusedProject(project.number)}
                  onBlur={(event) => {
                    const nextFocusedElement = event.relatedTarget;
                    if (
                      !(nextFocusedElement instanceof Node) ||
                      !event.currentTarget.contains(nextFocusedElement)
                    ) {
                      setFocusedProject(null);
                    }
                  }}
                  className={`group relative aspect-square overflow-hidden rounded-sm border transition-colors duration-300 ${theme.frame}`}
                >
                  {project.image && (
                    <Image
                      src={project.image}
                      alt={`Preview image for project ${project.number}`}
                      fill
                      sizes="(max-width: 767px) 100vw, 50vw"
                      className={`object-cover transition-transform duration-500 ease-out motion-reduce:transition-none motion-reduce:scale-100 ${
                        isActive ? "scale-105" : "scale-100"
                      }`}
                    />
                  )}
                  <button
                    type="button"
                    aria-label={`${isLocked ? "Unlock" : "Lock"} preview for ${project.title}`}
                    aria-pressed={isLocked}
                    onClick={() =>
                      setLockedProject((currentProject) =>
                        currentProject === project.number
                          ? null
                          : project.number,
                      )
                    }
                    className="absolute inset-0 z-10 appearance-none border-0 bg-transparent p-0 focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-white"
                  />
                  <span
                    className={`pointer-events-none absolute right-4 top-4 font-mono text-xs ${theme.muted}`}
                  >
                    0{project.number}
                  </span>
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-4 border border-dashed transition-colors ${theme.frameOutline}`}
                  />
                  <div
                    aria-hidden={!isActive}
                    style={{ opacity: isActive ? 1 : 0 }}
                    className="pointer-events-none absolute inset-0 z-20 flex flex-col justify-end overflow-y-auto bg-[#20221f]/90 p-4 text-white transition-opacity duration-500 sm:p-8 motion-reduce:transition-none"
                  >
                    <p className="mb-2 text-xs font-medium uppercase tracking-[0.2em] text-white/60">
                      Project 0{project.number}
                    </p>
                    <div className="mb-3">
                      <div className="flex items-center justify-between gap-4">
                        <h3 className="min-w-0 flex-1 text-lg font-medium leading-tight sm:text-2xl">
                          {project.title}
                        </h3>
                        <div className="flex shrink-0 gap-2">
                          {project.website ? (
                            <a
                              href={project.website}
                              target="_blank"
                              rel="noreferrer"
                              tabIndex={isActive ? 0 : -1}
                              className={`rounded-sm border border-red-400/50 px-3 py-2 text-xs font-bold text-red-300 transition-colors hover:bg-red-400/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                                isActive ? "pointer-events-auto" : "pointer-events-none"
                              }`}
                            >
                              Website
                            </a>
                          ) : (
                            <button
                              type="button"
                              disabled
                              className={`cursor-not-allowed rounded-sm border border-white/15 bg-white/5 px-3 py-2 text-xs font-bold text-white/40 ${
                                isActive ? "pointer-events-auto" : "pointer-events-none"
                              }`}
                            >
                              Website
                            </button>
                          )}
                          {project.repo ? (
                            <a
                              href={project.repo}
                              target="_blank"
                              rel="noreferrer"
                              tabIndex={isActive ? 0 : -1}
                              className={`rounded-sm border border-yellow-300/50 px-3 py-2 text-xs font-bold text-yellow-200 transition-colors hover:bg-yellow-300/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                                isActive ? "pointer-events-auto" : "pointer-events-none"
                              }`}
                            >
                              Repo
                            </a>
                          ) : (
                            <button
                              type="button"
                              disabled
                              className={`cursor-not-allowed rounded-sm border border-white/15 bg-white/5 px-3 py-2 text-xs font-bold text-white/40 ${
                                isActive ? "pointer-events-auto" : "pointer-events-none"
                              }`}
                            >
                              Repo
                            </button>
                          )}
                        </div>
                      </div>
                      <ul
                        aria-label={`${project.title} tags`}
                        className="mt-2 flex flex-wrap gap-2"
                      >
                        {project.tags.map((tag) => (
                          <li
                            key={tag}
                            className="rounded-full border border-white/25 bg-white/10 px-3 py-1 text-[10px] font-medium tracking-wide text-white/90"
                          >
                            {tag}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <p className="text-xs leading-5 text-white/80 sm:text-sm sm:leading-6">
                      {project.description}
                      <br/><br/>
                      {project.reflection}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <footer
          className={`flex items-center justify-between border-t py-5 text-xs ${theme.border} ${theme.muted}`}
        >
          <span>CHRISTOPHER PIHLMAN</span>
          <span>Made with care · 2026</span>
        </footer>
      </div>
    </main>
  );
}
