import React from 'react';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import DashboardCanvas from './components/DashboardCanvas';

function App() {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col font-sans">
      <Navbar />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar />
        <main className="flex-1 overflow-auto bg-muted/20">
          <DashboardCanvas />
        </main>
      </div>
    </div>
  );
}

export default App;
