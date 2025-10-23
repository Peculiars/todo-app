'use client';

import { useState } from 'react';
import { Modal } from '@/components/ui/Modal';
import { Button } from '@/components/ui/Button';
import { SortModalProps, SortOption } from '../../../lib/types';

export function SortModal({ isOpen, onClose, onApply }: SortModalProps) {
  const [sortOption, setSortOption] = useState<SortOption>({
    field: 'date',
    order: 'desc',
  });

  const handleApply = () => {
    onApply(sortOption);
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Sort Tasks">
      <div className="space-y-6 font-exo2">
        <div>
          <h3 className="text-sm font-semibold font-exo2 text-gray-900 dark:text-white  mb-3">Sort By</h3>
          <div className="space-y-2">
            {[
              { value: 'date' as const, label: 'Date' },
              { value: 'progress' as const, label: 'Progress' },
              { value: 'title' as const, label: 'Title' },
              { value: 'comments' as const, label: 'Comments' },
            ].map((option) => (
              <label key={option.value} className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="sortField"
                  checked={sortOption.field === option.value}
                  onChange={() => setSortOption({ ...sortOption, field: option.value })}
                  className="w-4 h-4 text-blue-600 focus:ring-blue-500"
                />
                <span className="text-sm text-gray-700 dark:text-gray-200">{option.label}</span>
              </label>
            ))}
          </div>
        </div>
        <div>
          <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-3">Order</h3>
          <div className="space-y-2">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name="sortOrder"
                checked={sortOption.order === 'asc'}
                onChange={() => setSortOption({ ...sortOption, order: 'asc' })}
                className="w-4 h-4 text-blue-600 focus:ring-blue-500"
              />
              <span className="text-sm text-gray-700 dark:text-gray-200">Ascending</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name="sortOrder"
                checked={sortOption.order === 'desc'}
                onChange={() => setSortOption({ ...sortOption, order: 'desc' })}
                className="w-4 h-4 text-blue-600 focus:ring-blue-500"
              />
              <span className="text-sm text-gray-700 dark:text-gray-200">Descending</span>
            </label>
          </div>
        </div>
        <div className="flex justify-end gap-3 pt-4 border-t">
          <Button variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button variant="primary" onClick={handleApply}>
            Apply
          </Button>
        </div>
      </div>
    </Modal>
  );
}