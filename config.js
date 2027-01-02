/*
 * CENTRAL CONFIG
 * --------------
 * Change any text, link, image, song, project or detail in this file.
 * Save the file and reload the page. Every tab reads from this object.
 *
 * Everything marked TODO is placeholder content. Replace it with your own.
 *
 * Images can be local paths such as "assets/avatar.png" or full https:// URLs.
 * To change the Spotify player, edit `music.embedId` (the part after /album/ or /playlist/).
 * To change a project or journal link, edit its `url`.
 */
window.SITE_CONFIG = {
  site: {
    title: "your name", // TODO
    description: "TODO: one sentence about what you do.",
    frameColor: "#111113",
    background: "#09090b"
  },

  profile: {
    name: "your name", // TODO
    handle: "@yourhandle", // TODO
    avatar: "assets/avatar.png", // TODO: replace this file with your own photo
    status: "online", // dnd | online | idle | offline
    // Optional: your Discord user id to show live status via Lanyard (https://github.com/Phineas/lanyard).
    // Leave empty to use the static name, handle, avatar and status above.
    discordUserId: "1085589893398409307",
    bio: "TODO: a short intro about you and the things you have built.",
    commissionsLabel: "commissions"
  },

  featuredTrack: {
    title: "Song title", // TODO
    artist: "Artist", // TODO
    cover: "assets/music/cover-daddy-issues.png", // TODO: your cover image
    url: "",
    expandLabel: "Open full player",
    lyricMessage: "asking the band for the lyric sheet…"
  },

  music: {
    title: "music",
    subtitle: "a few songs i keep on repeat",
    embedType: "album", // "album" or "playlist"
    embedId: "64uUQtKfndQguejYmA40lL", // TODO: your Spotify album or playlist id
    embedName: "My playlist",
    description: "TODO: describe your music taste.",
    embedHeight: 480,
    openLabel: "open in spotify",
    note: "player powered by spotify"
  },

  // Add one object per project. Copy the block below to add more.
  projects: [
    {
      id: "project-one",
      title: "Project name", // TODO
      url: "", // TODO: https://your-project.com
      sourceUrl: "", // optional: GitHub link, shows a "source" button
      date: "2026",
      metric: "", // optional headline number, e.g. "1,000+"
      metricLabel: "", // e.g. "users"
      image: "assets/banners/placeholder.svg", // TODO: your screenshot or banner
      description: "TODO: what this project is, what you built, and the result.",
      stats: [], // e.g. [{ value: "1k+", label: "users" }]
      moreStats: [],
      tags: ["tag one", "tag two"] // TODO
    }
  ],

  journal: {
    title: "journal",
    subtitle: "notes on things i've built, broken and rebuilt",
    // Add one object per post. Each string in `content` becomes a paragraph.
    posts: [
      {
        id: "first-post",
        title: "Your first post title", // TODO
        url: "",
        date: "2026-01-01",
        dateLabel: "jan 2026",
        readTime: "3 min read",
        excerpt: "TODO: a one or two sentence summary of the post.",
        content: [
          "TODO: first paragraph. This one is styled as the lead.",
          "TODO: second paragraph."
        ]
      }
    ]
  },

  more: {
    title: "more",
    subtitle: "everything else that didn't fit anywhere",
    tiles: [
      { id: "stack", title: "stack", subtitle: "languages & tools", icon: "layers" },
      { id: "contact", title: "contact", subtitle: "say hi", icon: "chat" },
      {
        id: "commissions",
        title: "commissions",
        subtitle: "work with me",
        icon: "briefcase",
        wide: true,
        action: "modal"
      }
    ],

    // `brand` must match a file name in assets/icons (without .svg).
    stack: {
      title: "stack",
      subtitle: "languages, tools and databases i build with",
      sections: [
        {
          title: "languages",
          layout: "daily",
          items: [
            { name: "JavaScript", label: "language", brand: "javascript" } // TODO
          ]
        },
        {
          title: "tools & data",
          layout: "daily",
          items: [
            { name: "Git", label: "version control", brand: "git" } // TODO
          ]
        }
      ]
    },

    contact: {
      title: "contact",
      subtitle: "have something to build? my inbox is open",
      email: "you@example.com", // TODO
      copyLabel: "copy",
      copiedLabel: "copied",
      socials: [
        {
          label: "github",
          handle: "@yourhandle", // TODO
          url: "https://github.com/", // TODO
          brand: "github",
          copy: false
        }
      ]
    },

    commissions: {
      title: "commissions",
      subtitle: "TODO: who you build for and what you offer",
      stats: [], // e.g. [{ value: "10+", label: "projects shipped" }]
      links: [], // e.g. [{ label: "my-project.com", url: "https://my-project.com" }]
      noteStrong: "TODO: a short highlight.",
      noteRest: " TODO: a bit more detail about your work.",
      servicesTitle: "what i build",
      services: [
        {
          title: "web platforms",
          text: "TODO: describe this service.",
          icon: "browserWindow"
        }
      ],
      stepsTitle: "how it works",
      steps: [
        { title: "brief", text: "tell me what you need" },
        { title: "call", text: "we scope it together" },
        { title: "proposal", text: "fixed scope, price and timeline" },
        { title: "build", text: "regular updates and previews" },
        { title: "launch", text: "handoff, docs and support" }
      ],
      paymentsTitle: "payments",
      payments: [
        { label: "card", icon: "card" },
        { label: "invoice", icon: "invoice" }
      ],
      paymentStrong: "TODO: payment note.",
      paymentRest: "",
      faqTitle: "faq",
      faqs: [
        {
          q: "how is pricing decided?",
          a: "TODO: your answer."
        }
      ],
      footerEmail: "you@example.com", // TODO
      footerDiscord: "@yourhandle", // TODO
      footerNote: "usually replies within a day"
    }
  }
};
