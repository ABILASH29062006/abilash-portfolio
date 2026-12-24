// =====================================================
// PORTFOLIO CONTENT
// Add or edit skills and projects in these arrays.
// =====================================================


 const skills = [
  {
    name: "HTML",
    icon: "5",
    level: "Intermediate",
    description: "Page structure and semantic markup"
  },
  {
    name: "CSS",
    icon: "✦",
    level: "Intermediate",
    description: "Styling and responsive layouts"
  },
  {
    name: "JavaScript",
    icon: "JS",
    level: "Beginner",
    description: "Programming and interactive web pages"
  },
  {
    name: "Python",
    icon: "Py",
    level: "Intermediate",
    description: "Programming fundamentals"
  },
  {
    name: "React",
    icon: "⚛",
    level: "Beginner",
    description: "Building user interfaces"
  },
  {
    name: "Bootstrap",
    icon: "B",
    level: "Beginner",
    description: "Responsive web design"
  },
  {
    name: "SQL",
    icon: "DB",
    level: "Beginner",
    description: "Database queries"
  },
  {
    name: "Git & GitHub",
    icon: "GH",
    level: "Beginner",
    description: "Version control and repositories"
  }
];
  


// To add a skill, copy one object above and edit its name, icon and description.

const projects = [
  {
    name: "Responsive Pizza Website",
    description: "A simple pizza website created during my HTML and CSS training, with a focus on layout, styling, and responsive design.",
    technologies: ["HTML", "CSS"],
    category: "WEB DESIGN",
    visualClass: "pizza-visual",
    visual: '<div class="pizza-label">DELICIOUS<br><b>PIZZA</b><span>Fresh • Hot • Tasty</span></div><div class="pizza-emoji">🍕</div>',
    link: "https://abilash29062006.github.io/pizza-house/",
    linkText: "View Project"
  },
  {
    name: "CareerForge",
    description: "A developing student platform concept for skill assessment, learning roadmaps, project opportunities, and career growth.",
    technologies: ["In development", "Student platform"],
    category: "ACADEMIC PROJECT",
    visualClass: "career-visual",
    visual: '<div class="career-icon">✧</div><div class="career-title">Career<span>Forge</span></div><div class="career-subtitle">LEARN · BUILD · GROW</div>',
    link: "#contact",
    linkText: "Ask me about this project"
  }
];

// To add a project, copy one object above and update its details.
// Use a real project URL in "link" when you publish that project.

const contactDetails = {
  email: "lashabi712@gmail.com",
  github: "https://github.com/ABILASH29062006",
  linkedin: "https://www.linkedin.com/in/abi-lash-08a962331/"
};

// Render skills
const skillList = document.querySelector("#skill-list");

skillList.innerHTML = skills.map(skill => `
  <div class="skill">
    <span class="skill-level">${skill.level}</span>
    <div>
      <strong>${skill.name}</strong>
      <small>${skill.description}</small>
    </div>
  </div>
`).join("");

// Render projects
const projectGrid = document.querySelector("#project-grid");

projectGrid.innerHTML = projects.map((project, index) => `
  <article class="project-card">
    <div class="project-visual ${project.visualClass}">
      ${project.visual}
    </div>
    <div class="project-content">
      <div class="project-topline">
        <span class="project-type">${project.category}</span>
        <span class="project-number">${String(index + 1).padStart(2, "0")}</span>
      </div>
      <h3>${project.name}</h3>
      <p>${project.description}</p>
      <div class="chips">
        ${project.technologies.map(tech => `<span>${tech}</span>`).join("")}
      </div>
      <a class="text-link" href="${project.link}" target="${project.link.startsWith("#") ? "_self" : "_blank"}" rel="noreferrer">
        ${project.linkText} <span>↗</span>
      </a>
    </div>
  </article>
`).join("");

// Render contact details
const contactList = document.querySelector("#contact-list");

contactList.innerHTML = `
  <div class="contact-item">
    <span class="contact-icon">✉</span>
    <div>
      <small>Email</small>
      <a href="mailto:${contactDetails.email}">${contactDetails.email}</a>
    </div>
  </div>
  <div class="contact-item">
    <span class="contact-icon">⌘</span>
    <div>
      <small>GitHub</small>
      <a href="${contactDetails.github}" target="_blank" rel="noreferrer">github.com/ABILASH29062006</a>
    </div>
  </div>
  <div class="contact-item">
    <span class="contact-icon">in</span>
    <div>
      <small>LinkedIn</small>
      <a href="${contactDetails.linkedin}" target="_blank" rel="noreferrer">linkedin.com/in/abi-lash-08a962331</a>
    </div>
  </div>
  <p class="contact-tip">Feel free to contact me about internships, opportunities, collaborations, or project ideas.</p>
`;

// Mobile navigation
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

navLinks.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// Automatically update the copyright year
document.querySelector("#year").textContent = new Date().getFullYear();
