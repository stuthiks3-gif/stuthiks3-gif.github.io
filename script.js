/* ==========================================================================
   MY PERSONAL CORNER OF THE INTERNET  —  script.js

   PART 1 (top of this file)  →  YOUR CONTENT. This is the ONLY part you
                                  normally need to edit.
   PART 2 (below the big line) →  The code that draws the website.
                                  You can leave it alone.

   Tips for editing:
   - Keep the quotes "like this" and the commas , at the end of each line.
   - To ADD something, copy one whole { ... }, block and paste it below
     the last one, then change the words.
   - To REMOVE something, delete that whole { ... }, block.
   ========================================================================== */


/* ==========================================================================
   PART 1 — YOUR CONTENT  (edit freely!)
   ========================================================================== */
const SITE = {

  /* ---------- 1. HERO / BASIC PROFILE ---------- */
  profile: {
    name: "Stuthi Kanthesh Sorab",          // <- your full name
    age: 20,                                // <- your age
    birthDate: "",                          // <- OPTIONAL "YYYY-MM-DD". If filled, age updates itself every birthday!
    qualification: "B.E. in Computer Science & Engineering",
    headline: "Not just a name. A story, a mind, and a thousand ambitions.",
    intro: "I'm a computer science student from Mysuru who loves turning ideas into things you can see, click and feel. Part coder, part creative, and always becoming. This is my corner of the internet, so you can meet me properly.",
    photo: "assets/photo.jpg",              // <- your photo (replace the file, keep the name)
    photoAlt: "Portrait of Stuthi Kanthesh Sorab"
  },

  /* ---------- 2. ABOUT ME ---------- */
  about: {
    hometown: "Mysuru, Karnataka",
    intro: [
      "Hi, I'm Stuthi. I'm a twenty-year-old engineering student from Mysuru, currently studying Computer Science at SDM Institute of Technology, Ujire.",
      "I like understanding how things work and then making them look and feel beautiful. Code and creativity both live in my head, and I don't think they have to be separate."
    ],
    traits: ["Curious", "Creative", "Quick learner", "Adaptable", "Detail-oriented", "Emotionally intelligent", "Self-driven"],
    values: ["Growth", "Curiosity", "Independence", "Family", "Authenticity", "Continuous learning"],
    different: "I think in both logic and aesthetics. I can work through a stubborn algorithm and then care just as much about how the page around it looks and feels.",
    littleMore: {
      paragraphs: [
        "Away from the screen, I'm happiest with music on (BTS, mostly), a camera or notebook nearby and room to explore something new.",
        "I believe in small, steady steps and in never stopping becoming. That's the motto I live by."
      ],
      funFacts: [
        { label: "Motto", value: "Dream big, stay curious, keep learning and never stop becoming." },
        { label: "Favourite colour", value: "Purple, obviously 💜" },
        { label: "Years of learning", value: "Seventeen and counting" },
        { label: "Currently exploring", value: "Artificial Intelligence" }
      ]
    }
  },

  /* ---------- 3. EDUCATION ---------- */
  education: {
    timeline: [
      { period: "2009 – 2014", title: "Primary Schooling", place: "Navkis Educational Centre", details: "Where the learning journey began." },
      { period: "2014 – 2015", title: "School", place: "Kautilya Vidyalaya", details: "A short but important chapter of growing and exploring." },
      { period: "2015 – 2022", title: "School (up to 10th)", place: "SVEI", details: "Seven years of friendships, challenges and milestones, finishing school in 2022." },
      { period: "2022 – 2024", title: "Pre-University (PUC)", place: "Sadvidya Semi-Residential College", details: "Stepping closer to engineering and my career goals." },
      { period: "2024 – 2028", title: "B.E. in Computer Science & Engineering", place: "SDM Institute of Technology, Ujire", details: "Studying under Visvesvaraya Technological University (VTU), VTU 2022 Scheme." }
    ],

    current: {
      course: "Bachelor of Engineering (B.E.), Computer Science & Engineering",
      college: "SDM Institute of Technology, Ujire",
      university: "Visvesvaraya Technological University (VTU)",
      semester: "5th Semester",             // <- change each semester
      scheme: "VTU 2022 Scheme"
    },

    // Achievements. Each can have optional "certificates": [{ label, image }] (image opens in a new tab).
    achievements: [
      {
        title: "AI Training & Internship, Mindenious",
        period: "Jul – Sep 2026",
        detail: "Completed a month of training in Artificial Intelligence followed by a month-long AI internship with Mindenious, certified for diligence, consistency, determination, active participation and innovation. Hands-on learning that took AI from classroom theory to practice.",
        certificates: [
          { label: "Training certificate (MIND-TRN-4124)",   image: "assets/cert-training.jpg" },
          { label: "Internship certificate (MIND-INT-4124)", image: "assets/cert-internship.jpg" }
        ]
      },
      {
        title: "AI Tools Workshop, be10x",
        period: "2026",
        detail: "Attended an AI tools workshop by be10x, exploring practical AI tools and how to use them to work smarter.",
        certificates: []
      }
    ]
  },

  /* ---------- 3b. CURRENTLY LEARNING ---------- */
  // icon = any emoji.  progress (0-100) is optional; delete it to hide the bar.
  learning: [
    { icon: "🤖", name: "Artificial Intelligence", note: "Exploring how machines learn and reason" },
    { icon: "⚙️", name: "Software Engineering",    note: "Building software the right way" },
    { icon: "🕸️", name: "Computer Networks",       note: "How the internet really works" },
    { icon: "🧮", name: "Data Structures & Algorithms", note: "Sharpening problem solving" },
    { icon: "🌐", name: "Web Development",         note: "Making ideas come alive on screen" }
  ],

  /* ---------- 4. SKILLS ---------- */
  // Items WITH a level (0-100) show a progress bar. Items without one show as a tag.
  // Want bars? Change  { name: "Python" }  into  { name: "Python", level: 70, note: "Short description" }
  skills: [
    { category: "Technical Skills", icon: "💻", items: [
      { name: "Python Programming" },
      { name: "C / C++" },
      { name: "HTML" },
      { name: "CSS" },
      { name: "JavaScript" },
      { name: "DBMS" },
      { name: "Data Structures & Algorithms" },
      { name: "Artificial Intelligence" },
      { name: "Git & GitHub" },
      { name: "Web Development" },
      { name: "Problem Solving" }
    ]},
    { category: "Creative Skills", icon: "🎨", items: [
      { name: "Creative Writing" },
      { name: "Visual Designing" },
      { name: "Photography" },
      { name: "Aesthetic Design" },
      { name: "Creative Thinking" }
    ]},
    { category: "Personal & Interpersonal Skills", icon: "🌸", items: [
      { name: "Communication" },
      { name: "Active Listening" },
      { name: "Critical Thinking" },
      { name: "Adaptability" },
      { name: "Time Management" },
      { name: "Self-Learning" },
      { name: "Quick Learning" },
      { name: "Attention to Detail" },
      { name: "Emotional Intelligence" },
      { name: "Leadership Potential" },
      { name: "Curiosity & Exploration" },
      { name: "Continuous Self-Improvement" }
    ]}
  ],

  /* ---------- 5. HOBBIES & INTERESTS ---------- */
  // icon = emoji.  image = OPTIONAL picture path (e.g. "assets/music.jpg") used as the card background.
  hobbies: [
    { icon: "🎵", title: "Music & BTS",              text: "Music is my background, my mood board and my comfort. BTS has been a constant: the artistry, the honesty, the growth. (Yes, I purple you.)", image: "" },
    { icon: "💻", title: "Technology & Coding",      text: "Few things beat the moment a stubborn bug finally gives up.", image: "" },
    { icon: "📷", title: "Photography & Aesthetics", text: "I notice light, colour and small details. A good frame can say a lot.", image: "" },
    { icon: "✍️", title: "Writing & Expression",     text: "Putting messy thoughts into words helps me understand myself.", image: "" },
    { icon: "🧭", title: "Exploring New Things",     text: "New places, tools, ideas. I say yes to learning.", image: "" },
    { icon: "🌱", title: "Personal Growth",          text: "Trying to be a slightly better version of me than yesterday.", image: "" }
    // Add more: { icon: "📚", title: "Reading", text: "...", image: "" },
  ],

  /* ---------- 6. DREAMS & AMBITIONS ---------- */
  goals: {
    shortTerm: [
      "Successfully complete my Computer Science and Engineering degree",
      "Strengthen my programming and technical skills",
      "Improve my problem-solving abilities",
      "Build practical projects and gain hands-on experience",
      "Explore Artificial Intelligence and emerging technologies",
      "Develop a strong professional portfolio"
    ],
    longTerm: [
      "Become a successful and skilled software professional",
      "Establish a financially independent life",
      "Build a rewarding career in the technology industry",
      "Continuously explore, learn and adapt to new technologies",
      "Create something meaningful through my knowledge and creativity",
      "Make my dreams a reality and make my family proud"
    ],
    career: [
      "A software professional working on technology that matters",
      "Someone who keeps growing with every new technology"
    ],
    achieve: [
      "Experience new places, opportunities and adventures",
      "Prioritise personal growth, health and happiness",
      "Build a life that I genuinely love"
    ],
    becoming: "The best version of myself: an independent, confident and capable woman, good at her work and still curious about everything.",
    // ⚠ Drafted from your goals. Rewrite in your own words if you like.
    success: "Success, for me, is building a life I genuinely love: independent, growing, and making my family proud."
  },

  /* ---------- 7. MY JOURNEY (personal timeline) ---------- */
  journey: [
    { date: "2009",        title: "Kindergarten 🌱",           text: "The beginning of my educational journey. Little steps into a world of learning and discovery.", tag: "Beginning" },
    { date: "2010 – 2012", title: "Early School Years 🎨",    text: "Learning the basics, making friends and creating childhood memories.", tag: "Growing" },
    { date: "2013 – 2015", title: "Primary Education 📚",     text: "Growing, exploring new subjects and discovering new interests.", tag: "Exploring" },
    { date: "2016 – 2018", title: "Middle School ✨",          text: "New experiences, friendships, challenges and unforgettable memories.", tag: "Memories" },
    { date: "2019",        title: "A Year of Growth 🌸",       text: "Discovering new interests, building confidence and creating beautiful memories.", tag: "Growth" },
    { date: "2020 – 2022", title: "High School 🎓",            text: "Adapting to changes, overcoming challenges and completing important academic milestones.", tag: "Milestone" },
    { date: "2022 – 2024", title: "Pre-University 📖",         text: "Stepping closer to my career goals and preparing for the world of engineering.", tag: "Milestone" },
    { date: "2024",        title: "The Engineering Era Begins 💻", text: "Started my Bachelor of Engineering in Computer Science and Engineering.", tag: "New chapter" },
    { date: "2025",        title: "Second Year ⚙️",            text: "Exploring programming, databases, algorithms and core computer science concepts.", tag: "Learning" },
    { date: "2026",        title: "Third Year, Fifth Semester 🚀", text: "Continuing my B.E. in CSE under the VTU 2022 Scheme, exploring AI, Software Engineering and Computer Networks while strengthening my technical skills.", tag: "Now" },
    { date: "2026",        title: "Still Becoming Me 💜",      text: "Twenty years of life, seventeen years of learning and countless dreams waiting to become reality.", tag: "Today" }
    // Add new entries any time: { date: "2027", title: "…", text: "…", tag: "Achievement" },
  ],

  /* ---------- 8. CONTACT & SOCIAL ---------- */
  // Any link left as "" is hidden automatically. Add as many as you like.
  contact: {
    email: "stuthiks3@gmail.com",
    intro: "Whether it's a project, a collaboration, or just a hello, my inbox is open.",
    emailSubject: "Hello from your website",
    socials: [
      { name: "Instagram", url: "https://instagram.com/stu__thi" },
      { name: "GitHub",    url: "https://github.com/stuthiks3-gif" },
      { name: "LinkedIn",  url: "" }   // add your LinkedIn address here when you have one
    ]
  },

  /* ---------- 9. FOOTER ---------- */
  footer: {
    closing: "Thanks for taking a little time to know my world."
    // Your name and the current year are added automatically below it.
  }
};


