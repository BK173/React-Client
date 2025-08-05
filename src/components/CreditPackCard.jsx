import React from "react";
export default function CreditPackCard({ pack }) {
  const handleBuy = async () => {
    try {
      const res = await fetch('http://localhost:5000/api/pay/create-checkout-session', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(pack),
      });

      const data = await res.json();
      if (data.url) {
        window.location.href = data.url;
      }
    } catch (error) {
      alert('Payment failed. Try again.');
      console.error(error);
    }
  };

  return (
    <div className="border rounded-md shadow-md p-6 flex flex-col items-center bg-white">
      <h3 className="text-lg font-semibold text-gray-800">{pack.name}</h3>
      <p className="text-gray-500 mb-2">{pack.credits} credits</p>
      <p className="text-blue-600 font-bold mb-4">₹{(pack.price / 100).toFixed(2)}</p>
      <button
        onClick={handleBuy}
        className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition"
      >
        Buy Now
      </button>
    </div>
  );
}
