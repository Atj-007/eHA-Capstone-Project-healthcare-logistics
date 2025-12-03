import React, { useState } from 'react';
import { LoadingIndicator } from './LoadingIndicator';
import { toast } from 'react-toastify';

// Form with validation, toasts, and accessibility.
export const ShipmentForm = ({ onSubmit, loading, error }) => {
  const [form, setForm] = useState({ origin: '', destination: '', itemsCount: '', remark: '' });
  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};
    if (!form.origin) newErrors.origin = 'Origin is required';
    if (!form.destination) newErrors.destination = 'Destination is required';
    if (!form.itemsCount || isNaN(form.itemsCount) || form.itemsCount <= 0) newErrors.itemsCount = 'Valid items count is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    try {
      await onSubmit({ ...form, itemsCount: parseInt(form.itemsCount, 10) });
      toast.success('Shipment created successfully!');
      setForm({ origin: '', destination: '', itemsCount: '', remark: '' });
    } catch (err) {
      toast.error('Failed to create shipment: ' + err.message);
    }
  };

  if (loading) return <LoadingIndicator />;

  return (
    <div>
      <h2>Create Shipment</h2>
      {error && <div style={{ color: 'red' }}>Error: {error}</div>}
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '10px', maxWidth: '400px' }}>
        <input
          name="origin"
          value={form.origin}
          onChange={handleChange}
          placeholder="Origin"
          aria-label="Origin"
          style={{ padding: '8px' }}
        />
        {errors.origin && <span style={{ color: 'red' }}>{errors.origin}</span>}
        <input
          name="destination"
          value={form.destination}
          onChange={handleChange}
          placeholder="Destination"
          aria-label="Destination"
          style={{ padding: '8px' }}
        />
        {errors.destination && <span style={{ color: 'red' }}>{errors.destination}</span>}
        <input
          name="itemsCount"
          type="number"
          value={form.itemsCount}
          onChange={handleChange}
          placeholder="Items Count"
          aria-label="Items Count"
          style={{ padding: '8px' }}
        />
        {errors.itemsCount && <span style={{ color: 'red' }}>{errors.itemsCount}</span>}
        <input
          name="remark"
          value={form.remark}
          onChange={handleChange}
          placeholder="Remark"
          aria-label="Remark"
          style={{ padding: '8px' }}
        />
        <button type="submit" style={{ padding: '10px', background: '#3498db', color: 'white', border: 'none' }}>
          Create
        </button>
      </form>
    </div>
  );
};