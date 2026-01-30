import React, { useState } from 'react';

const Tasks21_30 = () => {
  // --- Task 21-22: Pagination State ---
  const inventory = ["Laptop", "Mouse", "Keyboard", "Monitor", "Chair", "Desk", "Headset", "Webcam"];
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 3;
  
  const totalPages = Math.ceil(inventory.length / itemsPerPage);
  const paginatedItems = inventory.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  // --- Task 23-25: Step State ---
  const [currentStep, setCurrentStep] = useState(1);
  const [isAgreed, setIsAgreed] = useState(false); // Task 25: Condition

  // --- Task 26-30: Cart State ---
  const [cart, setCart] = useState([
    { id: 1, name: 'Product A', price: 40, qty: 1 },
    { id: 2, name: 'Product B', price: 25, qty: 1 }
  ]);

  // Task 26, 27, 29: Cart Calculations
  const subtotal = cart.reduce((acc, item) => acc + (item.price * item.qty), 0);
  const discount = subtotal > 100 ? 15 : 0; // Task 29: $15 off if over $100
  const finalTotal = subtotal - discount;

  const updateQty = (id, delta) => {
    setCart(cart.map(item => 
      item.id === id ? { ...item, qty: Math.max(1, item.qty + delta) } : item
    ));
  };

  const resetDashboard = () => { // Task 30: Reset State
    setCurrentPage(1);
    setCurrentStep(1);
    setIsAgreed(false);
    setCart([]);
  };

  return (
    <div>
      <h2 style={{ marginBottom: '20px' }}>Section 3: Business & Cart Logic</h2>

      {/* TASK 21 & 22: Pagination */}
      <div style={cardStyle}>
        <h3>21 & 22. Pagination (Data Slicing)</h3>
        <ul style={{ marginBottom: '15px' }}>
          {paginatedItems.map(item => <li key={item} style={{padding: '5px 0'}}>{item}</li>)}
        </ul>
        <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
          <button disabled={currentPage === 1} onClick={() => setCurrentPage(p => p - 1)} style={btnStyle}>Prev</button>
          <span>Page {currentPage} of {totalPages}</span>
          <button disabled={currentPage === totalPages} onClick={() => setCurrentPage(p => p + 1)} style={btnStyle}>Next</button>
        </div>
      </div>

      {/* TASK 23-25: Step Progress */}
      <div style={cardStyle}>
        <h3>23 - 25. Step Progress (Conditional)</h3>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
          {[1, 2, 3].map(s => (
            <div key={s} style={{ 
              color: currentStep >= s ? '#2563eb' : '#cbd5e1', 
              fontWeight: currentStep === s ? 'bold' : 'normal',
              borderBottom: currentStep >= s ? '2px solid #2563eb' : '2px solid #cbd5e1',
              flex: 1, textAlign: 'center', paddingBottom: '5px'
            }}>Step {s}</div>
          ))}
        </div>
        
        {currentStep === 1 && (
          <label style={{ display: 'block', marginBottom: '10px' }}>
            <input type="checkbox" checked={isAgreed} onChange={(e) => setIsAgreed(e.target.checked)} />
            {" "} 25. Check to enable "Next"
          </label>
        )}

        <div style={{ display: 'flex', gap: '10px' }}>
          <button onClick={() => setCurrentStep(s => s - 1)} disabled={currentStep === 1} style={btnStyle}>Back</button>
          <button 
            onClick={() => setCurrentStep(s => s + 1)} 
            disabled={currentStep === 3 || (currentStep === 1 && !isAgreed)} 
            style={{ ...btnStyle, background: (currentStep < 3 && (currentStep !== 1 || isAgreed)) ? '#2563eb' : '#f8fafc', color: (currentStep < 3 && (currentStep !== 1 || isAgreed)) ? 'white' : 'black' }}
          >
            Next
          </button>
        </div>
      </div>

      {/* TASK 26-30: Cart Math & Reset */}
      <div style={cardStyle}>
        <h3>26 - 30. Shopping Cart Engine</h3>
        {cart.map(item => (
          <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 0', borderBottom: '1px solid #f1f5f9' }}>
            <span>{item.name} (${item.price})</span>
            <div>
              <button onClick={() => updateQty(item.id, -1)} style={smallBtn}>-</button>
              <span style={{ margin: '0 10px' }}>{item.qty}</span>
              <button onClick={() => updateQty(item.id, 1)} style={smallBtn}>+</button>
              <button onClick={() => setCart(cart.filter(i => i.id !== item.id))} style={{ ...smallBtn, color: 'red', marginLeft: '10px' }}>Remove</button>
            </div>
          </div>
        ))}
        
        <div style={{ marginTop: '20px', textAlign: 'right', lineHeight: '1.8' }}>
          <div>Subtotal: <b>${subtotal}</b></div>
          <div style={{ color: 'green' }}>29. Discount (Auto): <b>-${discount}</b></div>
          <div style={{ fontSize: '1.2rem', color: '#1e293b' }}>27. Total: <b>${finalTotal}</b></div>
        </div>

        <button onClick={resetDashboard} style={{ ...btnStyle, marginTop: '20px', width: '100%', background: '#ef4444', color: 'white', border: 'none' }}>
          30. Reset Entire Section
        </button>
      </div>
    </div>
  );
};

// --- Styles ---
const cardStyle = { background: 'white', padding: '20px', borderRadius: '12px', marginBottom: '20px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' };
const btnStyle = { padding: '8px 16px', borderRadius: '6px', border: '1px solid #cbd5e1', cursor: 'pointer', transition: '0.2s' };
const smallBtn = { padding: '2px 8px', borderRadius: '4px', border: '1px solid #cbd5e1', cursor: 'pointer', background: 'white' };

export default Tasks21_30;