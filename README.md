# AlphaKim Construction & Engineering Website

A premium, modern, and highly interactive business portfolio website for **AlphaKim Construction & Engineering**, Zimbabwe's trusted partner in steel structures, Clearview fencing, gold processing plants, road civil works, paving, and utilities.

Built with a responsive, high-performance tech stack utilizing **Vite**, **Tailwind CSS**, and **Vanilla Javascript**, this site delivers a top-tier user experience with industrial aesthetics, smooth interactive components, and an automated construction cost estimator.

---

## 🚀 Key Features

* **Industrial Dark-Mode Design:** A visual identity leveraging HSL-tailored colors, smooth gradients, and subtle animations suitable for a heavy engineering firm.
* **Interactive Projects Portfolio:** Filter projects dynamically (Steel Structures, Security Fencing, Mining & Gold, Civil & Paving) with micro-interactions.
* **Zimbabwean Construction Cost Estimator:** An interactive tool allowing prospective clients to estimate budgets dynamically based on customized dimensions and materials tailored for local rates in Zimbabwe.
* **Responsive Layout:** Pixel-perfect display across devices from mobile screens to high-resolution desktop monitors.
* **Modern Contact & Lead Ingestion Form:** Built-in form to capture project briefs and locations directly from prospective clients.

---

## 🛠️ Tech Stack & Architecture

* **Build Tool:** [Vite](https://vitejs.dev/) (v5.x) - High-speed next-generation frontend tooling.
* **Styling:** [Tailwind CSS](https://tailwindcss.com/) (v3.x) - Utility-first framework configured with custom industrial color schemes.
* **Interactions:** Vanilla JavaScript (ES Modules).
* **Assets Handling:** Standardized resource structure with automated image loading.

---

## 📂 Project Structure

```text
├── public/                 # Static assets (images, logos, icons)
│   ├── AlphaKim Construction Logo.jpg
│   ├── logo.jpg
│   ├── hero.png
│   ├── steel_fabrication.png
│   ├── gold_processing_plant.png
│   ├── road_construction.png
│   ├── security_fencing.png
│   └── paving_solutions.png
├── src/
│   ├── main.js             # Main JavaScript logic & interactive calculations
│   └── style.css           # Tailwind custom styles and font configurations
├── index.html              # Main HTML5 semantic page structure
├── vite.config.js          # Vite custom compiler/server settings
├── tailwind.config.js      # Tailwind theme configuration
├── postcss.config.js      # PostCSS configurations
├── package.json            # Node project dependencies & build commands
└── README.md               # Project documentation
```

---

## 💻 Local Development Setup

To run this website locally on your computer, follow these simple steps:

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) installed (v18 or higher recommended).

### 1. Install Dependencies
Navigate to the project root directory in your terminal and run:
```bash
npm install
```

### 2. Start Local Development Server
Run the following command to spin up the local server:
```bash
npm run dev
```
Open [http://localhost:3000/](http://localhost:3000/) in your browser.

### 3. Production Build
To build the application for deployment (outputs minified, optimized code in the `/dist` folder):
```bash
npm run build
```

### 4. Local Preview of Production Build
To preview the production build locally:
```bash
npm run preview
```

---

## 🤝 Contribution & License
This project is proprietary. Developed for **AlphaKim Construction & Engineering Zimbabwe**.

