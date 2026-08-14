# Claude Task Manager

A simple, single-page task manager built with vanilla HTML, CSS, and JavaScript.

## Description

Claude Task Manager lets you add tasks, mark them complete, filter them by status, and track how many remain — all in the browser, with no backend and no build step. Tasks persist locally via `localStorage`, so your list survives a page refresh.

## Features

- Add new tasks via a simple input form
- Mark tasks as complete/incomplete with a checkbox
- Delete individual tasks
- Filter tasks by All / Active / Completed
- Live counter showing how many tasks remain
- Empty-state message when there are no tasks
- Data persisted locally in the browser (`localStorage`)

## Technologies Used

- HTML5
- CSS3
- Vanilla JavaScript (ES6+, no frameworks or libraries)

## Running Locally

No build step or dependencies are required.

1. Clone the repository:
   ```
   git clone https://github.com/nehasharma0110/claude-task-manager.git
   cd claude-task-manager
   ```
2. Open `index.html` directly in your browser, **or** serve it locally, e.g.:
   ```
   npx serve .
   ```
   or
   ```
   python -m http.server
   ```
3. Visit the page and start adding tasks.

## Project Structure

```
claude-task-manager/
├── index.html   # App markup and structure
├── style.css    # App styling
├── script.js    # App logic (state, rendering, event handling)
└── README.md    # Project documentation
```
