'use client';
import { Modal } from '@/components/ui/Modal';
import { TemplateModalProps } from '../../../lib/types';

const templates = [
  {
    id: 'blank',
    name: 'Blank Project',
    description: 'Start from scratch with an empty board',
    icon: '📄',
  },
  {
    id: 'agile',
    name: 'Agile Sprint',
    description: 'Sprint planning with user stories and tasks',
    icon: '🏃',
  },
  {
    id: 'marketing',
    name: 'Marketing Campaign',
    description: 'Plan and track marketing campaigns',
    icon: '📢',
  },
  {
    id: 'product',
    name: 'Product Launch',
    description: 'Manage product launch timeline',
    icon: '🚀',
  },
];

export function TemplateModal({ isOpen, onClose, onSelect }: TemplateModalProps) {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Choose a Template">
      <div className="grid grid-cols-2 gap-4 font-exo2">
        {templates.map((template) => (
          <button
            key={template.id}
            onClick={() => {
              onSelect(template.id);
              onClose();
            }}
            className="p-4 border-2 border-gray-200 rounded-xl hover:border-blue-500 hover:bg-blue-50 dark:hover:bg-slate-600 transition-all text-left group"
          >
            <div className="text-3xl mb-2">{template.icon}</div>
            <h3 className="font-semibold text-gray-900 dark:text-white mb-1 group-hover:text-blue-600">
              {template.name}
            </h3>
            <p className="text-xs text-gray-500 dark:text-gray-200">{template.description}</p>
          </button>
        ))}
      </div>
    </Modal>
  );
}