# Design & Technical Decisions

## Native Drag & Drop API vs. Libraries
We chose the **Native HTML5 Drag & Drop API** over libraries like `react-beautiful-dnd` or `dnd-kit`.
- **Reasoning**: For a simple three-column board, the native API is sufficient and keeps the bundle size small. It aligns with the "utilitarian" and "honest" design philosophy—no extra weight, just what's needed.

## Off-Memory State
State lives entirely in memory via the `useTasks` hook.
- **Reasoning**: This is an MVP. LocalStorage or a backend would be the next step. Keeping it in memory allows for faster initial development and testing of the core interaction model.

## CSS Variables & Vanilla CSS
We used Vanilla CSS with CSS variables for the design system.
- **Reasoning**: This provides maximum control over the "editorial" aesthetic without the overhead or design constraints of a framework like Tailwind or Bootstrap. It allows for precise control over typography and the newsprint-inspired color palette.

## TypeScript
TypeScript was used to ensure data integrity for tasks and columns.
- **Reasoning**: Even for a small project, defining the `Column` type as a union of strings prevents bugs when moving tasks between columns.
