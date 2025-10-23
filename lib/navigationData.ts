export interface MenuItem {
  label: string;
  count?: number;
  isActive?: boolean;
}

export interface NavSection {
  label: string;
  items: MenuItem[];
}

export const navigationData: Record<string, NavSection> = {
  Team: {
    label: 'Team',
    items: [
      { label: 'All members', count: 12 },
      { label: 'Designers', count: 5 },
      { label: 'Developers', count: 7 },
    ],
  },
  Projects: {
    label: 'Projects',
    items: [
      { label: 'All projects', count: 3 },
      { label: 'Design system', isActive: true },
      { label: 'User Flow' },
      { label: 'Ux research' },
    ],
  },
  Tasks: {
    label: 'Tasks',
    items: [
      { label: 'All tasks', count: 11 },
      { label: 'To do', count: 4 },
      { label: 'In progress', count: 4 },
      { label: 'Done', count: 3 },
    ],
  },
  Reminders: {
    label: 'Reminders',
    items: [
      { label: 'All reminders', count: 8 },
      { label: 'Today', count: 3 },
      { label: 'This week', count: 5 },
    ],
  },
  Messengers: {
    label: 'Messengers',
    items: [
      { label: 'All chats', count: 15 },
      { label: 'Unread', count: 4 },
      { label: 'Archived', count: 2 },
    ],
  },
};