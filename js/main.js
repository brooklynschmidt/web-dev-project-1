// Main JavaScript for Homepage
let portfolioData = null;

document.addEventListener("DOMContentLoaded", async () => {
  await loadData();
  createParticles();
  startTypingEffect();
  startCodeAnimation();
  displaySkills();
  animateStats();
  setupNavbar();
});

async function loadData() {
  try {
    const response = await fetch("data/data.json");
    portfolioData = await response.json();
    if (!response.ok) throw new Error("Failed to load data");
  } catch (error) {
    console.error("Error loading data:", error);
  }
}

function createParticles() {
  const container = document.getElementById("particles");
  if (!container) {
    return;
  }

  for (let i = 0; i < 30; i++) {
    const particle = document.createElement("div");
    particle.className = "particle";
    const size = Math.random() * 4 + 2;
    const left = Math.random() * 100;
    const duration = Math.random() * 10 + 10;

    particle.style.cssText = `
      width: ${size}px;
      height: ${size}px;
      left: ${left}%;
      animation-duration: ${duration}s;
    `;

    container.appendChild(particle);
  }
}

function startTypingEffect() {
  const element = document.getElementById("typed-text");
  if (!element) {
    return;
  }

  const words = ["Software Developer", "Full Stack Engineer", "Problem Solver"];
  let wordIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  function type() {
    const current = words[wordIndex];

    if (isDeleting) {
      element.textContent = current.substring(0, charIndex - 1);
      charIndex--;
    } else {
      element.textContent = current.substring(0, charIndex + 1);
      charIndex++;
    }

    let speed = isDeleting ? 50 : 100;

    if (!isDeleting && charIndex === current.length) {
      speed = 2000;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      wordIndex = (wordIndex + 1) % words.length;
      speed = 500;
    }

    setTimeout(type, speed);
  }

  type();
}

function startCodeAnimation() {
  const codeElement = document.getElementById("code-animation");
  if (!codeElement) {
    return;
  }

  const code = `const developer = {
  name: "Rachit Patel",
  role: "Software Developer",
  education: "MS CS @ Northeastern",
  skills: [
    "React", "Node.js", "Python",
    "AWS", "Docker", "Kubernetes"
  ],
  
  getExperience: () => {
    return "2+ years building" +
           " scalable solutions";
  },
  
  currentFocus: [
    "Full Stack Development",
    "Cloud Architecture",
    "AI/ML Systems"
  ],
  
  passion: "Solving complex" +
           " technical challenges"
};

console.log(developer.getExperience());
// Output: "2+ years building scalable solutions"`;

  let i = 0;

  function typeCode() {
    if (i < code.length) {
      codeElement.textContent += code.charAt(i);
      i++;
      setTimeout(typeCode, 30);
    }
  }

  typeCode();
}

function displaySkills() {
  const container = document.getElementById("skills-container");
  if (!container || !portfolioData) {
    return;
  }

  const skills = portfolioData.skills.slice(0, 8);

  skills.forEach((skill) => {
    const col = document.createElement("div");
    col.className = "col-lg-3 col-md-4 col-sm-6 mb-4";
    col.innerHTML = `
      <div class="skill-card">
        <span class="skill-icon"><img src="${skill.icon}" alt="${skill.name}" class="skill-icon-img" /></span>
        <h5 class="skill-name">${skill.name}</h5>
        <p class="skill-category">${skill.category}</p>
      </div>
    `;
    container.appendChild(col);
  });
}

function animateStats() {
  const stats = document.querySelectorAll(".stat-number");

  stats.forEach((stat) => {
    const target = parseInt(stat.getAttribute("data-target"));
    let current = 0;
    const increment = target / 50;

    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        stat.textContent = target + (target > 50 ? "+" : "");
        clearInterval(timer);
      } else {
        stat.textContent = Math.floor(current);
      }
    }, 40);
  });
}

function setupNavbar() {
  const navbar = document.getElementById("mainNav");

  window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  });
}
