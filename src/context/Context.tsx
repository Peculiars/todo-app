'use client';

import { createContext, useContext, useState, ReactNode } from 'react';
import { arrayMove } from '@dnd-kit/sortable';
import { Task, TaskContextType, TaskStatus } from '../../lib/types';
import { MOCK_TASKS } from '../../lib/constants';

const TaskContext = createContext<TaskContextType | undefined>(undefined);

const getProgressByStatus = (status: TaskStatus): number => {
  switch (status) {
    case 'todo':
      return 0;
    case 'inProgress':
      return 5;
    case 'done':
      return 10;
    default:
      return 0;
  }
};

export function TaskProvider({ children }: { children: ReactNode }) {
  const [tasks, setTasks] = useState<Task[]>(MOCK_TASKS);

  const addTask = (task: Omit<Task, 'id'>) => {
    const newTask = {
      ...task,
      id: Date.now().toString(),
      progress: getProgressByStatus(task.status),
    };
    setTasks((prev) => [...prev, newTask]);
  };

  const updateTask = (id: string, updates: Partial<Task>) => {
    setTasks((prev) =>
      prev.map((task) => {
        if (task.id === id) {
          const updatedTask = { ...task, ...updates };
          // Auto-update progress if status changed
          if (updates.status && updates.status !== task.status) {
            updatedTask.progress = getProgressByStatus(updates.status);
          }
          return updatedTask;
        }
        return task;
      })
    );
  };

  const deleteTask = (id: string) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  };

  const moveTask = (id: string, newStatus: TaskStatus) => {
    setTasks((prev) => {
      const task = prev.find((t) => t.id === id);
      if (!task) return prev;

      const tasksInNewColumn = prev.filter((t) => t.status === newStatus);
      const newOrder = tasksInNewColumn.length;

      // Auto-update progress based on new status
      const newProgress = getProgressByStatus(newStatus);

      return prev.map((t) =>
        t.id === id
          ? { ...t, status: newStatus, order: newOrder, progress: newProgress }
          : t
      );
    });
  };

  const reorderTasks = (activeId: string, overId: string) => {
    setTasks((prev) => {
      const activeTask = prev.find((t) => t.id === activeId);
      const overTask = prev.find((t) => t.id === overId);

      if (!activeTask || !overTask) return prev;

      if (activeTask.status === overTask.status) {
        const tasksInColumn = prev
          .filter((t) => t.status === activeTask.status)
          .sort((a, b) => a.order - b.order);

        const oldIndex = tasksInColumn.findIndex((t) => t.id === activeId);
        const newIndex = tasksInColumn.findIndex((t) => t.id === overId);

        const reorderedTasks = arrayMove(tasksInColumn, oldIndex, newIndex);

        const updatedTasks = reorderedTasks.map((task, index) => ({
          ...task,
          order: index,
        }));

        return prev.map(
          (task) => updatedTasks.find((t) => t.id === task.id) || task
        );
      }

      const tasksInNewColumn = prev
        .filter((t) => t.status === overTask.status && t.id !== activeId)
        .sort((a, b) => a.order - b.order);

      const newIndex = tasksInNewColumn.findIndex((t) => t.id === overId);

      // Auto-update progress when moving to new column
      const newProgress = getProgressByStatus(overTask.status);

      tasksInNewColumn.splice(newIndex, 0, {
        ...activeTask,
        status: overTask.status,
        progress: newProgress,
      });

      const updatedTasksInNewColumn = tasksInNewColumn.map((task, index) => ({
        ...task,
        order: index,
        status: overTask.status,
      }));

      const tasksInOldColumn = prev
        .filter((t) => t.status === activeTask.status && t.id !== activeId)
        .sort((a, b) => a.order - b.order)
        .map((task, index) => ({
          ...task,
          order: index,
        }));

      return prev.map((task) => {
        const updatedInNew = updatedTasksInNewColumn.find((t) => t.id === task.id);
        const updatedInOld = tasksInOldColumn.find((t) => t.id === task.id);
        return updatedInNew || updatedInOld || task;
      });
    });
  };

  return (
    <TaskContext.Provider
      value={{ tasks, addTask, updateTask, deleteTask, moveTask, reorderTasks }}
    >
      {children}
    </TaskContext.Provider>
  );
}

export function useTasks() {
  const context = useContext(TaskContext);
  if (!context) {
    throw new Error('useTasks must be used within TaskProvider');
  }
  return context;
}