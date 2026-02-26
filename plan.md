# Generalized Web Application Prototype Workflow

This document outlines a generalized, step-by-step approach for planning, clarifying, and implementing high-fidelity web application prototypes. This workflow is designed to ensure alignment on design objectives, technical architecture, and rapid feature execution.

---

## Phase 1: Clarification & Ideation

Before any code is written, a thorough understanding of the project's goals, constraints, and aesthetic direction must be established.

### 1. Product Requirements Alignment
*   **Goal Definition:** What is the primary purpose of this prototype? (e.g., Investor pitch, internal Dribbble portfolio, user testing).
*   **Target Audience:** Who will be using or viewing this application? What are their expectations for the interface?
*   **Core Feature Set:** Define the "Must-Haves" vs. the "Nice-to-Haves". Focus solely on features that demonstrate value.

### 2. Design System & Aesthetics
*   **Theme Strategy:** Determine the foundational appearance (e.g., Dark Mode First, Brutalist, Glassmorphism, Clean/Minimalist).
*   **Color Palette:** Establish primary brand colors, background scales (e.g., slate/zinc), and semantic feedback colors (success/warning/error).
*   **Typography:** Select web fonts for headings, body text, and specific data points (e.g., monospace for numbers/code).

### 3. Technical Constraints & Data
*   **Technology Stack:** Select the framework (e.g., React/Vite), styling engine (Tailwind CSS, CSS Modules), and necessary libraries (Routing, State Management, Charts).
*   **Mock Data Strategy:** Since it is a prototype, define how dummy data will be generated. Will it be static JSON objects, or dynamic client-side seeded generators for realism?

---

## Phase 2: Technical Planning & Architecture

Once clarification is complete, the technical scaffolding is planned out.

### 1. Project Initialization Setup
*   Initialize the core repository and framework.
*   Configure absolute import paths (e.g., `@/components`).
*   Install core dependencies (Icons, UI component libraries, Data visualization).

### 2. Foundation Building
*   Configure the global CSS (`index.css`) with theme variables (HSL or RGB) for dynamic theming.
*   Setup global state management stores for application-wide filters (e.g., global date ranges, active user themes).
*   Create the mock data engine returning typed interfaces.

---

## Phase 3: Implementation Execution

The build phase is executed iteratively, starting from the outside (infrastructure) and working inward (data and display).

### Step 1: Shared Architecture
*   Develop the **App Shell Layout**: The persistent structural elements like Sidebars, Navbars, and Footers.
*   Implement **Routing**: Define the primary URL paths and map them to placeholder page components.

### Step 2: UI Primitives & Components
*   Build or adapt base UI components: Buttons, Cards, Inputs, Dialogs, Badges, and Tooltips.
*   Ensure these components strictly adhere to the defined color palette and typography rules.
*   Create reusable domain-specific widgets (e.g., KPI metric cards).

### Step 3: Core Page Development
*   **Hero Dashboard (The Hook):** Build the most visually impressive page first. Implement complex charts, grids, and primary data displays using the mock data.
*   **Data Intensive Pages:** Build tables, lists, and feed views. Focus on sorting, filtering mockups, and layout responsiveness.
*   **Introspective Pages:** Build detailed views or modal layers that provide deeper context into a specific data point.

---

## Phase 4: Quality Assurance & Review

A high-fidelity prototype requires the same level of polish as a production application.

### 1. Visual & UX Audit
*   **Contrast & Accessibility:** Ensure text remains legible against background colors.
*   **Spacing Consistency:** Verify consistent padding/margins across all layouts.
*   **Micro-interactions:** Add hover states, active states, and subtle enter/exit animations to make the UI feel alive.

### 2. Responsive Verification
*   Test the layout breaking points (Mobile, Tablet, Desktop).
*   Implement distinct mobile navigation strategies if necessary (e.g., hamburger menus or bottom tabs).

### 3. User Feedback Loop
*   Present the prototype architecture to stakeholders.
*   Clarify any missed interaction patterns or requested data points.
*   Iterate and refine specific components based on feedback.
