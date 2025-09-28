'use client';
import React from 'react';

export function Filters({
  type,
  status,
  onTypeChange,
  onStatusChange,
  onReset
}: {
  type: string;
  status: string;
  onTypeChange: (v: string) => void;
  onStatusChange: (v: string) => void;
  onReset: () => void;
}) {
  return (
    <div className="card mb-5">
      <div className="card-header">
        <h2 className="text-base font-semibold text-slate-800">Filters</h2>
      </div>
      <div className="card-body">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">Type</label>
            <select className="select" value={type} onChange={e => onTypeChange(e.target.value)}>
              <option value="">All</option>
              <option value="capsule">capsule</option>
              <option value="cabin">cabin</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">Status</label>
            <select className="select" value={status} onChange={e => onStatusChange(e.target.value)}>
              <option value="">All</option>
              <option value="Available">Available</option>
              <option value="Occupied">Occupied</option>
              <option value="Cleaning In Progress">Cleaning In Progress</option>
              <option value="Maintenance Needed">Maintenance Needed</option>
            </select>
          </div>
          <div className="flex items-end">
            <button onClick={onReset} className="btn btn-ghost w-full sm:w-auto">Reset</button>
          </div>
        </div>
      </div>
    </div>
  );
}
