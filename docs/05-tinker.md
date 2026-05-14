# Tinker Experiment: Removing `e.preventDefault()` from `handleDragOver`

---

## The Line I Chose

**File**: `src/components/Column.tsx`, **line 17**

```ts
const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();     // ← this line
    setIsDragOver(true);
};
```

---

## My Prediction

> If I comment out `e.preventDefault()` inside `handleDragOver`, the browser will no longer treat the column `<div>` as a valid drop target. The `ondrop` event (`handleDrop`) will never fire, so tasks cannot be moved between columns. The drag-and-drop feature breaks silently — no error, no visible sign, just dead drop zones.

**Why**: The HTML Drag and Drop API requires a `dragover` handler to call `preventDefault()` to signal to the browser that this element accepts drops. Without it, the browser's internal drop permissions remain set to "none," and `ondrop` is never dispatched.

---

## The Change

```diff
 const handleDragOver = (e: React.DragEvent) => {
-    e.preventDefault();
+    // e.preventDefault(); // removed to test
     setIsDragOver(true);
 };
```

---

## The Actual Result

Two things broke — one I **predicted**, one I **did not**:

| # | What happened | Predicted? |
|---|---|---|
| 1 | **Drag-and-drop silently stopped working.** Columns highlighted visually on drag-over (because `setIsDragOver(true)` still ran), but the `handleDrop` function never fired. Tasks could not be moved. | ✅ Yes |
| 2 | **The TypeScript build failed.** `TS6133: 'e' is declared but its value is never read.` Since `tsconfig.app.json` has `noUnusedParameters: true`, removing the only usage of `e` in `handleDragOver` caused `tsc -b` to reject the build outright. | ❌ No |

The dev server still ran (Vite doesn't block on TS errors in dev mode by default), so the app was visible, but `npm run build` failed hard.

---

## What the Gap Taught Me

The gap between prediction and reality was **the TypeScript compile error**.

I was so focused on the runtime browser behavior that I forgot the build pipeline sits *between* the code and the browser. With `noUnusedParameters: true`, commenting out the last use of a parameter is a compile-time offense, not just a runtime one. If the app were deployed via a CI pipeline that runs `tsc`, this change would never even make it to production — the build would fail first.

**Lesson**: In a well-configured TypeScript project, "safe" runtime experiments often hit compile-time guards before they ever reach the browser. The full system is: **TypeScript → Build tool (Vite) → Browser**. I was thinking about level 3 and forgot about levels 1 and 2.
