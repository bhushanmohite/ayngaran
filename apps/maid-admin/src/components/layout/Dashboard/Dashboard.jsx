// src/pages/Dashboard/Dashboard.jsx
import React from 'react';

export default function Dashboard() {
  return (
    <div>
      <h1 className="text-2xl font-bold text-brand-blue mb-4">
        Dashboard Overview
      </h1>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white p-6 shadow-sm border border-gray-100">
          <p className="text-brand-red text-sm">Total Maids</p>
          <h3 className="text-3xl font-bold text-brand-blue mt-2">125</h3>
        </div>

        <div className="bg-white p-6 shadow-sm border border-gray-100">
          <p className="text-brand-red text-sm">New Applications</p>
          <h3 className="text-3xl font-bold text-brand-blue mt-2">8</h3>
        </div>

        <div className="bg-white p-6 shadow-sm border border-gray-100">
          <p className="text-brand-red text-sm">Employers</p>
          <h3 className="text-3xl font-bold text-brand-blue mt-2">54</h3>
        </div>

        <div className="bg-white p-6 shadow-sm border border-gray-100">
          <p className="text-brand-red text-sm">Pending Approvals</p>
          <h3 className="text-3xl font-bold text-brand-blue mt-2">3</h3>
        </div>
      </div>

      {/* Placeholder for charts or tables */}
      <div className="bg-white shadow-sm border border-gray-100 p-6">
        <h2 className="text-lg font-semibold text-brand-blue mb-4">
          Recent Activity
        </h2>
        <p className="text-gray-600">You can display charts or tables here.</p>
      </div>
    </div>
  );
}
