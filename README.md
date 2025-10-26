# To do List - Next.js Application

## Features

- Default columns: **To Do**, **Doing**, **Done** (customizable)
- Create custom columns dynamically
- Drag and drop tasks between any columns using the mouse
- Automatic localStorage persistence - data survives page refresh
- Create new tasks in any column
- Edit task title and description
- Delete tasks
- Add comments to tasks by double-clicking
- Responsive design with Bootstrap

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn

### Installation

1. Install dependencies:

```bash
npm install
```

3. Open [http://localhost:3000] in your browser.

## Technologies Used

- **Next.js 14** - React framework
- **TypeScript** - Type safety
- **React Beautiful DnD** - Drag and drop functionality
- **React Bootstrap** - UI components
- **Bootstrap 5** - Styling

## How to Use

### Column Management

1. **Create a Column**: Click "+ Add Column" at the top, enter a title, and click "Add Column"
2. **Edit Column Title**: Click on the column title to edit it inline
3. **Delete a Column**: Click the "×" button next to the column title (this will delete all tasks in it)

### Task Management

1. **Create a Task**: Click "+ Add Task" button in any column, enter title and description, then click "Add"
2. **Move a Task**: Click and hold on a task card, drag it to any column, and release
3. **Edit a Task**: Click the "Edit" button on a task card, modify the content, and click "Save"
4. **Delete a Task**: Click the "Delete" button on a task card and confirm
5. **Add Comment**: Double-click on a task card to open the comment modal, write your comment, and click "Save Comment"

## Project Structure

```
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   └── globals.css
├── components/
│   ├── Board.tsx
│   ├── Column.tsx
│   ├── TaskCard.tsx
│   └── AddTaskForm.tsx
├── types/
│   └── task.ts
└── package.json

## UI Idea
https://codepen.io/RafaelDeJongh/pen/pNpgzo
```
