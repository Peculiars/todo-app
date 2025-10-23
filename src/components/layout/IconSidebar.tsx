'use client';
import { useState } from 'react';
import Image from 'next/image';
import logo from '@/../public/Logo.svg'
import { Calendar, CloudUpload, Columns3, LayoutGrid, LogOut, SlidersHorizontal, SquareChartGantt, User } from 'lucide-react';
import { FaCircle } from "react-icons/fa";
import { IconNavItem } from '../../../lib/types';

export function IconSidebar() {
  const [activeIndex, setActiveIndex] = useState(1);

  const navItems: IconNavItem[] = [
    {
      icon: (
        <LayoutGrid className='size-5'/>
      ),
      label: 'Dashboard',
    },
    {
      icon: (
        <User className='size-5'/>
      ),
      label: 'User management',
      isActive: true,
    },
    {
      icon: (
        <Calendar className='size-5'/>
      ),
      label: 'Calendar',
    },
    {
      icon: (
         <SquareChartGantt className='size-5'/>
      ),
      label: 'Task Analytics',
    },
    {
      icon: (
         <CloudUpload className='size-5'/>
      ),
      label: 'Upload Data',
    },
    {
      icon: (
         <Columns3 className='size-5'/>
      ),
      label: 'Columns',
    },
    {
      icon: (
        <SlidersHorizontal className='size-5'/>
      ),
      label: 'Settings',
    },
  ];

  return (
    <aside className="icon-sidebar-container">
        <div className='icon-sidebar-assets-container'>
            <div className='cirle-container'>
                <FaCircle className='cirle-1'/>
                <FaCircle className='cirle-2'/>
                <FaCircle className='cirle-3'/>
            </div>
            <div className="size-6">
                <Image src={logo} alt='project logo' quality={50} width={50} height={50} priority className='size-6'/>
            </div>
        </div>
        <nav className="icon-sidebar-nav">
            {navItems.map((item, index) => (
                <button key={index} onClick={() => setActiveIndex(index)} className={`icon-sidebar-nav-btn ${
                    index === activeIndex ? 'icon-sidebar-nav-btn-active' : 'icon-sidebar-nav-btn-not-active'}`}
                    title={item.label}>
                    {item.icon}
                    <div className="icon-sidebar-nav-label">
                      {item.label}
                    </div>
                </button>
            ))}
        </nav>
        <button className="icon-sidebar-nav-logout-btn">
          <LogOut className='size-5'/>
        </button>
    </aside>
  );
}