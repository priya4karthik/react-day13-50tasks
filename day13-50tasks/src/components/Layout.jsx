import React, { useState, useEffect } from 'react';

export const Layout = ({ children, activeMenu, setActiveMenu }) => {
  const [isSidebarOpen, setSidebarOpen] = useState(true);
  const [isScrolled, setIsScrolled] = useState(false);

  // Task 9: Sticky Header Style Change
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menus = [
    { id: 1, label: 'Navigation (1-10)' },
    { id: 2, label: 'Forms (11-20)' },
    { id: 3, label: 'Data (21-30)' },
    { id: 4, label: 'Components (31-40)' },
    { id: 5, label: 'Advanced (41-50)' }
  ];

  return (
    <div className={`app-container ${!isSidebarOpen ? 'sidebar-closed' : ''}`}>
      {/* Task 1: Sidebar */}
      <aside className="sidebar">
        <div style={{ padding: '24px', fontWeight: 'bold', fontSize: '1.2rem' }}>
          {isSidebarOpen ? 'React-Day 13' : 'D13'}
        </div>
        <nav>
          {menus.map((m) => (
            <button
              key={m.id}
              onClick={() => setActiveMenu(m.id)}
              className={`nav-item ${activeMenu === m.id ? 'active' : ''}`}
              style={{
                width: '100%', padding: '16px', border: 'none', textAlign: 'left',
                background: activeMenu === m.id ? '#2563eb' : 'transparent',
                color: 'white', cursor: 'pointer'
              }}
            >
              {isSidebarOpen ? m.label : m.id}
            </button>
          ))}
        </nav>
      </aside>

      {/* Task 9 & 11: Main Content & Header */}
      <div className="main-wrapper">
        <header className={isScrolled ? 'header-sticky' : ''}>
          <button 
            onClick={() => setSidebarOpen(!isSidebarOpen)}
            style={{ padding: '8px', cursor: 'pointer' }}
          >
            ☰
          </button>
          <div style={{ marginLeft: '20px', fontWeight: '500' }}>
            Section {activeMenu} Logic
          </div>
        </header>

        <main className="content-area">
          {children}
        </main>
      </div>
    </div>
  );
};