/* ==========================================================================
   ==========================================================================
   PART 2 — THE ENGINE  (you don't need to edit anything below this line)
   ==========================================================================
   ========================================================================== */

/* ---------- Tiny helper functions ---------- */

// Create an element:  h("div", "my-class", "text")
function h(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

// Read a value from SITE using a path like "profile.name"
function getPath(path) {
  return path.split(".").reduce((obj, key) => (obj ? obj[key] : undefined), SITE);
}

// Empty a container, then fill it with the given elements
function fill(selector, nodes) {
  const box = document.querySelector(selector);
  if (!box) return;
  box.replaceChildren(...nodes);
}

// Work out the age (from birthDate if provided, otherwise the fixed number)
function getAge() {
  const b = SITE.profile.birthDate;
  if (b) {
    const birth = new Date(b);
    if (!isNaN(birth)) {
      const now = new Date();
      let age = now.getFullYear() - birth.getFullYear();
      const hadBirthday = now.getMonth() > birth.getMonth() ||
        (now.getMonth() === birth.getMonth() && now.getDate() >= birth.getDate());
      return hadBirthday ? age : age - 1;
    }
  }
  return SITE.profile.age;
}

// Small icons for social links
const ICONS = {
  instagram: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><path d="M17.5 6.5h.01"/></svg>',
  linkedin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>',
  github: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/></svg>',
  mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><path d="M22 6l-10 7L2 6"/></svg>',
  link: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>'
};


/* ---------- Reusable "components" ---------- */

// A pill / tag
const chip = (text) => h("span", "chip", text);

// A card with an optional emoji icon, title and text
function infoCard({ icon, title, text, image }) {
  const card = h("article", "card hobby-card reveal");
  if (image) {
    card.classList.add("has-image");
    card.style.setProperty("--card-image", `url("${image}")`);
  }
  if (icon) card.appendChild(h("div", "card-icon", icon));
  card.appendChild(h("h3", "", title));
  if (text) card.appendChild(h("p", "", text));
  return card;
}

// A skill bar row
function skillRow({ name, level, note }) {
  const row = h("div", "skill");
  const top = h("div", "skill-top");
  top.append(h("span", "skill-name", name), h("span", "skill-level", level + "%"));
  const bar = h("div", "bar");
  const fillBar = h("div", "bar-fill");
  fillBar.style.setProperty("--level", Math.max(0, Math.min(100, level)) + "%");
  bar.appendChild(fillBar);
  row.append(top, bar);
  if (note) row.appendChild(h("p", "skill-note", note));
  return row;
}

// One entry in a vertical timeline
function timelineItem({ meta, title, sub, text, tag }) {
  const item = h("div", "tl-item reveal");
  item.appendChild(h("span", "tl-dot"));
  const body = h("div", "tl-body");
  const head = h("div", "tl-meta");
  head.appendChild(h("span", "tl-date", meta));
  if (tag) head.appendChild(h("span", "tl-tag", tag));
  body.appendChild(head);
  body.appendChild(h("h3", "", title));
  if (sub) body.appendChild(h("p", "tl-sub", sub));
  if (text) body.appendChild(h("p", "", text));
  item.appendChild(body);
  return item;
}

// A titled list of bullet points (used for goals)
function listCard(title, items, icon) {
  const card = h("article", "card goal-card reveal");
  card.appendChild(h("div", "card-icon", icon));
  card.appendChild(h("h3", "", title));
  const ul = h("ul", "goal-list");
  items.forEach((t) => ul.appendChild(h("li", "", t)));
  card.appendChild(ul);
  return card;
}


/* ---------- Build every section from the SITE data ---------- */

function renderAll() {
  const { profile, about, education, learning, skills, hobbies, goals, journey, contact } = SITE;

  // Page title + brand
  document.title = `${profile.name} — Who Am I?`;
  const brand = document.getElementById("brand");
  brand.textContent = profile.name.split(" ")[0] || profile.name;

  // Plain text bindings: <p data-bind="profile.name"></p>
  document.querySelectorAll("[data-bind]").forEach((node) => {
    const v = getPath(node.dataset.bind);
    if (typeof v === "string") node.textContent = v;
  });

  /* Hero facts + photo */
  fill("#heroFacts", [
    h("li", "", `${getAge()} years old`),
    h("li", "", profile.qualification),
    h("li", "", education.current.semester)
  ]);
  renderPhoto();

  /* About */
  fill("#aboutIntro", about.intro.map((t) => h("p", "", t)));
  const facts = [
    ["Name", profile.name],
    ["Age", String(getAge())],
    ["Hometown", about.hometown],
    ["Studying", profile.qualification]
  ];
  fill("#aboutFacts", facts.flatMap(([k, v]) => [h("dt", "", k), h("dd", "", v)]));
  fill("#aboutTraits", about.traits.map(chip));
  fill("#aboutValues", about.values.map(chip));
  fill("#littleMoreText", about.littleMore.paragraphs.map((t) => h("p", "", t)));
  fill("#funFacts", about.littleMore.funFacts.map((f) => {
    const li = h("li");
    li.append(h("strong", "", f.label), h("span", "", f.value));
    return li;
  }));

  /* Education timeline */
  fill("#eduTimeline", education.timeline.map((e) =>
    timelineItem({ meta: e.period, title: e.title, sub: e.place, text: e.details })
  ));

  const c = education.current;
  const study = [
    h("p", "eyebrow", "Right now"),
    h("h3", "", c.course),
    h("p", "tl-sub", `${c.college} · ${c.university}`)
  ];
  const badges = h("div", "chips");
  badges.append(chip(c.semester), chip(c.scheme));
  study.push(badges);
  // Subjects are optional: add  subjects: ["..."]  to education.current to show them
  if (c.subjects && c.subjects.length) {
    study.push(h("h4", "", "This semester's subjects"));
    const ul = h("ul", "subject-list");
    c.subjects.forEach((s) => ul.appendChild(h("li", "", s)));
    study.push(ul);
  }
  fill("#currentStudy", study);

  fill("#achievements", education.achievements.map((a) => {
    const card = h("article", "card achievement-card reveal");
    card.appendChild(h("div", "card-icon", "🏅"));
    if (a.period) card.appendChild(h("p", "eyebrow", a.period));
    card.appendChild(h("h3", "", a.title));
    card.appendChild(h("p", "", a.detail));
    if (a.certificates && a.certificates.length) {
      const links = h("div", "cert-links");
      a.certificates.forEach((c) => {
        const link = h("a", "cert-link");
        link.href = c.image; link.target = "_blank"; link.rel = "noopener";
        const img = new Image(); img.src = c.image; img.alt = c.label; img.loading = "lazy";
        link.append(img, h("span", "", c.label));
        links.appendChild(link);
      });
      card.appendChild(links);
    }
    return card;
  }));

  /* Currently learning */
  fill("#learningGrid", learning.map((l) => {
    const card = h("article", "card learn-card reveal");
    card.appendChild(h("div", "card-icon", l.icon));
    card.appendChild(h("h3", "", l.name));
    if (l.note) card.appendChild(h("p", "", l.note));
    if (typeof l.progress === "number") {
      const bar = h("div", "bar");
      const f = h("div", "bar-fill");
      f.style.setProperty("--level", l.progress + "%");
      bar.appendChild(f);
      card.appendChild(bar);
    }
    return card;
  }));

  /* Skills */
  fill("#skillsGrid", skills.map((cat) => {
    const card = h("article", "card skill-card reveal");
    const head = h("div", "skill-head");
    head.append(h("span", "card-icon", cat.icon), h("h3", "", cat.category));
    card.appendChild(head);
    // Items with a level get a progress bar; the rest become tags
    const bars = cat.items.filter((it) => typeof it.level === "number");
    const tags = cat.items.filter((it) => typeof it.level !== "number");
    bars.forEach((it) => card.appendChild(skillRow(it)));
    if (tags.length) {
      const wrap = h("div", "chips skill-tags");
      tags.forEach((it) => wrap.appendChild(chip(it.name)));
      card.appendChild(wrap);
    }
    return card;
  }));

  /* Hobbies */
  fill("#hobbyGrid", hobbies.map(infoCard));

  /* Goals */
  fill("#goalsGrid", [
    listCard("Short-term goals", goals.shortTerm, "🌙"),
    listCard("Long-term ambitions", goals.longTerm, "✨"),
    listCard("Career aspirations", goals.career, "💼"),
    listCard("Things I want to achieve", goals.achieve, "🎯"),
    (() => {
      const card = h("article", "card goal-card goal-wide reveal");
      card.appendChild(h("div", "card-icon", "🦋"));
      card.appendChild(h("h3", "", "The person I want to become"));
      card.appendChild(h("p", "quote", goals.becoming));
      return card;
    })()
  ]);

  /* Journey */
  fill("#journeyTimeline", journey.map((j) =>
    timelineItem({ meta: j.date, title: j.title, text: j.text, tag: j.tag })
  ));

  /* Contact: only show links that actually have an address */
  const socials = [];
  if (contact.email) {
    socials.push({ name: "Email", url: `mailto:${contact.email}`, icon: "mail" });
  }
  contact.socials.filter((s) => s.url).forEach((s) => {
    const key = s.name.toLowerCase();
    const icon = ICONS[key] ? key : "link";
    socials.push({ name: s.name, url: s.url, icon });
  });
  fill("#socials", socials.map((s) => {
    const a = h("a", "social");
    a.href = s.url;
    if (!s.url.startsWith("mailto:")) { a.target = "_blank"; a.rel = "noopener noreferrer"; }
    a.setAttribute("aria-label", s.name);
    a.innerHTML = ICONS[s.icon];
    a.appendChild(h("span", "", s.name));
    return a;
  }));

  const connect = document.getElementById("connectBtn");
  if (contact.email) {
    connect.href = `mailto:${contact.email}?subject=${encodeURIComponent(contact.emailSubject || "Hello")}`;
  } else {
    connect.href = "#contact";
  }

  /* Footer: closing message + name + current year (automatic) */
  document.getElementById("signature").textContent = `${profile.name} · ${new Date().getFullYear()}`;
}

// Show the photo; if it is missing, show a pretty monogram instead
function renderPhoto() {
  const frame = document.getElementById("photoFrame");
  const { photo, photoAlt, name } = SITE.profile;
  const initials = name.split(" ").filter(Boolean).slice(0, 2).map((w) => w[0].toUpperCase()).join("");

  const monogram = () => {
    frame.replaceChildren(h("div", "monogram", initials || "✦"));
  };
  if (!photo) return monogram();

  const img = new Image();
  img.alt = photoAlt || "Portrait";
  img.onload = () => frame.replaceChildren(img);
  img.onerror = monogram;
  img.src = photo;
}


/* ---------- Dark / light theme ---------- */

function initTheme() {
  const root = document.documentElement;
  const btn = document.getElementById("themeToggle");
  btn.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    try { localStorage.setItem("theme", next); } catch (e) {}
  });
}


