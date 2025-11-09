import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../../ui/Button/Button';

function Maids() {
  const navigate = useNavigate();
  const [maids, setMaids] = useState([
    { id: 1, name: 'Ramesh Kokila', age: 32, status: 'Active' },
  ]);

  return (
    <div>
      <div className="flex justify-between mb-4">
        <h1 className="text-2xl font-bold text-brand-blue">Maids Management</h1>
        <Button onClick={() => navigate('/maids/add')}>Add Maid</Button>
      </div>

      <p className="text-gray-600 mb-6">
        View, approve, or remove maids from the database.
      </p>

      <table className="w-full border-collapse">
        <thead>
          <tr className="bg-gray-100 border-b">
            <th className="p-3 text-left text-gray-700 font-semibold">Name</th>
            <th className="p-3 text-left text-gray-700 font-semibold">Age</th>
            <th className="p-3 text-left text-gray-700 font-semibold">
              Status
            </th>
            <th className="p-3 text-left text-gray-700 font-semibold">
              Actions
            </th>
          </tr>
        </thead>
        <tbody>
          {maids.map((maid) => (
            <tr key={maid.id} className="border-b hover:bg-gray-50">
              <td className="p-3">{maid.name}</td>
              <td className="p-3">{maid.age}</td>
              <td
                className={`p-3 ${
                  maid.status === 'Active'
                    ? 'text-green-600'
                    : maid.status === 'Pending'
                    ? 'text-yellow-600'
                    : 'text-gray-500'
                }`}
              >
                {maid.status}
              </td>
              <td className="p-3">
                <button
                  onClick={() =>
                    navigate(`/maids/${maid.id}/edit`, { state: { maid } })
                  }
                  className="text-blue-600 hover:underline mr-2"
                >
                  Edit
                </button>
                <button
                  onClick={() =>
                    setMaids(maids.filter((m) => m.id !== maid.id))
                  }
                  className="text-red-600 hover:underline"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Maids;
