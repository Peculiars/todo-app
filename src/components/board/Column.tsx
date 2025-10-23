'use client';

import { useDroppable } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { TaskCard } from './TaskCard';
import { ColumnProps } from '../../../lib/types';
import { Plus } from 'lucide-react';

export function Column({ title, status, tasks, count, onAddTask, onEditTask }: ColumnProps) {
  const { setNodeRef } = useDroppable({
    id: status,
  });

  const getStatusColor = () => {
    switch (status) {
      case 'todo':
        return 'bg-orange-500';
      case 'inProgress':
        return 'bg-yellow-500';
      case 'done':
        return 'bg-green-500';
      default:
        return 'bg-gray-500';
    }
  };

  const getBorderColor = () => {
    switch (status) {
      case 'todo':
        return 'border-gray-200';
      case 'inProgress':
        return 'border-gray-200';
      case 'done':
        return 'border-gray-200';
      default:
        return 'border-gray-200';
    }
  };

  return (
    <div className="flex-1 min-w-[320px] dark:bg-[#24262C] p-4 rounded-xl font-exo2 font-semibold">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className={`w-2 h-2 rounded-full ${getStatusColor()}`} />
          <h2 className="font-semibold text-gray-900 dark:text-white text-sm">
            {title} ({count})
          </h2>
        </div>
        <button
          onClick={onAddTask}
          className="text-gray-400 hover:text-gray-600 flex items-center space-x-1"
          title="Add new task"
        >
          <Plus className='w-4 h-4' />
         <span> Add New Task</span>
        </button>
      </div>
      <div
        ref={setNodeRef}
        className={`border-2 border-dashed dark:border-none ${getBorderColor()} rounded-xl p-3 min-h-[600px] transition-colors`}
      >
        <SortableContext items={tasks.map((t) => t.id)} strategy={verticalListSortingStrategy}>
          <div className="space-y-3">
            {tasks.map((task) => (
              <TaskCard key={task.id} task={task} onEdit={() => onEditTask(task)} />
            ))}
          </div>
        </SortableContext>
        {tasks.length === 0 && (
          <div className="flex items-center justify-center h-full min-h-[200px]">
            <p className="text-sm text-gray-400">Drag your task here...</p>
          </div>
        )}
      </div>
    </div>
  );
}