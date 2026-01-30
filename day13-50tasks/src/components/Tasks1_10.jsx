import React, { useState, useEffect, useRef } from 'react';

const Tasks1_10 = () => {
  // --- States for Logic ---
  const [isDropOpen, setIsDropOpen] = useState(false); // Task 3
  const [showTooltip, setShowTooltip] = useState(false); // Task 4
  const [activeAccordion, setActiveAccordion] = useState(null); // Task 5
  const [isModalOpen, setIsModalOpen] = useState(false); // Task 6
  const dropdownRef = useRef(null);
  const [showNotification, setShowNotification] = useState(false); // Task 8
const [isScrolled, setIsScrolled] = useState(false); // Task 9
const [showBackToTop, setShowBackToTop] = useState(false); // Task 10

  // --- Task 3: Close Dropdown on Outside Click ---
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // --- Task 6 & 7: ESC Key & Body Scroll Lock ---
  useEffect(() => {
    const handleEsc = (e) => { if (e.key === 'Escape') setIsModalOpen(false); };
    if (isModalOpen) {
      document.body.style.overflow = 'hidden'; // Task 7
      window.addEventListener('keydown', handleEsc);
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isModalOpen]);
// Tasks 9 & 10: Scroll Detection
useEffect(() => {
  const handleScroll = () => {
    setIsScrolled(window.scrollY > 50); // Task 9
    setShowBackToTop(window.scrollY > 300); // Task 10
  };
  window.addEventListener("scroll", handleScroll);
  return () => window.removeEventListener("scroll", handleScroll);
}, []);

// Task 8: Auto-hide notification
useEffect(() => {
  if (showNotification) {
    const timer = setTimeout(() => setShowNotification(false), 3000);
    return () => clearTimeout(timer);
  }
}, [showNotification]);
  return (
    <div style={{ padding: '10px' }}>
      <h2 style={{ marginBottom: '20px', color: '#1e293b' }}>Section 1: Interactive Essentials</h2>

      {/* Task 3: Dropdown */}
      <div className="task-card" style={cardStyle}>
        <h3>3. Dropdown (Click Outside to Close)</h3>
        <div ref={dropdownRef} style={{ position: 'relative', display: 'inline-block' }}>
          <button onClick={() => setIsDropOpen(!isDropOpen)} style={btnStyle}>
            Dropdown Menu ▾
          </button>
          {isDropOpen && (
            <div style={dropdownMenuStyle}>
              <div style={itemStyle}>Profile Settings</div>
              <div style={itemStyle}>Billing</div>
              <div style={{ ...itemStyle, color: 'red' }}>Logout</div>
            </div>
          )}
        </div>
      </div>

      {/* Task 4: Tooltip */}
      <div className="task-card" style={cardStyle}>
        <h3>4. Tooltip on Hover</h3>
        <div style={{ position: 'relative', display: 'inline-block' }}>
          <button 
            onMouseEnter={() => setShowTooltip(true)} 
            onMouseLeave={() => setShowTooltip(false)}
            style={btnStyle}
          >
            Hover Me
          </button>
          {showTooltip && (
            <div style={tooltipStyle}>Useful information here!</div>
          )}
        </div>
      </div>

      {/* Task 5: Accordion */}
      <div className="task-card" style={cardStyle}>
        <h3>5. Accordion (One at a time)</h3>
        {[1, 2].map((id) => (
          <div key={id} style={{ border: '1px solid #e2e8f0', borderRadius: '4px', marginBottom: '8px' }}>
            <div 
              onClick={() => setActiveAccordion(activeAccordion === id ? null : id)}
              style={{ padding: '12px', background: '#f8fafc', cursor: 'pointer', fontWeight: '600' }}
            >
              Toggle Panel {id} {activeAccordion === id ? '▴' : '▾'}
            </div>
            {activeAccordion === id && (
              <div style={{ padding: '12px', borderTop: '1px solid #e2e8f0', color: '#64748b' }}>
                This is the content for panel {id}. When you open another, this will close.
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Task 6 & 7: Modal */}
      <div className="task-card" style={cardStyle}>
        <h3>6 & 7. Modal & Scroll Lock</h3>
        <button onClick={() => setIsModalOpen(true)} style={{ ...btnStyle, background: '#2563eb', color: 'white' }}>
          Open Modal
        </button>
        
        {isModalOpen && (
          <div style={modalOverlayStyle} onClick={() => setIsModalOpen(false)}>
            <div style={modalContentStyle} onClick={e => e.stopPropagation()}>
              <h3>Modal Title</h3>
              <p style={{ margin: '15px 0', color: '#64748b' }}>
                Background scrolling is now disabled (Task 7). <br/>
                Press <b>ESC</b> or click the backdrop to close.
              </p>
              <button onClick={() => setIsModalOpen(false)} style={btnStyle}>Close</button>
            </div>
          </div>
        )}
      </div>
      {/* Task 8: Notification (Toast) */}
<div className="task-card" style={cardStyle}>
  <h3>8. Auto-hiding Notification</h3>
  <button onClick={() => setShowNotification(true)} style={btnStyle}>
    Show Success Message
  </button>
  {showNotification && (
    <div style={notificationStyle}>
      ✅ Task completed successfully! (Hiding in 3s)
    </div>
  )}
</div>

{/* Task 9: Sticky Header Indicator */}
<div className="task-card" style={cardStyle}>
  <h3>9. Sticky Header Logic</h3>
  <p style={{ color: isScrolled ? '#2563eb' : '#64748b' }}>
    {isScrolled ? "Header is now in 'Sticky' mode!" : "Scroll down to trigger sticky header style."}
  </p>
</div>

{/* Task 10: Back to Top Button */}
{showBackToTop && (
  <button 
    onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
    style={backToTopStyle}
  >
    ↑
  </button>
)}
    </div>
    
  );
};

// --- Corrected Stylish Inline Constants ---
const cardStyle = { 
  background: 'white', 
  padding: '20px', 
  borderRadius: '12px', 
  marginBottom: '20px', 
  boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
  textAlign: 'left' 
};

const btnStyle = { 
  padding: '10px 18px', 
  borderRadius: '6px', 
  border: '1px solid #cbd5e1', 
  background: 'white', 
  cursor: 'pointer', 
  fontWeight: '500',
  marginRight: '10px'
};

const dropdownMenuStyle = { 
  position: 'absolute', 
  top: '110%', 
  left: 0, 
  background: 'white', 
  border: '1px solid #e2e8f0', 
  borderRadius: '8px', 
  boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)', 
  zIndex: 100, 
  minWidth: '160px', 
  padding: '8px' 
};

const itemStyle = { 
  padding: '8px 12px', 
  cursor: 'pointer', 
  borderRadius: '4px', 
  fontSize: '14px',
  textAlign: 'left'
};

// FIXED LINE 121: whiteSpace instead of white-space
// const tooltipStyle = { 
//   position: 'absolute', 
//   bottom: '120%', 
//   left: '50%', 
//   transform: 'translateX(-50%)', 
//   background: '#1e293b', 
//   color: 'white', 
//   padding: '6px 12px', 
//   borderRadius: '6px', 
//   fontSize: '12px', 
//   whiteSpace: 'nowrap', 
//   zIndex: 200 
// };
const tooltipStyle = {
  position: 'absolute',
  bottom: '120%',
  left: '50%',
  transform: 'translateX(-50%)',
  background: '#1e293b',
  color: 'white',
  padding: '6px 12px',
  borderRadius: '6px',
  fontSize: '12px',
  whiteSpace: 'nowrap', // CHANGE white-space TO whiteSpace
  zIndex: 200
};
const modalOverlayStyle = { 
  position: 'fixed', 
  inset: 0, 
  background: 'rgba(15, 23, 42, 0.5)', 
  display: 'flex', 
  alignItems: 'center', 
  justifyContent: 'center', 
  zIndex: 1000, 
  backdropFilter: 'blur(4px)' 
};

const modalContentStyle = { 
  background: 'white', 
  padding: '30px', 
  borderRadius: '16px', 
  maxWidth: '400px', 
  width: '90%', 
  boxShadow: '0 20px 25px -5px rgba(0,0,0,0.1)' 
};
const notificationStyle = {
  marginTop: '10px',
  padding: '12px',
  background: '#dcfce7',
  color: '#166534',
  borderRadius: '6px',
  border: '1px solid #bbf7d0',
  animation: 'fadeIn 0.3s ease'
};

const backToTopStyle = {
  position: 'fixed',
  bottom: '30px',
  right: '30px',
  width: '50px',
  height: '50px',
  borderRadius: '50%',
  background: '#2563eb',
  color: 'white',
  border: 'none',
  cursor: 'pointer',
  boxShadow: '0 4px 12px rgba(37, 99, 235, 0.4)',
  fontSize: '20px',
  zIndex: 1000
};

export default Tasks1_10;