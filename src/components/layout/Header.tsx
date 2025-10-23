'use client';

import { useState } from 'react';
import { IconButton } from '@/components/ui/IconButton';
import { Avatar } from '@/components/ui/Avatar';
import { Button } from '@/components/ui/Button';
import { DatePicker } from '@/components/ui/DatePicker';
import { FilterModal } from '@/components/board/FilterModal';
import { SortModal } from '@/components/board/SortModal';
import { ViewModal } from '@/components/board/ViewModal';
import { TemplateModal } from '@/components/board/TemplateModal';
import { HeaderProps } from '../../../lib/types';
import { Bell, Ellipsis, Plus, Rows, Search } from 'lucide-react';
import profileImg from '@/../public/Image (2).svg';

export function Header({ onFilterChange, onSortChange }: HeaderProps) {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [showFilter, setShowFilter] = useState(false);
  const [showSort, setShowSort] = useState(false);
  const [showView, setShowView] = useState(false);
  const [showTemplate, setShowTemplate] = useState(false);

  return (
    <>
      <header className="header-container">
        <div className="header-wrapper">
          <div className=" header-text-wrapper">
            <h1 className="header-text">Welcome back, Vincent</h1>
            <span className="text-lg">👋</span>
          </div>
          <div className="header-actions">
            <IconButton>
              <Search className="size-5" />
            </IconButton>

            <IconButton>
              <Bell className="size-5" />
            </IconButton>

            <DatePicker selectedDate={selectedDate} onDateChange={setSelectedDate} />

            <Avatar src={profileImg} size="md" alt="Vincent" />
          </div>
        </div>

        <div className="header-bottom-container">
          <div className="header-bottom-left">
            <button className="header-button">
              <Rows className="size-4" />
              Board view
            </button>

            <button onClick={() => setShowView(true)} className="header-button-view" >
              <div className='p-0.5 rounded-full bg-gray-200 dark:bg-[#FFFFFF14]'>
                <Plus className='size-4 text-gray-600 dark:text-[#FFFFFF]'/>
              </div>
              Add view
            </button>
          </div>

          <div className="header-bottom-right">
            <Button variant="ghost" size="sm" onClick={() => setShowFilter(true)}>
              <div className="header-bottom-right-filter">
                Filter
              </div>
            </Button>

            <Button variant="ghost" size="sm" onClick={() => setShowSort(true)}>
              <div className="header-bottom-right">
                Sort
              </div>
            </Button>

            <Button variant="ghost" size="sm" onClick={() => setShowSort(true)}>
              <div className="rounded-full p-1 border border-gray-200 dark:bg-[#FFFFFF14]">
                <Ellipsis className="size-4 text-gray-600 dark:text-[#FFFFFF]"/>
              </div>
            </Button>

            <Button className='dark:text-white dark:bg-[#4B69FF] dark:hover:bg-transparent rounded-full' size="sm" onClick={() => setShowTemplate(true)}>
              <div className="header-bottom-right ">
                New template
              </div>
            </Button>
          </div>
        </div>
      </header>
      <FilterModal
        isOpen={showFilter}
        onClose={() => setShowFilter(false)}
        onApply={(filters) => onFilterChange?.(filters)}
      />
      <SortModal
        isOpen={showSort}
        onClose={() => setShowSort(false)}
        onApply={(sort) => onSortChange?.(sort)}
      />
      <ViewModal
        isOpen={showView}
        onClose={() => setShowView(false)}
        onSave={(viewName) => console.log('New view:', viewName)}
      />
      <TemplateModal
        isOpen={showTemplate}
        onClose={() => setShowTemplate(false)}
        onSelect={(template) => console.log('Selected template:', template)}
      />
    </>
  );
}