'use client';
import React from 'react';
import useSWR from 'swr';
import { fetchUnits, updateUnitStatus, Unit } from '../lib/api';

function StatusBadge({ status }: { status: string }) {
  const map: Record<string, string> = {
    'Available': 'badge badge-available',
    'Occupied': 'badge badge-occupied',
    'Cleaning In Progress': 'badge badge-cleaning',
    'Maintenance Needed': 'badge badge-maintenance',
  };
  return <span className={map[status] || 'badge'}>{status}</span>;
}

export function UnitTable({ type, status }: { type: string; status: string; }) {
  const key = ['units', type, status].filter(Boolean).join(':');
  const { data, error, isLoading, mutate } = useSWR(key, () => fetchUnits({ type, status }));

  async function changeStatus(id: string, newStatus: string) {
    try {
      await updateUnitStatus(id, newStatus as any);
      await mutate();
    } catch (e: any) {
      alert(e.message || 'Failed to update status');
    }
  }

  return (
    <div className="card">
      <div className="card-header">
        <h2 className="text-base font-semibold text-slate-800">Units</h2>
      </div>
      <div className="card-body">
        {isLoading && <p className="text-slate-600">Loading...</p>}
        {error && <p className="alert-error">Failed to load units</p>}
        {!isLoading && !error && (
          <div className="overflow-x-auto">
            <table className="table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Type</th>
                  <th>Status</th>
                  <th>Last Updated</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {(data || []).map((u: Unit) => (
                  <tr key={u.id}>
                    <td className="font-medium text-slate-800">{u.name}</td>
                    <td className="uppercase text-slate-600">{u.type}</td>
                    <td><StatusBadge status={u.status} /></td>
                    <td className="text-slate-600">{new Date(u.lastUpdated).toLocaleString()}</td>
                    <td>
                      <select className="select" value={u.status} onChange={(e) => changeStatus(u.id, e.target.value)}>
                        <option value="Available">Available</option>
                        <option value="Occupied">Occupied</option>
                        <option value="Cleaning In Progress">Cleaning In Progress</option>
                        <option value="Maintenance Needed">Maintenance Needed</option>
                      </select>
                    </td>
                  </tr>
                ))}
                {!data?.length && (
                  <tr>
                    <td colSpan={5} className="text-center text-slate-500 py-8">No units</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
