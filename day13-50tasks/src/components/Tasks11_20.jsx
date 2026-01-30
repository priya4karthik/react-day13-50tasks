import React, { useState, useEffect } from 'react';

const Tasks11_20 = () => {
  // --- Task 12-15: Form State ---
  const [isFocused, setIsFocused] = useState(false);
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  // --- Task 16-20: Data State ---
  const [searchTerm, setSearchTerm] = useState("");
  const [debouncedValue, setDebouncedValue] = useState("");
  const [sortOrder, setSortOrder] = useState('asc');
  
  const rawData = ["React", "Angular", "Vue", "Svelte", "Next.js", "Nuxt", "Node.js"];

  // Task 18: Debounce Logic (Wait 500ms before filtering)
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(searchTerm);
    }, 500);
    return () => clearTimeout(handler);
  }, [searchTerm]);

  // Task 17 & 19: Filter and Sort Logic
  const filteredData = rawData
    .filter(item => item.toLowerCase().includes(debouncedValue.toLowerCase()))
    .sort((a, b) => {
      return sortOrder === 'asc' ? a.localeCompare(b) : b.localeCompare(a);
    });

  return (
    <div>
      <h2 style={{ marginBottom: '20px' }}>Section 2: Forms & Data Engine</h2>

      {/* TASK 12 & 13: Input Focus & Helper Text */}
      <div style={cardStyle}>
        <h3>12 & 13. Focus Highlight & Helper</h3>
        <input 
          style={{ 
            ...inputStyle, 
            borderColor: isFocused ? '#2563eb' : '#cbd5e1',
            boxShadow: isFocused ? '0 0 0 3px rgba(37, 99, 235, 0.2)' : 'none'
          }}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          placeholder="Type something..."
        />
        {isFocused && <p style={{ fontSize: '12px', color: '#2563eb', marginTop: '5px' }}>13. Helper: You are currently editing this field.</p>}
      </div>

      {/* TASK 14 & 15: Password Strength & Toggle */}
      <div style={cardStyle}>
        <h3>14 & 15. Password Logic</h3>
        <div style={{ display: 'flex', gap: '10px' }}>
          <input 
            type={showPassword ? "text" : "password"}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={inputStyle}
            placeholder="Enter password"
          />
          <button onClick={() => setShowPassword(!showPassword)} style={btnStyle}>
            {showPassword ? "Hide" : "Show"}
          </button>
        </div>
        <div style={{ marginTop: '10px', fontSize: '14px' }}>
          Strength: 
          <span style={{ color: password.length > 8 ? 'green' : 'orange', fontWeight: 'bold' }}>
            {password.length === 0 ? " Empty" : password.length > 8 ? " Strong" : " Weak (needs 8+ chars)"}
          </span>
        </div>
      </div>

      {/* TASK 16-20: Search, Debounce, Sort, and Count */}
      <div style={cardStyle}>
        <h3>16 - 20. Search & List Engine</h3>
        <div style={{ display: 'flex', gap: '10px', marginBottom: '15px' }}>
          <input 
            placeholder="18. Search (Debounced)..." 
            style={inputStyle}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <button onClick={() => setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')} style={btnStyle}>
            19. Sort: {sortOrder === 'asc' ? 'A-Z' : 'Z-A'}
          </button>
        </div>

        <p style={{ marginBottom: '10px', fontWeight: 'bold' }}>20. Results Count: {filteredData.length}</p>
        
        <ul style={{ listStyle: 'none', padding: 0 }}>
          {filteredData.map(item => (
            <li key={item} style={listItemStyle}>{item}</li>
          ))}
        </ul>
      </div>
    </div>
  );
};

// --- Styles ---
const cardStyle = { background: 'white', padding: '20px', borderRadius: '12px', marginBottom: '20px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' };
const inputStyle = { padding: '10px', borderRadius: '6px', border: '1px solid #cbd5e1', outline: 'none', transition: '0.2s', width: '100%', maxWidth: '300px' };
const btnStyle = { padding: '10px 15px', borderRadius: '6px', border: '1px solid #cbd5e1', background: '#f8fafc', cursor: 'pointer' };
const listItemStyle = { padding: '10px', borderBottom: '1px solid #f1f5f9', color: '#334155' };

export default Tasks11_20;