/* ---------- Navigation: mobile menu, active link, smooth scroll button ---------- */

function initNav() {
  const header = document.getElementById("siteHeader");
  const menuBtn = document.getElementById("menuToggle");

  menuBtn.addEventListener("click", () => {
    const open = header.classList.toggle("menu-open");
    menuBtn.setAttribute("aria-expanded", String(open));
  });
  // Close the mobile menu after tapping a link
  document.querySelectorAll("#nav a").forEach((a) =>
    a.addEventListener("click", () => {
      header.classList.remove("menu-open");
      menuBtn.setAttribute("aria-expanded", "false");
    })
  );

  // Glass effect once you scroll
  const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 30);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // "Discover My World" button
  document.getElementById("discoverBtn").addEventListener("click", () => {
    document.getElementById("about").scrollIntoView({ behavior: "smooth" });
  });

  // Highlight the nav link of the section currently on screen
  const links = [...document.querySelectorAll("#nav a")];
  if ("IntersectionObserver" in window) {
    const spy = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          links.forEach((l) => l.classList.toggle("active", l.getAttribute("href") === "#" + e.target.id));
        }
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    links.forEach((l) => {
      const target = document.querySelector(l.getAttribute("href"));
      if (target) spy.observe(target);
    });
  }
}


/* ---------- Reveal-on-scroll animation ---------- */

