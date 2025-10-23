"use client";
import React from "react";

export default function Orders() {
  const orders = [
    { id: "ORD-001", product: "Instagram Account", qty: 1, amount: 20000, date: "2025-10-15" },
    { id: "ORD-002", product: "Twitter Account", qty: 2, amount: 35000, date: "2025-10-14" },
    { id: "ORD-003", product: "TikTok Account", qty: 1, amount: 15000, date: "2025-10-12" },
  ];

  return (
    <div className="p-6 space-y-8">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-2xl shadow-sm border">
          <h2 className="text-gray-600 text-sm font-medium">Total Orders</h2>
          <p className="text-2xl font-bold text-gray-900 mt-2">3</p>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border">
          <h2 className="text-gray-600 text-sm font-medium">Total Spent (₦)</h2>
          <p className="text-2xl font-bold text-green-700 mt-2">70,000</p>
        </div>
      </div>

      {/* Latest Orders Table */}
      <div className="bg-white p-6 rounded-2xl shadow-sm border">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Latest Order History</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-100 text-gray-600 text-sm">
                <th className="p-3 font-semibold">Order ID</th>
                <th className="p-3 font-semibold">Product Name</th>
                <th className="p-3 font-semibold">Qty</th>
                <th className="p-3 font-semibold">Amount (₦)</th>
                <th className="p-3 font-semibold">Date</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr key={order.id} className="border-b hover:bg-gray-50">
                  <td className="p-3 text-gray-800">{order.id}</td>
                  <td className="p-3 text-gray-800">{order.product}</td>
                  <td className="p-3 text-gray-800">{order.qty}</td>
                  <td className="p-3 text-gray-800">{order.amount.toLocaleString()}</td>
                  <td className="p-3 text-gray-800">{order.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}


