import React, { useState } from 'react';

// --- TASK 31 & 32: MODAL COMPONENT ---
const ReusableModal = ({ isOpen, onClose, title, children }) => {
  if (!isOpen) return null; // 31. Create a reusable modal component
  return (
    <div style={styles.overlay} onClick={onClose}>
      <div style={styles.modal} onClick={e => e.stopPropagation()}>
        <div style={styles.modalHeader}>
          <h3>{title}</h3>
          <button onClick={onClose} style={styles.closeBtn}>✖</button>
        </div>
        <div style={styles.modalBody}>
          {children} {/* 32. Pass dynamic content to modal */}
        </div>
      </div>
    </div>
  );
};

// --- TASK 33, 34, 35, 36: INPUT & ALERTS ---
const ValidatedInput = ({ label, value, onChange, error }) => (
  <div style={{ marginBottom: '15px' }}>
    <label style={styles.label}>{label}</label>
    <input 
      style={{ ...styles.input, borderColor: error ? '#ef4444' : '#cbd5e1' }}
      value={value} 
      onChange={onChange} // 33. Reusable input with validation
    />
    {error && <p style={styles.errorText}>{error}</p>} {/* 34. Display validation errors inline */}
  </div>
);

const ReusableAlert = ({ variant, message }) => { // 35. Build a reusable alert component
  const variants = {
    success: { bg: '#dcfce7', text: '#166534', border: '#bbf7d0' },
    error: { bg: '#fee2e2', text: '#991b1b', border: '#fecaca' },
    warning: { bg: '#fef9c3', text: '#854d0e', border: '#fef08a' }
  };
  const theme = variants[variant] || variants.success; // 36. Support success / error / warning variants
  return (
    <div style={{ ...styles.alert, backgroundColor: theme.bg, color: theme.text, borderColor: theme.border }}>
      {message}
    </div>
  );
};

// --- TASK 37, 38, 39, 40: TABLE COMPONENT ---
const ReusableTable = ({ headers, rows }) => { // 37. Create a reusable table component
  if (!rows || rows.length === 0) {
    return <div style={styles.emptyTable}>39. No Data Available</div>; // 39. Handle empty table state
  }
  return (
    <table style={styles.table}>
      <thead>
        <tr style={styles.tableHead}>
          {headers.map((h, i) => <th key={i} style={styles.th}>{h}</th>)} {/* 38. Pass headers as props */}
        </tr>
      </thead>
      <tbody>
        {rows.map((row, i) => (
          <tr key={i} className="table-row-hover" style={styles.tr}> {/* 40. Add row highlight on hover (via CSS) */}
            {Object.values(row).map((val, j) => <td key={j} style={styles.td}>{val}</td>)}
          </tr>
        ))}
      </tbody>
    </table>
  );
};

// --- MAIN DASHBOARD VIEW ---
const Tasks31_40 = () => {
  const [modalOpen, setModalOpen] = useState(false);
  const [email, setEmail] = useState("");

  const tableHeaders = ["Task ID", "Name", "Status"]; // 38. Headers as props
  const tableData = [ // 38. Rows as props
    { id: "31", name: "Modal", status: "Done" },
    { id: "37", name: "Table", status: "Done" }
  ];

  return (
    <div style={{ padding: '20px' }}>
      <h2 style={{ marginBottom: '20px' }}>Section 4: Reusable Library</h2>

      {/* Task 35 & 36 Demo */}
      <div className="section-card" style={styles.card}>
        <ReusableAlert variant="success" message="Task 35 & 36: Success Alert Loaded!" />
        <ReusableAlert variant="warning" message="This is a warning variant." />
      </div>

      {/* Task 31 & 32 Demo */}
      <div className="section-card" style={styles.card}>
        <button onClick={() => setModalOpen(true)} style={styles.primaryBtn}>31. Open Reusable Modal</button>
        <ReusableModal isOpen={modalOpen} onClose={() => setModalOpen(false)} title="Task 32: Modal Content">
          <p>This text is passed into the modal as dynamic children.</p>
        </ReusableModal>
      </div>

      {/* Task 33 & 34 Demo */}
      <div className="section-card" style={styles.card}>
        <ValidatedInput 
          label="33. Input with Validation" 
          value={email} 
          onChange={(e) => setEmail(e.target.value)}
          error={email && !email.includes('@') ? "34. Error: Email must contain @" : null}
        />
      </div>

      {/* Task 37 - 40 Demo */}
      <div className="section-card" style={styles.card}>
        <h3>37. Reusable Table</h3>
        <ReusableTable headers={tableHeaders} rows={tableData} />
        <h3 style={{marginTop: '20px'}}>39. Empty State Demo:</h3>
        <ReusableTable headers={tableHeaders} rows={[]} />
      </div>
    </div>
  );
};

// --- STYLES OBJECT ---
const styles = {
  card: { background: 'white', padding: '20px', borderRadius: '12px', marginBottom: '20px', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)' },
  overlay: { position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 },
  modal: { background: 'white', padding: '24px', borderRadius: '12px', width: '90%', maxWidth: '400px' },
  modalHeader: { display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid #eee', paddingBottom: '10px' },
  closeBtn: { background: 'none', border: 'none', cursor: 'pointer', fontSize: '18px' },
  input: { width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid', marginTop: '5px' },
  errorText: { color: '#ef4444', fontSize: '12px', marginTop: '4px' },
  alert: { padding: '12px', borderRadius: '8px', border: '1px solid', marginBottom: '10px' },
  table: { width: '100%', borderCollapse: 'collapse', marginTop: '10px' },
  th: { textAlign: 'left', padding: '12px', background: '#f8fafc', borderBottom: '2px solid #e2e8f0' },
  td: { padding: '12px', borderBottom: '1px solid #f1f5f9' },
  primaryBtn: { background: '#2563eb', color: 'white', padding: '10px 20px', border: 'none', borderRadius: '6px', cursor: 'pointer' },
  emptyTable: { padding: '20px', textAlign: 'center', color: '#94a3b8', background: '#f8fafc', borderRadius: '8px' }
};

export default Tasks31_40;