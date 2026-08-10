# Capstone Project Specification

**Capstone Track:** FE4 (Open Project) - AI-Powered Website Analysis & Improvement Lab

## Target User
Web developers, site owners, and SEO specialists who need an automated, AI-driven analysis of their websites coupled with actionable, interactive improvement recommendations.

## Core Flow
1. **Initiation:** The user lands on the Dashboard/Analyze page and inputs a target URL.
2. **Analysis:** The application processes the request, gathering metrics and leveraging AI to evaluate the site's content, structure, and performance.
3. **Review:** The user is presented with an *Analysis Report* detailing scores (e.g., SEO, Performance, Best Practices) and identified issues.
4. **Action:** The user navigates to the *Improvement Lab* to interactively review AI-suggested fixes, view code diffs, and apply optimizations.
5. **Tracking:** The user views the *Evolution* and *History* tabs to monitor progress and compare past audits.

## Screens
- **Dashboard:** High-level overview of recent audits and average scores.
- **Analyze:** Input form to start new website analyses.
- **Analysis Report:** Detailed breakdown of the latest audit with categorized issues.
- **Improvement Lab:** Interactive workspace displaying AI recommendations, code comparisons, and simulated improvements.
- **Evolution / History:** Visual trends of site performance over time and a log of past reports.
- **Settings:** Configuration for API keys and user preferences.
- **About:** Information about the platform.

## Data Sources
- **User Input:** Target URLs provided by the user.
- **LLM API:** Anthropic Claude API (used to analyze page structure, suggest semantic improvements, and generate code fixes in the Improvement Lab).
- **Local Storage / Mock Database:** To store historical audit data and user settings locally for the prototype.

## Where the AI Feature Lives
The core AI functionality is deeply integrated into two main areas:
1. **The Analysis Engine:** AI parses the simulated scraped content of the provided URL to detect subtle SEO issues, content gaps, and accessibility flaws that standard rule-based linters might miss.
2. **The Improvement Lab:** This is the flagship AI feature. It acts as an interactive assistant that not only explains *why* something is an issue but generates the specific code (HTML/React/CSS) to fix it, displaying it in a clear before-and-after diff format.

## Out of Scope
- **User Authentication:** No login or multi-user accounts. All data is tied to the local session.
- **Real-time Web Scraping:** For the prototype, URL analysis will rely on mocked HTML structures or simplified fetch requests rather than running a full headless browser (like Puppeteer) on the client side.
- **Direct Code Deployment:** The app will suggest code changes but will not have FTP or CI/CD integrations to automatically push changes to the user's live website.
- **Subscription Billing:** Monetization features are excluded.

## Tech Stack
- **Framework:** React + Vite (Fast development environment with a lightweight build step).
- **Routing:** React Router DOM (Client-side routing for seamless screen transitions).
- **Styling:** Tailwind CSS (Rapid, utility-first UI development).
- **Language:** TypeScript (Type safety for robust data handling and component props).
- **AI Integration:** Anthropic Claude API (Chosen for its superior coding capabilities and large context window, ideal for analyzing HTML and suggesting code fixes).
