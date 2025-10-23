'use client';
import { Button } from '@/components/ui/Button';
import { Plus, Rows } from 'lucide-react';

export function BoardControls() {
  return (
    <div className="flex items-center justify-between mb-6">
      <div className="flex items-center gap-4">
        <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm font-medium text-gray-900 hover:bg-gray-50 transition-colors">
          <Rows className='w-4 h-4' />
          Board view
        </button>

        <button className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-600 hover:text-gray-900 hover:bg-gray-50 rounded-lg transition-colors">
            <Plus className='w-4 h-4' />
          Add view
        </button>
      </div>

      <div className="flex items-center gap-3">
        <Button variant="ghost" size="sm">
          <div className="flex items-center gap-2">
            Filter
          </div>
        </Button>

        <Button variant="ghost" size="sm">
          <div className="flex items-center gap-2">
            Sort
          </div>
        </Button>

        <Button variant="primary" size="sm">
          <div className="flex items-center gap-2">
            New template
          </div>
        </Button>
      </div>
    </div>
  );
}