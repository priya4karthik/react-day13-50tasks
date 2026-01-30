import React, { useState } from 'react';
import { Layout } from './components/Layout';
import Tasks1_10 from './components/Tasks1_10';
import Tasks11_20 from './components/Tasks11_20';
import Tasks21_30 from './components/Tasks21_30';
import Tasks31_40 from './components/Tasks31_40';
import Tasks41_50 from './components/Tasks41_50';

function App() {
  const [activeMenu, setActiveMenu] = useState(1);

  return (
    <Layout activeMenu={activeMenu} setActiveMenu={setActiveMenu}>
      {activeMenu === 1 && <Tasks1_10 />}
      {activeMenu === 2 && <Tasks11_20 />}
      {activeMenu === 3 && <Tasks21_30/>}
      {activeMenu === 4 && <Tasks31_40 />}
      {activeMenu === 5 && <Tasks41_50 />}
      {/* Add 3, 4, 5 as we build them */}
    </Layout>
  );
}

export default App;