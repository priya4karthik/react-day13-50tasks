import React, { useState, useEffect } from 'react';

const Tasks41_50 = () => {
  // --- 41 & 42: Dependent Fields & Validation ---
  const [form, setForm] = useState({ country: "", city: "" });
  const citiesByCountry = {
    USA: ["New York", "Los Angeles", "Chicago"],
    India: ["Mumbai", "Delhi", "Bengaluru"],
    UK: ["London", "Manchester", "Birmingham"]
  };
  const isFormValid = form.country !== "" && form.city !== ""; // 42. Button logic

  // --- 43 & 44: Delete with Undo ---
  const [items, setItems] = useState(["User Record A", "User Record B", "User Record C"]);
  const [lastDeleted, setLastDeleted] = useState(null);

  const confirmDelete = (item) => {
    // 43. Show confirmation dialog before delete
    if (window.confirm(`Are you sure you want to delete ${item}?`)) {
      setLastDeleted(item);
      setItems(items.filter(i => i !== item));
    }
  };

  const undoDelete = () => {
    // 44. Implement undo delete functionality
    if (lastDeleted) {
      setItems([...items, lastDeleted]);
      setLastDeleted(null);
    }
  };

  // --- 45 & 46: Live Preview & Sync ---
  const [syncText, setSyncText] = useState(""); // 46. Shared state for sync

  // --- 47 & 48: LocalStorage Persistence ---
  const [uiToggle, setUiToggle] = useState(() => {
    // 48. Restore UI state on page reload
    const saved = localStorage.getItem('dashboard_toggle');
    return saved !== null ? JSON.parse(saved) : false;
  });

  useEffect(() => {
    // 47. Persist UI state using localStorage
    localStorage.setItem('dashboard_toggle', JSON.stringify(uiToggle));
  }, [uiToggle]);

  // --- 49 & 50: Simulated API ---
  const [loading, setLoading] = useState(false);
  const handleApiCall = () => {
    setLoading(true); // 50. Show loader
    setTimeout(() => { // 49. Simulate API delay using setTimeout
      setLoading(false);
      alert("API Data Sync Complete!");
    }, 2000);
  };

  return (
    <div style={{ padding: '10px' }}>
      <h2 style={{ marginBottom: '20px' }}>Final Section: Tasks 41 - 50</h2>

      {/* 41 & 42: Dependent Form */}
      <div className="section-card" style={styles.card}>
        <h3>41 & 42. Dependent Fields & Validation</h3>
        <select 
          style={styles.input} 
          value={form.country}
          onChange={(e) => setForm({ country: e.target.value, city: "" })}
        >
          <option value="">41. Select Country</option>
          <option value="USA">USA</option>
          <option value="India">India</option>
        </select>
        
        <select 
          style={styles.input} 
          disabled={!form.country}
          value={form.city}
          onChange={(e) => setForm({ ...form, city: e.target.value })}
        >
          <option value="">Select City (Dependent)</option>
          {form.country && citiesByCountry[form.country].map(c => <option key={c} value={c}>{c}</option>)}
        </select>

        <button disabled={!isFormValid} style={isFormValid ? styles.primaryBtn : styles.disabledBtn}>
          42. Submit Only if Valid
        </button>
      </div>

      {/* 43 & 44: Delete Logic */}
      <div className="section-card" style={styles.card}>
        <h3>43 & 44. Confirmation & Undo Delete</h3>
        {items.map(item => (
          <div key={item} style={styles.row}>
            <span>{item}</span>
            <button onClick={() => confirmDelete(item)} style={styles.deleteBtn}>Delete</button>
          </div>
        ))}
        {lastDeleted && (
          <div style={styles.undoBox}>
            Deleted "{lastDeleted}". <button onClick={undoDelete} style={styles.undoLink}>44. Undo Delete</button>
          </div>
        )}
      </div>

      {/* 45 & 46: Sync & Preview */}
      <div className="section-card" style={styles.card}>
        <h3>45 & 46. Live Sync & Preview</h3>
        <div style={{ display: 'flex', gap: '10px' }}>
          <input 
            placeholder="Input 1 (Syncs Input 2)" 
            style={styles.input} 
            value={syncText} 
            onChange={(e) => setSyncText(e.target.value)} 
          />
          <input 
            placeholder="Input 2 (Syncs Input 1)" 
            style={styles.input} 
            value={syncText} 
            onChange={(e) => setSyncText(e.target.value)} 
          />
        </div>
        <div style={styles.previewBox}>
          <strong>45. Live Preview:</strong> {syncText || "Typing content shows here..."}
        </div>
      </div>

      {/* 47 - 50: Persistence & API */}
      <div className="section-card" style={styles.card}>
        <h3>47 - 50. LocalStorage & Simulated API</h3>
        <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
          <label>47. Toggle State:</label>
          <input 
            type="checkbox" 
            checked={uiToggle} 
            onChange={() => setUiToggle(!uiToggle)} 
          />
          <span>(Reload page to see persistence)</span>
        </div>

        <button onClick={handleApiCall} style={styles.primaryBtn} disabled={loading}>
          {loading ? "50. Loading..." : "49. Simulate API Delay"}
        </button>
      </div>
    </div>
  );
};

// --- STYLES OBJECT ---
const styles = {
  card: { background: 'white', padding: '24px', borderRadius: '12px', marginBottom: '20px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' },
  input: { width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #cbd5e1', marginBottom: '10px', outline: 'none' },
  row: { display: 'flex', justifyContent: 'space-between', padding: '10px', borderBottom: '1px solid #f1f5f9' },
  primaryBtn: { background: '#2563eb', color: 'white', border: 'none', padding: '12px 24px', borderRadius: '8px', cursor: 'pointer', marginTop: '10px' },
  disabledBtn: { background: '#94a3b8', color: 'white', border: 'none', padding: '12px 24px', borderRadius: '8px', cursor: 'not-allowed', marginTop: '10px' },
  deleteBtn: { color: '#ef4444', background: 'none', border: 'none', cursor: 'pointer', fontWeight: 'bold' },
  undoBox: { marginTop: '15px', padding: '12px', background: '#1e293b', color: 'white', borderRadius: '8px', display: 'flex', justifyContent: 'space-between' },
  undoLink: { color: '#60a5fa', border: 'none', background: 'none', cursor: 'pointer', textDecoration: 'underline' },
  previewBox: { marginTop: '10px', padding: '15px', background: '#f8fafc', borderRadius: '8px', border: '1px dashed #cbd5e1' }
};

export default Tasks41_50;