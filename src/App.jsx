import React, { useState } from 'react';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import ClaimProcessor from './components/ClaimProcessor';
import Reports from './components/Reports';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [claims, setClaims] = useState([]);

  const addClaim = (claim) => {
    setClaims(prev => [...prev, { ...claim, id: Date.now() }]);
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard claims={claims} />;
      case 'process':
        return <ClaimProcessor onClaimCreated={addClaim} />;
      case 'reports':
        return <Reports claims={claims} />;
      default:
        return <Dashboard claims={claims} />;
    }
  };

  return (
    <div className="min-h-screen bg-dark-bg text-dark-text-primary">
      <Header />
      <div className="flex">
        <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
        <main className="flex-1 p-6">
          {renderContent()}
        </main>
      </div>
    </div>
  );
}

export default App;