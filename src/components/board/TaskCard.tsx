'use client';

import { useState } from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { TaskCardProps } from '../../../lib/types';
import { AvatarGroup } from '@/components/ui/AvatarGroup';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { IconButton } from '@/components/ui/IconButton';
import { CommentsModal } from './CommentsModal';
import { AttachmentsModal } from './AttachmentsModal';
import { Ellipsis, MessageSquareText, Paperclip } from 'lucide-react';

export function TaskCard({ task, onEdit }: TaskCardProps) {
  const [showComments, setShowComments] = useState(false);
  const [showAttachments, setShowAttachments] = useState(false);

  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: task.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  const handleCardClick = (e: React.MouseEvent) => {
    const target = e.target as HTMLElement;
    if (!target.closest('button') && onEdit) {
      onEdit();
    }
  };

  return (
    <>
      <div
        ref={setNodeRef}
        style={style}
        {...attributes}
        {...listeners}
        onClick={handleCardClick}
        className={`bg-white dark:bg-[#292B31] rounded-xl p-4 shadow-sm border-2 border-[#1C1D220F] ${
          isDragging ? 'border-blue-400 border-dashed' : 'border-transparent bg-[#F9FAFB] dark:bg-[#292B31]'
        } hover:shadow-md transition-all cursor-grab active:cursor-grabbing group`}
      >
        <div className="flex items-start justify-between mb-3">
          <div className="flex-1">
            <h3 className=" text-[#1C1D22] dark:text-white text-base font-bold mb-1 dark:group-hover:text-gray-400 group-hover:text-blue-600 transition-colors">
              {task.title}
            </h3>
            <p className="text-sm text-[#1C1D2280] dark:text-gray-400">{task.description}</p>
          </div>
          <IconButton
            size="sm"
            className="opacity-0 group-hover:opacity-100"
            onClick={(e) => {
              e.stopPropagation();
              onEdit?.();
            }}
          >
            <Ellipsis className="w-4 h-4" />
          </IconButton>
        </div>
        <div className="mb-4">
          <ProgressBar value={task.progress} max={10} />
        </div>

        <div className="flex items-center justify-between">
          <span className="text-sm bg-[#FF79791A] rounded-full dark:bg-[#FFFFFF0F] px-3 py-1 dark:text-gray-300 text-[#FF7979]">{task.date}</span>
          <div className="flex items-center gap-3">
            {task.comments > 0 && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setShowComments(true);
                }}
                className="flex items-center gap-1 text-gray-500 dark:text-gray-200 hover:text-blue-600 transition-colors"
              >
                <MessageSquareText className="w-4 h-4" />
                <span className="text-xs">{task.comments}</span>
              </button>
            )}
            {task.attachments > 0 && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setShowAttachments(true);
                }}
                className="flex items-center gap-1 text-gray-500 dark:text-gray-200 hover:text-blue-600 transition-colors"
              >
                <Paperclip className="w-4 h-4" />
                <span className="text-xs">{task.attachments}</span>
              </button>
            )}

            <AvatarGroup avatars={task.assignees} max={4} />
          </div>
        </div>
      </div>
      <CommentsModal
        isOpen={showComments}
        onClose={() => setShowComments(false)}
        comments={task.commentsList || []}
        taskTitle={task.title}
      />

      <AttachmentsModal
        isOpen={showAttachments}
        onClose={() => setShowAttachments(false)}
        attachments={task.attachmentsList || []}
        taskTitle={task.title}
      />
    </>
  );
}