import { StaticImageData } from "next/image";
import { ReactNode } from "react";

export type TaskStatus = 'todo' | 'inProgress' | 'done';

export interface Comment {
  id: string;
  author: string;
  avatar?: string;
  content: string;
  timestamp: string;
}

export interface Attachment {
  id: string;
  name: string;
  url: string;
  type: string;
  size?: string;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  status: TaskStatus;
  progress: number; 
  date: string;
  comments: number;
  attachments: number;
  assignees: string[];
  order: number;
  commentsList?: Comment[];
  attachmentsList?: Attachment[];
}

export interface Column {
  id: TaskStatus;
  title: string;
  count: number;
}

export interface TaskContextType {
  tasks: Task[];
  addTask: (task: Omit<Task, 'id'>) => void;
  updateTask: (id: string, updates: Partial<Task>) => void;
  deleteTask: (id: string) => void;
  moveTask: (id: string, newStatus: TaskStatus) => void;
}


export interface HeaderProps {
  onFilterChange?: (filters: FilterOptions) => void;
  onSortChange?: (sort: SortOption) => void;
}

export interface DatePickerProps {
  selectedDate: Date;
  onDateChange: (date: Date) => void;
}

export interface IconNavItem {
  icon: ReactNode;
  label: string;
  isActive?: boolean;
}

export interface NavItemProps {
  label: string;
  count?: number;
  isActive?: boolean;
  onClick?: () => void;
}

export interface NavSectionProps {
  label: string;
  isExpanded: boolean;
  onToggle: () => void;
  children: ReactNode;
}

export interface SidebarHeaderProps {
  title: string;
}

export interface ThemeToggleProps {
  isLightMode: boolean;
  onToggle: (isLight: boolean) => void;
}

export interface AttachmentsModalProps {
  isOpen: boolean;
  onClose: () => void;
  attachments: Attachment[];
  taskTitle: string;
}

export interface ColumnProps {
  title: string;
  status: TaskStatus;
  tasks: Task[];
  count: number;
  onAddTask: () => void;
  onEditTask: (task: Task) => void;
}

export interface CommentsModalProps {
  isOpen: boolean;
  onClose: () => void;
  comments: Comment[];
  taskTitle: string;
}

export interface FilterModalProps {
  isOpen: boolean;
  onClose: () => void;
  onApply: (filters: FilterOptions) => void;
}

export interface FilterOptions {
  status: string[];
  progress: string;
  hasComments: boolean;
  hasAttachments: boolean;
}

export interface SortModalProps {
  isOpen: boolean;
  onClose: () => void;
  onApply: (sortOption: SortOption) => void;
}

export interface SortOption {
  field: 'date' | 'progress' | 'title' | 'comments';
  order: 'asc' | 'desc';
}

export interface TaskCardProps {
  task: Task;
  onEdit?: () => void;
}

export interface TaskFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (task: Partial<Task>) => void;
  task?: Task | null;
  defaultStatus?: TaskStatus;
}

export interface TemplateModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelect: (template: string) => void;
}

export interface ViewModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (viewName: string) => void;
}

export interface AvatarProps {
  src?: string | StaticImageData;
  alt?: string;
  size?: 'sm' | 'md' | 'lg';
}

export interface AvatarGroupProps {
  avatars: string[];
  max?: number;
}

export interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
}

export interface ProgressBarProps {
  value: number;
  max?: number;
  color?: string;
}

export interface TaskContextType {
  tasks: Task[];
  addTask: (task: Omit<Task, 'id'>) => void;
  updateTask: (id: string, updates: Partial<Task>) => void;
  deleteTask: (id: string) => void;
  moveTask: (id: string, newStatus: TaskStatus) => void;
  reorderTasks: (activeId: string, overId: string) => void;
}

export type Theme = 'light' | 'dark';

export interface ThemeContextType {
  theme: Theme;
  toggleTheme: () => void;
  setTheme: (theme: Theme) => void;
}