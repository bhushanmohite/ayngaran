import React from 'react';

function Employers() {
  return (
    <div>
      <h1 className="text-2xl font-bold text-brand-blue mb-4">
        Employers Management
      </h1>
      <p className="text-gray-600 mb-6">
        Manage registered employers and their hiring activity.
      </p>

      <table className="w-full border-collapse">
        <thead>
          <tr className="bg-gray-100 border-b">
            <th className="p-3 text-left text-gray-700 font-semibold">
              Company
            </th>
            <th className="p-3 text-left text-gray-700 font-semibold">
              Contact
            </th>
            <th className="p-3 text-left text-gray-700 font-semibold">
              Status
            </th>
            <th className="p-3 text-left text-gray-700 font-semibold">
              Actions
            </th>
          </tr>
        </thead>
        <tbody>
          <tr className="border-b hover:bg-gray-50">
            <td className="p-3">Grace House</td>
            <td className="p-3">grace@example.com</td>
            <td className="p-3 text-green-600">Active</td>
            <td className="p-3">
              <button className="text-blue-600 hover:underline mr-2">
                View
              </button>
              <button className="text-red-600 hover:underline">Delete</button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

export default Employers;
