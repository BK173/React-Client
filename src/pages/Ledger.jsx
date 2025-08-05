// Ledger.jsx
import React from "react";
import CreditPackCard from '../components/CreditPackCard';

const creditPacks = [
  { id: 1, name: 'Starter Pack', credits: 5, price: 499 },
  { id: 2, name: 'Pro Pack', credits: 15, price: 1299 },
  { id: 3, name: 'Mega Pack', credits: 30, price: 2399 },
];

export default function BuyCredits() {
  return (
    <div className="max-w-4xl mx-auto mt-10">
      <h2 className="text-2xl font-bold mb-6 text-center text-gray-700">Buy Credit Packs</h2>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        {creditPacks.map(pack => (
          <CreditPackCard key={pack.id} pack={pack} />
        ))}
      </div>
    </div>
  );
}

