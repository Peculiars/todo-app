'use client';

import { Modal } from '@/components/ui/Modal';
import { CommentsModalProps } from '../../../lib/types';
import { Avatar } from '@/components/ui/Avatar';

export function CommentsModal({ isOpen, onClose, comments, taskTitle }: CommentsModalProps) {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title={`Comments - ${taskTitle}`}>
      <div className="space-y-4">
        {comments.length === 0 ? (
          <div className="text-center py-8">
            <svg
              className="w-16 h-16 mx-auto text-gray-300 mb-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
              />
            </svg>
            <p className="text-gray-500 text-sm">No comments yet</p>
          </div>
        ) : (
          comments.map((comment) => (
            <div key={comment.id} className="flex gap-3 p-4 bg-gray-50 rounded-xl">
              <Avatar alt={comment.author} size="md" />
              <div className="flex-1">
                <div className="flex items-center justify-between mb-1">
                  <h4 className="font-semibold text-sm text-gray-900">{comment.author}</h4>
                  <span className="text-xs text-gray-500">{comment.timestamp}</span>
                </div>
                <p className="text-sm text-gray-700">{comment.content}</p>
              </div>
            </div>
          ))
        )}
      </div>
    </Modal>
  );
}