import React from "react";

const FundAccount = () => {
  const paymentHistory = [
    { id: 1, amount: "$50", method: "PayPal", date: "Oct 12, 2025" },
    { id: 2, amount: "$100", method: "Flutterwave", date: "Oct 9, 2025" },
    { id: 3, amount: "$75", method: "Stripe", date: "Oct 2, 2025" },
  ];

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h2 className="text-2xl font-semibold text-gray-800 mb-6">
        Fund My Account
      </h2>

      {/* FUND FORM */}
      <form className="bg-white shadow-md rounded-xl p-8 w-full mb-10">
        <div className="mb-6">
          <label htmlFor="amount" className="block text-black font-semibold mb-2">
            Enter Amount
          </label>
          <input
            type="number"
            id="amount"
            placeholder="Enter amount"
            className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="mb-6">
          <label htmlFor="gateway" className="block text-black font-semibold mb-2">
            Select Payment Gateway
          </label>
          <select
            id="gateway"
            className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Choose a gateway</option>
            <option value="paypal">PayPal</option>
            <option value="flutterwave">Flutterwave</option>
            <option value="stripe">Stripe</option>
          </select>
        </div>

        <button
          type="submit"
          className="w-full bg-blue-600 text-white font-semibold py-3 rounded-md hover:bg-blue-700 transition-all duration-200"
        >
          Fund Account
        </button>
      </form>

      <div className="bg-white shadow-md rounded-xl p-8 w-full">
        <h3 className="text-xl font-semibold text-gray-800 mb-4">
          Latest Payment History
        </h3>

        <div className="overflow-x-auto">
          <table className="min-w-full border border-gray-200 rounded-lg">
            <thead className="bg-gray-50">
              <tr>
                <th className="text-left px-4 py-2 font-semibold text-gray-700 border-b">Amount</th>
                <th className="text-left px-4 py-2 font-semibold text-gray-700 border-b">Method</th>
                <th className="text-left px-4 py-2 font-semibold text-gray-700 border-b">Date</th>
              </tr>
            </thead>
            <tbody>
              {paymentHistory.map((payment) => (
                <tr key={payment.id} className="hover:bg-gray-50">
                  <td className="px-4 py-2 border-b text-gray-700">{payment.amount}</td>
                  <td className="px-4 py-2 border-b text-gray-700">{payment.method}</td>
                  <td className="px-4 py-2 border-b text-gray-700">{payment.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default FundAccount;
