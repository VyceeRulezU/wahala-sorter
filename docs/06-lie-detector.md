# Lie Detector: 5 Statements About the Code

---

## The Five Statements

| # | Statement |
|---|-----------|
| 1 | `COLUMNS` is referenced in both `App.tsx` and `AddTaskForm.tsx` — to render the board columns and to populate the priority dropdown. |
| 2 | `formatTimestamp` returns `"Just now"` for timestamps less than 60 seconds old and falls back to `date.toLocaleDateString()` for timestamps older than 24 hours. |
| 3 | `useTasks` persists task data to the browser's localStorage so that tasks survive a page refresh. |
| 4 | `TaskCard.tsx` uses a `data-column` attribute on the card, and the column badge color changes via a CSS attribute selector matching that attribute. |
| 5 | The board grid uses `grid-template-columns: repeat(3, 1fr)` and collapses to a single column at viewport widths ≤768px. |

---

## My Guess

**Statement 3 is the lie.**

---

## Reasoning (Statement by Statement)

### Statement 1 — TRUE
File `types/index.ts:10-14` defines and exports `COLUMNS`. It is imported in:
- `App.tsx:6` → used at line 18 to map over for rendering `Column` components.
- `AddTaskForm.tsx:2` → used at line 43 to generate `<option>` elements in the select dropdown.

Both usages are verified by reading the source.

### Statement 2 — TRUE
File `utils/time.ts:5-6`:
```ts
if (diffInSeconds < 60) {
    return 'Just now';
}
```
And line 19:
```ts
return date.toLocaleDateString();
```
The function returns `"Just now"` for <60s, `"Xm ago"` for <60min, `"Xh ago"` for <24h, and a localized date string for anything older. Verified directly.

### Statement 3 — **LIE** ❌
File `hooks/useTasks.ts`:
- Line 32: `const [tasks, setTasks] = useState<Task[]>(INITIAL_TASKS);`
- Lines 34-52: `addTask`, `deleteTask`, `moveTask` all call `setTasks` — a plain React state setter.
- There is **no** `useEffect`, `localStorage.getItem`, `localStorage.setItem`, or any persistence mechanism anywhere in the file.

The state is purely in-memory. Refreshing the page resets to `INITIAL_TASKS`. The `ROADMAP.md` and `DECISIONS.md` both explicitly confirm localStorage is planned for Phase 2 and has not been implemented yet.

### Statement 4 — TRUE
File `TaskCard.tsx:27`: `<div ... data-column={task.column}>`.  
File `styles/task-card.css:76-78`:
```css
.task-card[data-column="now"] .column-badge { color: var(--accent-now); }
.task-card[data-column="soon"] .column-badge { color: var(--accent-soon); }
.task-card[data-column="later"] .column-badge { color: var(--accent-later); }
```
Verified — the CSS `[data-column="..."]` attribute selector changes the badge color per column.

### Statement 5 — TRUE
File `styles/board.css:11`: `grid-template-columns: repeat(3, 1fr);`  
File `styles/board.css:77-79`:
```css
@media (max-width: 768px) {
  .board {
    grid-template-columns: 1fr;
```
Verified — 3-column grid collapses to single column at 768px and below.

---

## Reveal

**Statement 3 is the lie.** There is no localStorage persistence in `useTasks`. The tasks exist only in React state and are lost on refresh. This is an intentional MVP limitation documented in `DECISIONS.md` and scheduled for Phase 2 in `ROADMAP.md`.
