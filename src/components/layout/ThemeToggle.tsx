'use client';
import { useTheme } from '@/context/ThemeContext';
import { Moon, Sun } from 'lucide-react';

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();

  return (
    <div className="p-4 dark:[#FFFFFF0A]">
      <div className="flex items-center justify-center gap-2 bg-[#1C1D220A] dark:bg-[#FFFFFF0A] rounded-full p-1">
        <button
          onClick={() => setTheme('light')}
          className={`flex-1 px-3 py-1 rounded-full text-sm font-medium transition-colors ${
            theme === 'light'
              ? 'bg-white dark:bg-gray-700 text-gray-900 dark:text-white shadow-lg'
              : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
          }`}
        >
          <span className='flex items-center space-x-2'>
              <Sun  className='size-4'/>
              <span>Light</span>
          </span>
        </button>
        <button
          onClick={() => setTheme('dark')}
          className={`flex-1 px-3 py-1 rounded-full text-sm font-medium transition-colors ${
            theme === 'dark'
              ? 'bg-white dark:bg-[#FFFFFF0F] text-gray-900 dark:text-white shadow-lg'
              : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
          }`}
        >
            <span className='flex items-center space-x-2'>
              <Moon  className='size-4'/>
              <span>Dark</span>
            </span>
        </button>
      </div>
    </div>
  );
}