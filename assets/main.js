const projectGrid = document.querySelector("#project-grid");
const projectCount = document.querySelector("#project-count");
const filterButtons = [...document.querySelectorAll(".filter-button")];
let allProjects = [];

function createProjectCard(project) {
  const tags = (project.tags || []).map(tag => `<span>${escapeHtml(tag)}</span>`).join("");
  const art = project.visual === "bars"
    ? '<div class="art-bars"><span></span><span></span><span></span><span></span><span></span></div>'
    : '<div class="art-orbit"></div><div class="art-letters">SR</div>';
  return `
    <article class="project-card">
      <div class="project-art project-art-${escapeHtml(project.visual || "orbit")}">
        ${art}
        <span class="art-caption">${escapeHtml(project.artLabel || "ENGINEERING PROJECT")}</span>
      </div>
      <div class="project-body">
        <div class="project-topline">
          <span>${escapeHtml(project.category || "Engineering")}</span>
          <span class="project-status">${escapeHtml(project.status || "Documented")}</span>
        </div>
        <h3>${escapeHtml(project.title)}</h3>
        <p>${escapeHtml(project.summary)}</p>
        <div class="project-bottom">
          <div class="project-tags">${tags}</div>
          <a class="project-link" href="${safeUrl(project.repository)}" target="_blank" rel="noreferrer">Repository ↗</a>
        </div>
      </div>
    </article>`;
}

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, character => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[character]);
}

function safeUrl(value) {
  try {
    const url = new URL(value);
    return url.protocol === "https:" ? escapeHtml(url.href) : "#";
  } catch {
    return "#";
  }
}

function renderProjects(filter = "All") {
  const visible = filter === "All"
    ? allProjects
    : allProjects.filter(project => project.category === filter);
  projectGrid.innerHTML = visible.length
    ? visible.map(createProjectCard).join("")
    : '<div class="project-loading">No projects in this category yet.</div>';
  projectCount.textContent = String(visible.length).padStart(2, "0") + " PROJECTS";
}

async function loadProjects() {
  try {
    const response = await fetch("data/projects.json", { cache: "no-store" });
    if (!response.ok) throw new Error("Project data could not be loaded.");
    const payload = await response.json();
    allProjects = Array.isArray(payload.projects) ? payload.projects : [];
    renderProjects();
  } catch (error) {
    projectGrid.innerHTML = '<div class="project-loading">Project archive could not load. Check data/projects.json.</div>';
    projectCount.textContent = "ARCHIVE OFFLINE";
    console.error(error);
  }
}

filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    filterButtons.forEach(item => item.classList.remove("active"));
    button.classList.add("active");
    renderProjects(button.dataset.filter || "All");
  });
});

const menuToggle = document.querySelector("#menu-toggle");
const nav = document.querySelector("#main-nav");
menuToggle?.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  menuToggle.textContent = isOpen ? "×" : "☰";
});
nav?.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuToggle?.setAttribute("aria-expanded", "false");
  if (menuToggle) menuToggle.textContent = "☰";
}));

document.querySelector("#year").textContent = new Date().getFullYear();
loadProjects();