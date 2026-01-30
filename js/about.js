// JavaScript for About Page
let portfolioData = null;

document.addEventListener("DOMContentLoaded", async () => {
  await loadData();
  displayAllSkills();
});

async function loadData() {
  try {
    const response = await fetch("data/data.json"); 
    portfolioData = await response.json();
    if (!response.ok) throw new Error("failed to load data.json");
  } catch (error) {
    console.error("Error loading data:", error);
  }
}

function displayAllSkills() {
  const container = document.getElementById("all-skills-container");
  if (!container || !portfolioData) {
    return;
  }

  const categories = {};
  portfolioData.skills.forEach((skill) => {
    if (!categories[skill.category]) {
      categories[skill.category] = [];
    }
    categories[skill.category].push(skill);
  });

  Object.keys(categories).forEach((category) => {
    const section = document.createElement("div");
    section.className = "col-12 mb-4";

    const title = document.createElement("h4");
    title.className = "mb-3 gradient-text";
    title.textContent = category;
    section.appendChild(title);

    const row = document.createElement("div");
    row.className = "row g-3";

    categories[category].forEach((skill) => {
      const col = document.createElement("div");
      col.className = "col-lg-2 col-md-3 col-sm-4 col-6";
      col.innerHTML = `
        <div class="skill-card">
          <img src="${skill.icon}" alt="${skill.name}" class="skill-icon-img" />
          <h5 class="skill-name">${skill.name}</h5>
        </div>
      `;
      row.appendChild(col);
    });

    section.appendChild(row);
    container.appendChild(section);
  });
}
