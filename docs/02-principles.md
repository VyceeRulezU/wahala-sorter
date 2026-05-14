# Software Engineering Principles in Wahala Sorter

This document outlines the core software engineering principles used to build the Wahala Sorter application.

---

## 1. Single Responsibility Principle (SRP)
**In plain words**: Every part of the code should do exactly one thing and do it well.

### Examples:
- **`useTasks.ts`**: This hook is ONLY responsible for managing the state of tasks (adding, deleting, moving). It doesn't care how they are styled or where they are displayed.
  - [useTasks.ts:L31-60](file:///c:/Users/USER/Downloads/Frontend%20Boot%20Camp/wahala-sorter/src/hooks/useTasks.ts#L31-L60)
- **`TaskCard.tsx`**: This component is ONLY responsible for displaying a single task's information and handling its specific drag/delete events.
  - [TaskCard.tsx:L9-46](file:///c:/Users/USER/Downloads/Frontend%20Boot%20Camp/wahala-sorter/src/components/TaskCard.tsx#L9-L46)

---

## 2. Separation of Concerns (SoC)
**In plain words**: Different "types" of work should be kept in different files or folders. Don't mix your "brain" (logic) with your "face" (UI) or your "clothes" (styles).

### Examples:
- **Logic vs. UI**: The state logic is extracted into a custom hook (`useTasks.ts`), keeping `App.tsx` clean and focused on layout.
  - [App.tsx:L10](file:///c:/Users/USER/Downloads/Frontend%20Boot%20Camp/wahala-sorter/src/App.tsx#L10)
- **Styling**: All CSS is kept in the `src/styles/` directory, separated from the logic of the components.
  - [Project Structure](file:///c:/Users/USER/Downloads/Frontend%20Boot%20Camp/wahala-sorter/src/styles/)

---

## 3. Composition
**In plain words**: Building big things by putting together smaller, reusable pieces (like LEGO bricks).

### Examples:
- **`App.tsx`**: Composes the `Header`, `AddTaskForm`, and multiple `Column` components to create the full application.
  - [App.tsx:L12-28](file:///c:/Users/USER/Downloads/Frontend%20Boot%20Camp/wahala-sorter/src/App.tsx#L12-L28)
- **`Column.tsx`**: Composes multiple `TaskCard` components inside itself.
  - [Column.tsx:L50-52](file:///c:/Users/USER/Downloads/Frontend%20Boot%20Camp/wahala-sorter/src/components/Column.tsx#L50-L52)

---

## 4. Immutability
**In plain words**: Never change the original data directly. Instead, make a copy with the changes you want. This prevents "ghost" bugs where data changes in places you didn't expect.

### Examples:
- **Adding a Task**: We use the spread operator `...prev` to create a new array instead of pushing to the old one.
  - [useTasks.ts:L41](file:///c:/Users/USER/Downloads/Frontend%20Boot%20Camp/wahala-sorter/src/hooks/useTasks.ts#L41)
- **Moving a Task**: We use `.map()` to return a brand new array where only the target task is updated.
  - [useTasks.ts:L49-51](file:///c:/Users/USER/Downloads/Frontend%20Boot%20Camp/wahala-sorter/src/hooks/useTasks.ts#L49-L51)

---

## 5. DRY (Don't Repeat Yourself)
**In plain words**: If you use the same information in two places, save it in one shared spot so you only have to change it once.

### Examples:
- **`COLUMNS` Constant**: The definition of our columns (names and colors) is stored in a single place and used by both the `App` (to render columns) and the `AddTaskForm` (to populate the dropdown).
  - [types/index.ts:L10-14](file:///c:/Users/USER/Downloads/Frontend%20Boot%20Camp/wahala-sorter/src/types/index.ts#L10-L14)

---

## 6. Declarative Programming
**In plain words**: Tell the computer *what* you want to see, not *how* to draw it step-by-step. React handles the "how."

### Examples:
- **Rendering the Board**: We use `.map()` to say "I want a column for every item in this list," rather than writing a manual loop to add elements to the page.
  - [App.tsx:L16-26](file:///c:/Users/USER/Downloads/Frontend%20Boot%20Camp/wahala-sorter/src/App.tsx#L16-L26)
