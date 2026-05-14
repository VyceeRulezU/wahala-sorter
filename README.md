# Wahala Sorter

**Sort the pile. Win the day.**

[Repository](https://github.com/VyceeRulezU/wahala-sorter) | [Live Deployment](https://vyceerulezu.github.io/wahala-sorter/)

Wahala Sorter is a utilitarian, editorial-style priority board designed for builders in Lagos (and anywhere else) who wake up with a pile of "wahala" to sort. It's built for speed, focus, and clarity.

![Wahala Sorter App Screenshot](/public/screenshot.png)

## THE MISSION
Every builder in Lagos wakes up with a list. NEPA gone. Two client meetings. A pickup at the park. Three messages to reply. Real life is a pile of wahala, and the people who win the day are the ones who can sort the pile fast. This tool is built to be useful, not just "pretty."

## 🚀 Key Features
- **Three-Column Prioritization**: Sort tasks into **Now**, **Soon**, and **Later**.
- **Native Drag-and-Drop**: Fast, library-free interaction using the HTML5 Drag & Drop API.
- **Editorial Aesthetic**: A newsprint-inspired design with a calm, focused color palette.
- **Independent Scrolling**: Columns scroll independently so you can manage even the tallest piles of tasks.
- **Timestamp Tracking**: See exactly how long ago each task was added.

## 🛠️ Tech Stack
- **React 18** with **Vite** for blazing fast development.
- **TypeScript** for rock-solid type safety.
- **Vanilla CSS** with CSS Variables for a custom, light-weight design system.
- **Native HTML5 Drag API** for a dependency-free experience.

## 📦 Project Structure
- `src/components`: Reusable UI pieces (TaskCards, Columns, Forms).
- `src/hooks`: The core "brain" of the app (`useTasks`).
- `src/styles`: Modular CSS files for layout, cards, and forms.
- `src/types`: TypeScript definitions for tasks and columns.

## 🏃 Quick Start
1. **Install dependencies**:
   ```bash
   npm install
   ```
2. **Run the development server**:
   ```bash
   npm run dev
   ```
3. **Build for production**:
   ```bash
   npm run build
   ```

---

*Designed for the hustle. Built for the sorters.*
