# The Wahala Sorter Explanation (For 7-Year-Olds!)

Hi there! This app is like a big set of magic buckets where you can put all your "wahala" (which is a fancy word for chores or things you need to do). We have three buckets: **Now** (do it right away!), **Soon** (do it after a snack), and **Later** (do it tomorrow).

Here is how the magic works, piece by piece!

---

## 1. The Building Blocks (`src/types/index.ts`)
This file tells the computer what our "toys" (tasks) look like.

- **`export type Column = 'now' | 'soon' | 'later';`**
  - This is like saying: "We only have three specific stickers for our buckets. You can't name a bucket 'Banana'!"
- **`export interface Task { ... }`**
  - This is a list of rules for what a "Task" must have:
    - **`id`**: A secret name tag so the computer doesn't get two tasks mixed up.
    - **`title`**: The name of the chore (like "Clean my room").
    - **`column`**: Which bucket it belongs in.
    - **`createdAt`**: A little note that says exactly when we made the task.
- **`export const COLUMNS = [ ... ]`**
  - This is a list of our three buckets with their names and their favorite colors (Red, Orange, and Teal).

---

## 2. The Magic Watch (`src/utils/time.ts`)
This file helps us tell how long a task has been sitting in a bucket.

- **`export function formatTimestamp(date: Date)`**
  - This is a magic spell that looks at a task's birthday.
  - If it just happened, it says **"Just now"**.
  - If it's been a few minutes, it says **"5m ago"**.
  - It's like a watch that tells you how old your task is!

---

## 3. The Brain of the App (`src/hooks/useTasks.ts`)
This is the most important part! It's the brain that remembers all the tasks.

- **`export function useTasks()`**
  - This is a special tool called a "Hook." It's like a memory bank.
- **`const [tasks, setTasks] = useState(...)`**
  - `tasks` is the list of chores the brain remembers.
  - `setTasks` is how the brain learns new chores or forgets old ones.
- **`addTask(title, column)`**
  - When you type a new chore and click "ADD," this function runs. It makes a new task with a secret ID and puts it at the top of the list.
- **`deleteTask(id)`**
  - This is the "eraser" function. It looks for a chore with a specific secret ID and throws it away.
- **`moveTask(id, targetColumn)`**
  - This is how we move a chore from one bucket to another. It finds the chore and gives it a new bucket sticker.

---

## 4. The App's Face (`src/components/`)

### Header.tsx (The Title)
- This just shows the big name "WAHALA SORTER" at the top. It's like the cover of a book!

### AddTaskForm.tsx (The Task Maker)
- This is where you type your chores.
- **`useState('')`**: This remembers what you are typing *right now* before you click the button.
- **`handleSubmit`**: When you press Enter or click the button, this tells the "Brain" to add the task.

### TaskCard.tsx (The Chore Card)
- This is a little piece of paper that shows one chore.
- **`draggable`**: This is a magic power that lets you grab the card with your mouse and move it!
- **`onDragStart`**: This tells the computer, "Hey, I'm holding this specific task!"
- **`onDelete`**: This is the little "X" button you click to finish a chore.

### Column.tsx (The Buckets)
- This is one of our three big buckets.
- **`onDragOver`**: This is the bucket saying, "I see you hovering a chore over me! I'm ready to catch it!"
- **`onDrop`**: This is the moment the bucket catches the chore and tells the "Brain" to change its sticker.

---

## 5. Putting it All Together (`src/App.tsx`)
This is like the "Boss" file. It brings the Brain and the Face together.

- It calls **`useTasks()`** to get the memory.
- It puts the **`Header`** at the top.
- It puts the **`AddTaskForm`** below it.
- Then it makes three **`Columns`** and fills them with the right chores. It's like sorting your toys into the right boxes.

---

## 6. Starting the Engine (`main.tsx` & `index.html`)

- **`index.html`**: This is the very first thing the computer reads. It's like the blank paper where everything is drawn. It also loads our pretty fonts from the internet.
- **`main.tsx`**: This is the "Power Switch." It finds the "root" (a spot on the paper) and starts drawing our React app there.

And that's it! All these files work together like a team to help you sort your wahala!
