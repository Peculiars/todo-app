# Todo app - Project Management Application

A beautiful, feature-rich project management application built with Next.js 14, TypeScript, and Three.js. The Todo APp offers an intuitive Kanban board interface with drag-and-drop functionality, 3D task visualization, and a sleek dark mode.

## Features

### Core Functionality
- **Kanban Board** - Organize tasks across Todo, In Progress, and Done columns
- **Drag & Drop** - Seamlessly move tasks between columns and reorder within columns
- **Smart Progress** - Auto-updates progress based on column (Todo: 0, In Progress: 5, Done: 10)
- **Comments & Attachments** - View task comments and attachments in dedicated modals
- **Task Management** - Create, edit, and manage tasks with rich details

### Visual & UX
- **Dark/Light Mode** - Toggle between themes with persistent preference
- **3D Visualization** - Interactive Three.js visualization of task progress
- **Responsive Design** - Beautiful UI that works across all devices
- **Smooth Animations** - Polished transitions and micro-interactions

### Organization
- **Filter Tasks** - Filter by status, progress, comments, and attachments
- **Sort Tasks** - Sort by date, progress, title, or comments
- **Calendar** - Functional date picker for task due dates
- **Views** - Create custom views for different workflows
- **Templates** - Quick-start templates for common project types

## Tech Stack

- **Framework:** [Next.js 14](https://nextjs.org/) (App Router)
- **Language:** [TypeScript](https://www.typescriptlang.org/)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/)
- **Drag & Drop:** [@dnd-kit](https://dndkit.com/)
- **3D Graphics:** [Three.js](https://threejs.org/) + [React Three Fiber](https://docs.pmnd.rs/react-three-fiber)
- **Icons:** [Lucide React](https://lucide.dev/) + [React Icons](https://react-icons.github.io/react-icons/)
- **State Management:** React Context API

## Installation

### Prerequisites
- Node.js 18.x or higher
- npm, yarn, or pnpm

### Setup

1. **Clone the repository**
```bash
git clone https://github.com/Peculiars/todo-app.git
cd todo-app
```

2. **Install dependencies**
```bash
npm install
# or
yarn install
# or
pnpm install
```

3. **Run the development server**
```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

4. **Open your browser**
```
http://localhost:3000
```

## Key Features Explained

### Drag & Drop System
The application uses `@dnd-kit` for a smooth drag-and-drop experience:
- Drag tasks within columns to reorder
- Drag tasks between columns to change status
- Visual feedback during dragging
- Auto-scroll when dragging near edges

### Smart Progress System
Tasks automatically update their progress when moved:
```typescript
Todo Column      → Progress: 0  (Red)
In Progress      → Progress: 5  (Yellow)
Done Column      → Progress: 10 (Green)
```

### 3D Visualization
Interactive Three.js scene showing:
- Real-time task distribution across columns
- Animated 3D bars representing each column
- Floating indicators for task counts
- Auto-rotating scene with manual controls

### Dark Mode
Persistent theme switching:
- Toggle between light and dark themes
- Preference saved to localStorage
- Smooth transitions across all components
- Optimized for accessibility

## Configuration


### Adding New Task Statuses
1. Update types in `src/lib/types.ts`
2. Add column in `src/lib/constants.ts`
3. Update progress mapping in `src/context/Context.tsx`

## Usage Guide

### Creating a Task
1. Click the `+` icon in any column header
2. Fill in task details (title, description, etc.)
3. Click "Create Task"

### Editing a Task
1. Click on any task card
2. Modify the details in the modal
3. Click "Save Changes"

### Moving Tasks
1. Click and hold a task card
2. Drag to desired position or column
3. Release to drop

### Viewing Comments/Attachments
1. Click the comment or attachment icon on a task
2. View details in the modal

### Filtering & Sorting
1. Click "Filter" or "Sort" in the header
2. Select your criteria
3. Click "Apply"

### Switching Themes
1. Scroll to the bottom of the left sidebar
2. Click "Light" or "Dark" button

## 🚀 Deployment

### Vercel (Recommended)
1. Push your code to GitHub
2. Import project in [Vercel](https://vercel.com)
3. Deploy with default settings
```bash
# Or use Vercel CLI
npm i -g vercel
vercel
```

### Build for Production
```bash
npm run build
npm start
```

##  Future Enhancements

Potential features to add:
- [ ] Task deletion UI
- [ ] Search functionality
- [ ] Notification system
- [ ] Add comments and attachments
- [ ] Task dependencies
- [ ] Team collaboration
- [ ] Activity timeline
- [ ] Export/Import data
- [ ] Backend integration
- [ ] Real-time updates
- [ ] Mobile responsiveness app

---

**Built with ❤️ using Next.js and TypeScript**