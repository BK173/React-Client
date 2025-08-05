import React from 'react';
import { Link } from 'react-router-dom';


export default function Navbar() {
  return (
    <nav className="bg-white shadow-md py-4 px-8 flex justify-between items-center">
      <h1 className="text-xl font-bold text-blue-600">Credit Platform</h1>
      <div className="space-x-4">
        <Link to="/" className="text-blue-600 hover:underline">Home</Link>
        <Link to="/buy-credits" className="text-blue-600 hover:underline">Buy Credits</Link>
        <Link to="/ledger" className="text-blue-600 hover:underline">Ledger</Link>
      </div>
    </nav>
  );
}
