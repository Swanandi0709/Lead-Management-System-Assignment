import React, { useState } from 'react';
import LeadForm from './components/LeadForm';
import LeadList from './components/LeadList';

function App() {
  const [refreshTrigger, setRefreshTrigger] = useState(false);

  const handleLeadAdded = () => setRefreshTrigger(!refreshTrigger);

  return (
    <div style={{ backgroundColor: '#f4f7fe', minHeight: '100vh', padding: '40px 20px', fontFamily: "'Inter', sans-serif" }}>
      <div style={{ textAlign: 'center', marginBottom: '40px' }}>
        <h1 style={{ color: '#1e293b', margin: 0 }}>MINI CRM</h1>
        
      </div>
      
      <LeadForm onLeadAdded={handleLeadAdded} />
      <LeadList refreshTrigger={refreshTrigger} />
    </div>
  );
}

export default App;