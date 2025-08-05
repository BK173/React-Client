import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import BuyCredits from './pages/BuyCredits';
import Ledger from './pages/Ledger';

function App() {
  return (
    <Router>
      <Navbar />
      <div className="p-4">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/buy-credits" element={<BuyCredits />} />
          <Route path="/ledger" element={<Ledger />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
