/* =====================================================================
   ALL OF YOUR WEBSITE'S WORDS AND PICTURES LIVE IN THIS ONE FILE.
   You never need to touch index.html, style.css or app.js.

   To add a project:
     1. Make a folder for its pictures, e.g.  images/my-robot/
     2. Copy one of the { ... } blocks below, paste it into the list,
        and change the text.
     3. "slug" is the short name used in the web address
        (lowercase, no spaces, e.g. "my-robot"). Every slug must be unique.

   The "body" of a project is a list of blocks, shown top to bottom:
     { text: "A paragraph..." }
     { heading: "A small heading" }
     { image: "images/x/photo.jpg", caption: "What this shows" }
     { images: ["a.jpg", "b.jpg"], caption: "Two or three side by side" }
     { youtube: "VIDEO_ID" }        (the part after watch?v= in a YouTube link)
     { vimeo: "VIDEO_ID" }
     { links: [ { label: "GitHub", url: "https://..." } ] }

   Watch the commas: every { ... } block in a list is followed by a comma.
   ===================================================================== */

const SITE = {
  name: "Your Name",
  tagline: "Designer · Engineer · Tinkerer",

  about: {
    image: "images/about/portrait.jpg",
    text: [
      "Write a short paragraph about who you are and what you care about.",
      "A second paragraph about what you want to explore at the Media Lab, and why.",
    ],
    links: [
      { label: "Email", url: "mailto:you@example.com" },
      { label: "CV (PDF)", url: "images/about/cv.pdf" },
      { label: "GitHub", url: "https://github.com/" },
    ],
  },

  // Each section becomes a heading on the home page and in the side column.
  // Rename, add or remove sections freely.
  sections: [
    {
      id: "projects",
      title: "Projects",
      items: [
        {
          slug: "project-one",
          title: "Project One",
          year: "2026",
          role: "Design, fabrication, code",
          summary: "One line describing the project.",
          cover: "images/project-one/cover.jpg",
          body: [
            { text: "What is it, and what question were you trying to answer? Two or three sentences is plenty to start." },
            { image: "images/project-one/1.jpg", caption: "Caption describing the first image." },
            { heading: "Process" },
            { text: "How you made it: what you tried, what failed, what you learned." },
            { images: ["images/project-one/2.jpg", "images/project-one/3.jpg"], caption: "Early prototype (left) and final version (right)." },
            { links: [{ label: "Source code", url: "https://github.com/" }] },
          ],
        },
        {
          slug: "project-two",
          title: "Project Two",
          year: "2025",
          summary: "One line describing the project.",
          cover: "images/project-two/cover.jpg",
          body: [
            { text: "Describe the project here." },
            { image: "images/project-two/1.jpg", caption: "Caption." },
          ],
        },
        {
          slug: "project-three",
          title: "Project Three",
          year: "2025",
          summary: "One line describing the project.",
          cover: "images/project-three/cover.jpg",
          body: [
            { text: "Describe the project here." },
          ],
        },
      ],
    },
    {
      id: "personal",
      title: "Personal",
      items: [
        {
          slug: "personal-one",
          title: "Personal Work One",
          year: "2026",
          summary: "Photography, writing, music, side experiments…",
          cover: "images/personal-one/cover.jpg",
          body: [
            { text: "Describe it here." },
            { images: ["images/personal-one/1.jpg", "images/personal-one/2.jpg", "images/personal-one/3.jpg"], caption: "A row of three." },
          ],
        },
        {
          slug: "personal-two",
          title: "Personal Work Two",
          year: "2024",
          summary: "One line.",
          cover: "images/personal-two/cover.jpg",
          body: [
            { text: "Describe it here." },
          ],
        },
      ],
    },
  ],
};
