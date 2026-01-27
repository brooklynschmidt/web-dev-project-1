# Rachit Patel – Personal Portfolio

Home page: [https://rachitpatel.github.io/portfolio/index.html]

A modern, interactive portfolio website built with HTML5, CSS3, and vanilla JavaScript ES6+ modules. This repository showcases my journey as a software developer, featuring an interactive terminal interface, dynamic project gallery, and responsive design.

## 🎯 Project Objective

This is the first project for the CS5610 Web Development course at Northeastern University.  
Class / Assignment: [https://johnguerra.co/classes/webDevelopment_online_spring_2026/]

The assignment required creating a personal homepage to showcase professional information. The following pages were included:
- A home page with animated features
- An about page with detailed background
- A projects page with filtering capabilities
- A terminal page (creative component)
- An insights/blog page (AI-generated content)

The site demonstrates responsive design, ES6 module architecture, dynamic content loading from JSON, and interactive animations. The **terminal page** serves as the creative/unique component, providing a command-line interface for exploring my portfolio.

## 🎨 Creative Component: Interactive Terminal

The unique feature of this portfolio is the **Interactive Terminal Interface** on the terminal page.

### Features:
- Full command-line interface running in the browser
- 8+ working commands (`help`, `about`, `skills`, `projects`, `experience`, `education`, `contact`, `clear`)
- Command history with arrow key navigation (↑/↓)
- Tab completion support
- Quick command buttons for accessibility
- Real-time command processing
- Unix-like command structure

This component demonstrates advanced JavaScript programming including:
- Dynamic DOM manipulation
- Event handling (keyboard and click events)
- Command parsing and routing
- Data fetching and display
- Session state management

## 🤖 Use of Generative AI

### AI Tools Used:
- **Model:** Claude (Anthropic) - Sonnet 4
- **Version:** Latest (January 2025)

### AI Usage:

1. **Initial Structure & Boilerplate**
   - **Prompt:** "Create a modern portfolio website with HTML, CSS, JavaScript using ES6 modules and Bootstrap. Include home, about, projects, and a unique interactive feature."
   - **Usage:** Generated base HTML structure and responsive CSS framework
   - **Extent:** ~40% AI-generated, 60% customized

2. **Interactive Terminal Implementation**
   - **Prompt:** "Create an interactive terminal interface in JavaScript that accepts commands like 'help', 'about', 'skills'. Include command history with arrow keys, tab completion, and a command parser. Use ES6 modules."
   - **Usage:** Developed the Terminal functionality and command system
   - **Extent:** ~60% AI-generated core logic, 40% custom commands and styling

3. **Content Generation (Insights Page)**
   - **Prompt:** "Write technical blog posts about my experience with [React, Spring Boot, AWS, event-driven architecture] based on my resume achievements."
   - **Usage:** Generated blog content for the insights page (marked as AI-generated)
   - **Extent:** 90% AI-generated content, edited for accuracy

4. **Code Optimization**
   - **Prompt:** "Convert this code to ES6 modules with proper imports/exports. Remove classes and make it functional programming style."
   - **Usage:** Refactored JavaScript to use module syntax and functional patterns
   - **Extent:** AI-assisted refactoring with manual review

5. **Documentation**
   - **Prompt:** "Create README with user personas, user stories, installation instructions, and project structure."
   - **Usage:** Generated documentation structure
   - **Extent:** ~70% AI structure, 30% custom details

### Impact Assessment:
- **Development Speed:** 3-4x faster than manual coding
- **Code Quality:** Helped implement ES6 best practices and modern patterns
- **Learning:** Better understanding of module architecture and terminal interfaces
- **Creativity:** AI suggested terminal interface as unique differentiator

**Note:** All AI-generated code was thoroughly reviewed, tested, and customized to meet specific project requirements. The terminal interface logic was significantly enhanced beyond initial AI suggestions.

## ⚙️ JavaScript Features

The following features are implemented using **JavaScript with ES6 modules**:

1. **Dynamic Content Loading**
   - All portfolio data (skills, projects, experience) stored in `data.json`
   - Asynchronous data fetching using `fetch()` API
   - Dynamic DOM creation and manipulation
   - Located in: `main.js`, `about.js`, `projects.js`, `terminal.js`

2. **Interactive Terminal Interface** (Creative Component)
   - Full command-line interface in the browser
   - Command parser with object-based routing
   - Command history with arrow key navigation
   - Real-time output rendering
   - Located in: `terminal.js`

3. **Project Filtering System**
   - Category-based filtering (All, Full Stack, AI/ML, Cloud, Backend)
   - Smooth animations on filter change
   - Modal popup for detailed project information
   - Located in: `projects.js`

4. **Animations & Effects**
   - Particle system in hero section
   - Auto-typing text effect
   - Code window animation
   - Stats counter animation
   - Scroll-triggered navbar changes
   - Located in: `main.js`

5. **ES6+ Features Used:**
   - `import` and `export` statements
   - `async/await` for data fetching
   - Arrow functions
   - Template literals
   - Destructuring
   - `const` and `let` (no `var`)
   - Array methods (`map`, `filter`, `forEach`)

## 🎥 Video Demonstration

Video demo: [YouTube link will be added here]

## 📂 Design Document

Design document: [https://docs.google.com/document/d/YOUR_DOC_ID/edit?usp=sharing]

Includes:
- User Personas (3 detailed personas)
- User Stories (10+ with acceptance criteria)
- Design Mockups (color schemes, layouts)
- Technical Architecture

## 📸 Screenshots

![Homepage](./images/screenshot.png)
*Homepage with hero section and animated features*

![Projects Page](./images/projects-screenshot.png)
*Filterable project gallery with modal details*

![Terminal Interface](./images/terminal-screenshot.png)
*Interactive terminal - the unique creative component*

![About Page](./images/about-screenshot.png)
*Professional timeline and skills showcase*

## 🛠️ Tech Stack

- **HTML5** - Semantic markup
- **CSS3** - Custom styling without preprocessors
- **JavaScript ES6+** - Modular, functional programming
- **Bootstrap 5.3** - Responsive grid and components
- **Font Awesome 6.4** - Icon library
- **JSON** - Data storage and management

## 📋 Requirements Met

✅ Design Document (User Personas, Stories, Mockups)  
✅ ES6 Modules (`type="module"` in HTML and JS)  
✅ Public Deployment Ready (GitHub Pages compatible)  
✅ Original Component (Interactive Terminal - 200+ lines)  
✅ Organized File Structure (css/, js/, images/, assets/)  
✅ Meta Information (author, description, keywords, favicon)  
✅ Original JavaScript (500+ lines of custom code)  
✅ Prettier Formatted  
✅ W3C Compliant HTML  
✅ ESLint Configuration  
✅ Image Alt Attributes  
✅ 5 HTML Pages (index, about, projects, terminal, insights)  
✅ CSS Classes (no inline styles)  
✅ Semantic HTML (proper tags)  
✅ Clean CSS (no !important)  
✅ Bootstrap Grid System  
✅ Comprehensive README  
✅ package.json with dependencies  
✅ MIT License  

## 💻 Install & Run Locally

1. **Clone the repository:**

```bash
git clone https://github.com/rachitpatel/portfolio.git
cd portfolio
```

2. **Install dependencies:**

```bash
npm install
```

3. **Run the development server:**

```bash
npm start
# Opens at http://localhost:8000
```

4. **Other commands:**

```bash
# Format code
npm run format

# Lint JavaScript
npm run lint

# Check formatting
npm run format:check
```

## 🚀 Deploy to GitHub Pages

1. **Push to GitHub:**

```bash
git add .
git commit -m "Initial commit"
git push origin main
```

2. **Enable GitHub Pages:**
   - Go to repository Settings
   - Click "Pages" in sidebar
   - Under "Source", select `main` branch
   - Select `/ (root)` folder
   - Click Save
   - Your site will be live at: `https://yourusername.github.io/portfolio/`

## 🗂️ Project Structure

```
portfolio/
├── index.html              # Homepage with hero and stats
├── about.html              # About page with timeline
├── projects.html           # Projects with filtering
├── terminal.html           # Interactive terminal (unique feature)
├── insights.html           # Tech blog (AI-generated)
├── data.json              # All portfolio data (projects, skills, contact)
├── css/
│   └── style.css          # All styles (light theme, no variables)
├── js/
│   ├── main.js            # Homepage functionality
│   ├── about.js           # About page functionality
│   ├── projects.js        # Projects filtering & modal
│   ├── terminal.js        # Terminal interface
│   └── insights.js        # Blog reading progress
├── assets/
│   ├── myImg.jpg          # Profile photo
│   ├── leagalEase.png     # Project screenshots
│   ├── asistConnectAi.png
│   ├── compareReads.png
│   ├── formnect.png
│   ├── pricingSystem.jpg
│   └── sunriseEcomm.png
├── images/
│   └── favicon.svg        # Site favicon
├── package.json           # Dependencies and scripts
├── eslint.config.js       # ESLint configuration
├── .prettierrc            # Prettier configuration
├── LICENSE                # MIT License
├── README.md              # This file
└── DESIGN.md              # Design document
```

## 🎨 Features

### Homepage
- Animated particle background
- Auto-typing text effect ("Software Developer", "Full Stack Engineer", etc.)
- Live code animation in window
- Animated statistics counter
- Featured skills with tech logos
- Social media links

### About Page
- Profile photo with gradient border
- Detailed biography
- Skills organized by category
- Professional timeline
- Education cards
- Achievement highlights

### Projects Page
- Category filtering (All, Full Stack, AI/ML, Cloud, Backend)
- Project cards with screenshots
- Click for detailed modal
- Technology tags
- GitHub and demo links

### Terminal Page (Unique Feature)
- Interactive command-line interface
- Working commands: `help`, `about`, `skills`, `projects`, `experience`, `education`, `contact`, `clear`
- Command history (↑/↓ arrows)
- Quick command buttons
- Unix-like experience

### Insights/Blog Page
- AI-generated technical articles
- Reading progress bar
- Professional blog layout
- Responsive design

## 📱 Responsive Design

- Mobile-first approach
- Breakpoints: 576px, 768px, 992px, 1200px
- Hamburger menu on mobile
- Stacked layouts for small screens
- Touch-friendly interface

## 🌐 Browser Compatibility

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+
- Mobile browsers (iOS Safari, Chrome Mobile)

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 📞 Contact

- **Email:** patel.rachi@northeastern.edu
- **Phone:** +1 (857) 421-5474
- **Location:** Boston, MA
- **LinkedIn:** [linkedin.com/in/yourprofile]
- **GitHub:** [github.com/yourusername]

## 🙏 Acknowledgments

- Course Instructor: John Guerra
- Bootstrap Team for the framework
- Font Awesome for icons
- Devicons for technology logos
- Flaticon for project icons

---

**Built with ❤️ by Rachit Patel**  
*Northeastern University - MS in Computer Science*  
*January 2025*
