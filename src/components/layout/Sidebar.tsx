'use client';

import { useState } from 'react';
import { navigationData } from '../../../lib/navigationData';
import { SidebarHeader } from './SidebarHeader';
import { NavSection } from './NavSection';
import { NavItem } from './NavItem';
import { ThemeToggle } from './ThemeToggle';

export function Sidebar() {
  const [activeSection, setActiveSection] = useState<string>('Projects');
  const [expandedSections, setExpandedSections] = useState<Set<string>>(
    new Set(['Projects'])
  );

  const toggleSection = (section: string) => {
    const newExpanded = new Set(expandedSections);
    if (newExpanded.has(section)) {
      newExpanded.delete(section);
    } else {
      newExpanded.add(section);
    }
    setExpandedSections(newExpanded);
    setActiveSection(section);
  };

  const currentSection = navigationData[activeSection];

  return (
    <aside className="w-64 border-r dark:border-r-0 bg-white dark:bg-[#222327] shadow-lg flex flex-col h-screen transition-colors font-exo2">
      <SidebarHeader title={currentSection.label} />

      <nav className="flex-1 px-4 py-6 space-y-1 overflow-y-auto">
        {Object.keys(navigationData).map((sectionKey) => (
          <NavSection
            key={sectionKey}
            label={sectionKey}
            isExpanded={expandedSections.has(sectionKey)}
            onToggle={() => toggleSection(sectionKey)}
          >
            {navigationData[sectionKey].items.map((item, index) => (
              <NavItem
                key={index}
                label={item.label}
                count={item.count}
                isActive={item.isActive}
              />
            ))}
          </NavSection>
        ))}
      </nav>

      <ThemeToggle />
    </aside>
  );
}