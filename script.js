
const h = React.createElement;
// Edit your details here
const me = {
  name: "PRAJAN LAL VA",
  intro:
    "I’m an AI Engineer and Frontend Developer who enjoys building AI applications and clean responsive websites.",
  skills: "Python, HTML, CSS, JavaScript, MySQL, MongoDB",
  projects: [
    [
      "AI Chatbot",
      [
        "AI model: NVIDIA Nemotron 3.5 Super VL",
        "API: OpenRouter",
        "Interface: Streamlit",
        "Programming: Python",
        "Database: MySQL",
      ],
    ],
    [
      "E-Commerce SuperShoppy",
      [
        "Project type: E-commerce shopping application",
        "Purpose: Lets customers browse products and shop online",
      ],
    ],
  ],
  certs: ["Python Certification", "Responsive Web Design Certification"],
};

function Project({ title, text }) {
  const [open, setOpen] = React.useState(false);
  return h(
    "article",
    null,
    h(
      "button",
      { onClick: () => setOpen(!open), "aria-expanded": open },
      title,
      h("span", null, open ? "−" : "+"),
    ),
    open &&
      (Array.isArray(text)
        ? h(
            "ul",
            null,
            text.map((line) => h("li", { key: line }, line)),
          )
        : h("p", null, text)),
  );
}

function App() {
  return h(
    "main",
    null,
    h("h1", null, me.name),
    h("p", null, me.intro),
    h(
      "section",
      { className: "skills" },
      h("h2", null, "Skills"),
      h(
        "ul",
        null,
        me.skills.split(", ").map((s) => h("li", { key: s }, s)),
      ),
    ),

    h("h2", null, "Projects"),
    me.projects.map(([t, d]) => h(Project, { key: t, title: t, text: d })),
    h("h2", null, "Certificates"),

    me.certs.map((c) =>
      h("article", { key: c }, h("h3", null, c), h("p", null, "freeCodeCamp")),
    ),
    h("h2", null, "Contact"),
    h("p", null, "Email: prajanswags@gmail.com"),
    h(
      "p",
      null,
      "Phone: ",
      h("a", { href: "tel:+917994077266" }, "+91 7994077266"),
    ),
    h(
      "p",
      null,
      "GitHub: ",
      h(
        "a",
        {
          href: "https://github.com/prajanlal",
          target: "_blank",
          rel: "noopener",
        },
        "github.com/prajanlal",
      ),
    ),
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(h(App));
