// JavaScript for Projects Page
/* global bootstrap */
let portfolioData = null;
// eslint-disable-next-line no-unused-vars
let currentFilter = "all";

document.addEventListener("DOMContentLoaded", async () => {
  await loadData();
  if (portfolioData) {
    displayProjects(portfolioData.projects);
    setupFilters();
    setupModal();
  }
});

async function loadData() {
  try {
    const response = await fetch("data/data.json");
    portfolioData = await response.json();
    if (!response.ok) throw new Error("Error loading data");
  } catch (error) {
    console.error("Error loading data:", error);
  }
}

function displayProjects(projects) {
  const container = document.getElementById("projects-container");
  if (!container) {
    return;
  }

  container.innerHTML = "";

  if (projects.length === 0) {
    container.innerHTML =
      '<p class="text-center text-secondary">No projects found</p>';
    return;
  }

  projects.forEach((project) => {
    const col = document.createElement("div");
    col.className = "col-lg-4 col-md-6 mb-4";

    col.innerHTML = `
      <div class="project-card h-100" data-id="${project.id}">
        <div class="project-image">
          <img src="${project.icon}" alt="${project.title}" class="project-icon-img" />
        </div>
        <div class="project-content">
          <div class="d-flex justify-content-between align-items-start mb-3">
            <h3 class="h5 mb-0">${project.title}</h3>
            <span class="badge bg-primary">${project.year}</span>
          </div>
          <p class="text-secondary">${project.description}</p>
          <div class="project-tech mt-3">
            ${project.technologies
              .slice(0, 3)
              .map((t) => `<span class="tech-tag">${t}</span>`)
              .join("")}
            ${project.technologies.length > 3 ? `<span class="tech-tag">+${project.technologies.length - 3}</span>` : ""}
          </div>
        </div>
      </div>
    `;

    col.querySelector(".project-card").addEventListener("click", () => {
      showModal(project);
    });

    container.appendChild(col);
  });
}

function setupFilters() {
  const buttons = document.querySelectorAll(".filter-btn");

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      buttons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      const filter = btn.getAttribute("data-filter");
      currentFilter = filter;

      if (filter === "all") {
        displayProjects(portfolioData.projects);
      } else {
        const filtered = portfolioData.projects.filter(
          (p) => p.category === filter,
        );
        displayProjects(filtered);
      }
    });
  });
}

function setupModal() {
  const modalElement = document.getElementById("projectModal");
  if (!modalElement) {
    return;
  }

  modalElement.addEventListener("click", (e) => {
    if (e.target === modalElement) {
      const bsModal = bootstrap.Modal.getInstance(modalElement);
      if (bsModal) {
        bsModal.hide();
      }
    }
  });
}

function showModal(project) {
  if (!project) {
    return;
  }

  document.getElementById("modalProjectTitle").textContent = project.title;
  document.getElementById("modalProjectYear").textContent = project.year;
  document.getElementById("modalProjectCategory").textContent =
    project.category.toUpperCase();
  document.getElementById("modalProjectDescription").textContent =
    project.fullDescription;

  const highlightsList = document.getElementById("modalProjectHighlights");
  if (highlightsList) {
    highlightsList.innerHTML = project.highlights
      .map((h) => `<li>${h}</li>`)
      .join("");
  }

  const techContainer = document.getElementById("modalProjectTech");
  if (techContainer) {
    techContainer.innerHTML = project.technologies
      .map((t) => `<span class="tech-tag me-2 mb-2">${t}</span>`)
      .join("");
  }

  const linksContainer = document.getElementById("modalProjectLinks");
  if (linksContainer) {
    let linksHTML = "";
    if (project.github && project.github !== "#") {
      linksHTML += `<a href="${project.github}" class="btn btn-outline-primary me-2" target="_blank">
        <i class="fab fa-github me-2"></i>View Code
      </a>`;
    }
    if (project.demo && project.demo !== "#") {
      linksHTML += `<a href="${project.demo}" class="btn btn-primary" target="_blank">
        <i class="fas fa-external-link-alt me-2"></i>Live Demo
      </a>`;
    }
    linksContainer.innerHTML = linksHTML;
  }

  const modalElement = document.getElementById("projectModal");
  const modal = new bootstrap.Modal(modalElement);
  modal.show();
}