function initReveal() {
  const items = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    items.forEach((i) => i.classList.add("in-view"));
    return;
  }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("in-view");
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });
  items.forEach((i) => io.observe(i));
}


/* ---------- Floating sparkles in the background ---------- */

function initSparkles() {
  const canvas = document.getElementById("sparkles");
  if (!canvas || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const ctx = canvas.getContext("2d");
  let w, h2, dots;

  function resize() {
    const dpr = window.devicePixelRatio || 1;
    w = canvas.width = window.innerWidth * dpr;
    h2 = canvas.height = window.innerHeight * dpr;
    canvas.style.width = window.innerWidth + "px";
    canvas.style.height = window.innerHeight + "px";
    const count = Math.round(Math.min(90, window.innerWidth / 14));
    dots = Array.from({ length: count }, () => ({
      x: Math.random() * w, y: Math.random() * h2,
      r: (Math.random() * 1.4 + 0.4) * dpr,
      vy: (Math.random() * 0.15 + 0.03) * dpr,
      vx: (Math.random() - 0.5) * 0.06 * dpr,
      tw: Math.random() * Math.PI * 2
    }));
  }

  function frame() {
    ctx.clearRect(0, 0, w, h2);
    const light = document.documentElement.getAttribute("data-theme") === "light";
    const rgb = light ? "107,63,196" : "205,190,255";
    dots.forEach((d) => {
      d.y -= d.vy; d.x += d.vx; d.tw += 0.02;
      if (d.y < -5) { d.y = h2 + 5; d.x = Math.random() * w; }
      const a = (0.25 + 0.35 * Math.sin(d.tw)) * (light ? 0.7 : 1);
      ctx.beginPath();
      ctx.fillStyle = `rgba(${rgb},${Math.max(a, 0.05)})`;
      ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
      ctx.fill();
    });
    requestAnimationFrame(frame);
  }

  window.addEventListener("resize", resize);
  resize();
  frame();
}


/* ---------- Start everything once the page has loaded ---------- */

document.addEventListener("DOMContentLoaded", () => {
  renderAll();
  initTheme();
  initNav();
  initReveal();   // must come AFTER renderAll so new elements are observed
  initSparkles();
});
