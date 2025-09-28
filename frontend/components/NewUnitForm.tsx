'use client';
import React, { useState } from 'react';
import { createUnit } from '../lib/api';

export function NewUnitForm({ onCreated }: { onCreated: () => void }) {
  const [name, setName] = useState('');
  const [type, setType] = useState<'capsule' | 'cabin'>('capsule');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      await createUnit({ name, type });
      setName('');
      setType('capsule');
      onCreated();
    } catch (err: any) {
      setError(err.message || 'Failed to create unit');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="card mb-5">
      <div className="card-header">
        <h2 className="text-base font-semibold text-slate-800">Add New Unit</h2>
      </div>
      <div className="card-body">
        <form onSubmit={submit} className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">Name</label>
            <input className="input" value={name} onChange={e => setName(e.target.value)} placeholder="Capsule-A03" required />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">Type</label>
            <select className="select" value={type} onChange={e => setType(e.target.value as any)}>
              <option value="capsule">capsule</option>
              <option value="cabin">cabin</option>
            </select>
          </div>
          <div className="flex items-end gap-2">
            <button type="submit" disabled={loading} className="btn btn-primary w-full sm:w-auto">
              {loading ? 'Saving...' : 'Add Unit'}
            </button>
            {error && <span className="alert-error">{error}</span>}
          </div>
        </form>
      </div>
    </div>
  );
}
