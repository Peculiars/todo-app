'use client';

import { useState } from 'react';
import { Modal } from '@/components/ui/Modal';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { ViewModalProps } from '../../../lib/types';

export function ViewModal({ isOpen, onClose, onSave }: ViewModalProps) {
  const [viewName, setViewName] = useState('');

  const handleSave = () => {
    if (viewName.trim()) {
      onSave(viewName);
      setViewName('');
      onClose();
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Add New View">
      <div className="space-y-4">
        <Input
          label="View Name"
          value={viewName}
          onChange={(e) => setViewName(e.target.value)}
          placeholder="Enter view name..."
          autoFocus
        />

        <div className="flex justify-end gap-3 pt-4">
          <Button variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button variant="primary" onClick={handleSave} disabled={!viewName.trim()}>
            Create View
          </Button>
        </div>
      </div>
    </Modal>
  );
}