'use client';

import { useState } from 'react';
import { Modal } from '@/components/ui/Modal';
import { Button } from '@/components/ui/Button';
import { FilterModalProps, FilterOptions } from '../../../lib/types';

export function FilterModal({ isOpen, onClose, onApply }: FilterModalProps) {
  const [filters, setFilters] = useState<FilterOptions>({
    status: [],
    progress: 'all',
    hasComments: false,
    hasAttachments: false,
  });

  const handleApply = () => {
    onApply(filters);
    onClose();
  };

  const handleReset = () => {
    setFilters({
      status: [],
      progress: 'all',
      hasComments: false,
      hasAttachments: false,
    });
  };

  const toggleStatus = (status: string) => {
    setFilters((prev) => ({
      ...prev,
      status: prev.status.includes(status)
        ? prev.status.filter((s) => s !== status)
        : [...prev.status, status],
    }));
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Filter Tasks">
      <div className="space-y-6 font-exo2">
        <div>
          <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-3">Status</h3>
          <div className="space-y-2">
            {['todo', 'inProgress', 'done'].map((status) => (
              <label key={status} className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={filters.status.includes(status)}
                  onChange={() => toggleStatus(status)}
                  className="w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                />
                <span className="text-sm text-gray-700 dark:text-gray-200 capitalize">
                  {status === 'inProgress' ? 'In Progress' : status}
                </span>
              </label>
            ))}
          </div>
        </div>
        <div>
          <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-3">Progress</h3>
          <select
            value={filters.progress}
            onChange={(e) => setFilters({ ...filters, progress: e.target.value })}
            className="w-full px-4 py-2 border border-gray-300 dark:text-gray-200 dark:bg-gray-800 rounded-lg focus:ring-2 focus:ring-blue-500"
          >
            <option value="all">All</option>
            <option value="0-3">Low (0-3)</option>
            <option value="4-7">Medium (4-7)</option>
            <option value="8-10">High (8-10)</option>
          </select>
        </div>
        <div>
          <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-3">Other</h3>
          <div className="space-y-2">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={filters.hasComments}
                onChange={(e) => setFilters({ ...filters, hasComments: e.target.checked })}
                className="w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
              />
              <span className="text-sm text-gray-700 dark:text-gray-200">Has Comments</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={filters.hasAttachments}
                onChange={(e) => setFilters({ ...filters, hasAttachments: e.target.checked })}
                className="w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
              />
              <span className="text-sm text-gray-700 dark:text-gray-200">Has Attachments</span>
            </label>
          </div>
        </div>
        <div className="flex justify-end gap-3 pt-4 border-t">
          <Button variant="secondary" onClick={handleReset}>
            Reset
          </Button>
          <Button variant="primary" onClick={handleApply}>
            Apply Filters
          </Button>
        </div>
      </div>
    </Modal>
  );
}