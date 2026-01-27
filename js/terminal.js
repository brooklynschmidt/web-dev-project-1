let portfolioData = null;
let commandHistory = [];
let historyIndex = -1;

document.addEventListener("DOMContentLoaded", async () => {
  await loadData();
  setupTerminal();
});

async function loadData() {
  try {
    const response = await fetch("data/data.json");
    portfolioData = await response.json();
  } catch (error) {
    console.error("Error loading data:", error);
  }
}

function setupTerminal() {
  const input = document.getElementById("terminalInput");
  const output = document.querySelector(".terminal-output");

  output.innerHTML =
    '<p style="color: #10b981">Type "help" to see available commands</p>';

  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      handleCommand(input.value.trim());
      input.value = "";
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      navigateHistory("up");
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      navigateHistory("down");
    }
  });

  document.querySelectorAll(".quick-cmd-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      input.value = btn.getAttribute("data-command");
      handleCommand(input.value);
      input.value = "";
    });
  });

  document.getElementById("clearTerminal").addEventListener("click", () => {
    output.innerHTML = "";
  });

  document.getElementById("helpTerminal").addEventListener("click", () => {
    handleCommand("help");
  });

  input.focus();
}

function handleCommand(cmd) {
  if (!cmd) {
    return;
  }

  commandHistory.push(cmd);
  historyIndex = commandHistory.length;

  addOutput(`<span style="color: #10b981">$</span> ${cmd}`);

  const parts = cmd.split(" ");
  const command = parts[0].toLowerCase();

  const commands = {
    help: showHelp,
    about: showAbout,
    skills: showSkills,
    projects: showProjects,
    experience: showExperience,
    contact: showContact,
    clear: clearScreen,
    education: showEducation,
  };

  if (commands[command]) {
    commands[command]();
  } else {
    addOutput(
      `<span style="color: #ef4444">Command not found: ${command}</span>`,
    );
    addOutput('Type "help" for available commands');
  }
}

function navigateHistory(direction) {
  const input = document.getElementById("terminalInput");

  if (direction === "up" && historyIndex > 0) {
    historyIndex--;
    input.value = commandHistory[historyIndex];
  } else if (direction === "down") {
    historyIndex++;
    if (historyIndex >= commandHistory.length) {
      historyIndex = commandHistory.length;
      input.value = "";
    } else {
      input.value = commandHistory[historyIndex];
    }
  }
}

function addOutput(content) {
  const output = document.querySelector(".terminal-output");
  const line = document.createElement("div");
  line.innerHTML = content;
  line.style.marginBottom = "0.5rem";
  output.appendChild(line);
  output.scrollTop = output.scrollHeight;
}

function showHelp() {
  const help = `
<span style="color: #10b981">Available Commands:</span>

  about       - Learn about me
  skills      - View technical skills
  projects    - Browse projects
  experience  - View work experience
  education   - See education background
  contact     - Get contact information
  clear       - Clear terminal
  help        - Show this help message
  `;
  addOutput(help);
}

function showAbout() {
  const about = `
<span style="color: #10b981">About Rachit Patel</span>

Name:        Rachit Patel
Role:        Software Developer
Education:   MS Computer Science @ Northeastern University
Location:    Boston, Massachusetts
Experience:  2+ years in full-stack development

I specialize in building scalable applications using React, Node.js,
Java, and cloud technologies. Currently pursuing my Master's at
Northeastern while serving as a TA for Database Management Systems.
  `;
  addOutput(about);
}

function showSkills() {
  if (!portfolioData) {
    return;
  }

  let output = '<span style="color: #10b981">Technical Skills</span>\n\n';

  const categories = {};
  portfolioData.skills.forEach((skill) => {
    if (!categories[skill.category]) {
      categories[skill.category] = [];
    }
    categories[skill.category].push(skill);
  });

  Object.keys(categories).forEach((category) => {
    output += `<span style="color: #6366f1">${category}:</span>\n`;
    categories[category].forEach((skill) => {
      output += `  ${skill.name}\n`;
    });
    output += "\n";
  });

  addOutput(output);
}

function showProjects() {
  if (!portfolioData) {
    return;
  }

  let output = '<span style="color: #10b981">Projects</span>\n\n';

  portfolioData.projects.forEach((project, index) => {
    output += `${index + 1}. ${project.title} (${project.year})\n`;
    output += `   ${project.description}\n\n`;
  });

  addOutput(output);
}

function showExperience() {
  if (!portfolioData) {
    return;
  }

  let output = '<span style="color: #10b981">Work Experience</span>\n\n';

  portfolioData.experience.forEach((exp) => {
    output += `<span style="color: #6366f1">${exp.title}</span>\n`;
    output += `${exp.company} | ${exp.location}\n`;
    output += `${exp.period}\n\n`;
  });

  addOutput(output);
}

function showEducation() {
  const edu = `
<span style="color: #10b981">Education</span>

<span style="color: #6366f1">Master of Science - Computer Science</span>
Northeastern University | Boston, MA
Jan 2025 - Present

<span style="color: #6366f1">Bachelor of Engineering - Computer Engineering</span>
Gujarat Technological University | Ahmedabad, India
Aug 2019 - Jun 2023
  `;
  addOutput(edu);
}

function showContact() {
  if (!portfolioData) {
    return;
  }

  const contact = `
<span style="color: #10b981">Contact Information</span>

Email:    ${portfolioData.contact.email}
Phone:    ${portfolioData.contact.phone}
Location: ${portfolioData.contact.location}
LinkedIn: ${portfolioData.contact.linkedin}
GitHub:   ${portfolioData.contact.github}
  `;
  addOutput(contact);
}

function clearScreen() {
  const output = document.querySelector(".terminal-output");
  output.innerHTML = "";
}
