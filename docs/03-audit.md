# Software Engineering Audit: Wahala Sorter

Building an app is like building a house—it might look great from the outside, but we should always check the plumbing and the foundation! Here’s an audit of our current build, pointing out where we can make it stronger, faster, and more welcoming.

---

## 1. Vulnerabilities (Security)

### 🚨 The "Infinite Wahala" Trap (Input Validation)
**The Issue**: Right now, a user could paste an entire book into the task input, or add 10,000 tasks. This could crash the browser or make the UI look very broken.
**The Fix**: Add a `maxLength` attribute to the input and a check in the `addTask` function.
**Why it works**: By setting boundaries, we ensure the app only handles what it was designed to handle. It's like putting a weight limit on an elevator!

### 🚨 Secret ID Collisions
**The Issue**: We use `Math.random()` to generate IDs. While rare, two people (or two clicks) could technically generate the same ID, causing React to get confused about which task is which.
**The Fix**: Use `crypto.randomUUID()` which is built into modern browsers and is much more "unique."
**Why it works**: It provides a mathematically guaranteed unique ID, so the computer never has a "twin identity" crisis.

---

## 2. Performance Traps

### 🐌 The "Everybody Rerender" Party
**The Issue**: Every time you type a single letter in the `AddTaskForm`, the entire `App` component might try to figure out if it needs to change. As the list grows to hundreds of tasks, the app might start to feel "heavy."
**The Fix**: Use `React.memo` for the `TaskCard` and `Column` components, and move the form state into its own isolated component (which we already mostly did, but we can optimize further).
**Why it works**: `memo` tells React: "Hey, unless the data for this card actually changed, don't waste energy redrawing it." It’s like only repainting the room that got dirty, instead of the whole house.

### 🐌 Inline Style Tags
**The Issue**: In `Header.tsx`, we have a `<style>` tag inside the component. Every time the component renders, the browser has to re-process that CSS.
**The Fix**: Move those styles into a dedicated `header.css` file.
**Why it works**: Browsers are very good at caching `.css` files. Moving them out makes the component "leaner" and the styling faster.

---

## 3. Accessibility (a11y) Misses

### ⌨️ The Keyboard "No-Go" Zone
**The Issue**: Our Drag and Drop only works with a mouse. Someone who uses a keyboard or a screen reader can't move their wahala!
**The Fix**: Add "Move" buttons or keyboard listeners (like Space to pick up, Arrows to move, Enter to drop) and use ARIA live regions to announce the move.
**Why it works**: It ensures that everyone, regardless of how they interact with the computer, can use your tool. Design is only good if it's inclusive!

### 👁️ The "Invisible Border" Problem
**The Issue**: Some of our borders and "muted" text might be too light for people with low vision to see clearly.
**The Fix**: Check the color contrast ratios and ensure they meet WCAG AA standards (usually at least 4.5:1 for text).
**Why it works**: High contrast makes the UI "pop" and ensures that the information is readable in bright sunlight or for people with tired eyes.

---

## 4. Violated Principles

### 🧱 Separation of Concerns (Header Styles)
**The Principle**: Logic and Styles should be separate.
**The Violation**: As mentioned in the performance section, `Header.tsx` contains its own CSS.
**The Fix**: Extract to `src/styles/header.css`.
**Why it works**: It keeps the component file focused purely on the HTML structure (the "What") and lets the CSS file handle the design (the "How").

### 🧱 Magic Strings
**The Principle**: Use constants instead of raw strings.
**The Violation**: In some places, we might be typing `'now'` or `'soon'` manually.
**The Fix**: Always refer to the `COLUMNS` constant or a TypeScript enum.
**Why it works**: If you decide to rename "Soon" to "Next," you only have to change it in one place instead of hunting through every file for the word "soon."

---

### Final Grade: B+
The app is solid, clean, and follows modern patterns! By fixing these "plumbing" issues, you'll move from a great prototype to a professional-grade application.
