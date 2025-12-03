import React, { useState, useMemo } from 'react';
import { CSVLink } from 'react-csv'; // New for export
import { LoadingIndicator } from './LoadingIndicator';
import { toast } from 'react-toastify';

// Enhanced with search, filter, export, and alerts.
export const InventoryList = ({ inventory, onAdjust, loading, error }) => {
  const [search, setSearch] = useState('');
  const [filterLowStock, setFilterLowStock] = useState(false);

  const filteredInventory = useMemo(() => {
    let filtered = inventory.filter(item =>
      item.name.toLowerCase().includes(search.toLowerCase())
    );
    if (filterLowStock) {
      filtered = filtered.filter(item => item.quantity < 10);
    }
    return filtered;
  }, [inventory, search, filterLowStock]);

  const handleAdjust = async (id, adjustment) => {
    try {
      await onAdjust(id, adjustment);
      toast.success('Inventory adjusted successfully!');
      // Check for low stock after adjustment
      const item = inventory.find(i => i.id === id);
      if (item && item.quantity + adjustment < 10) {
        toast.warning(`${item.name} is now low on stock!`);
      }
    } catch (err) {
      toast.error('Adjustment failed: ' + err.message);
    }
  };

  if (loading) return <LoadingIndicator />;
  if (error) return <div style={{ color: 'red' }}>Error: {error}</div>;

  return (
    <div>
      <h2>Inventory</h2>
      {/* Search & Filter */}
      <div style={{ marginBottom: '20px', display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
        <input
          type="text"
          placeholder="Search by name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ padding: '8px', flex: 1, minWidth: '200px' }}
        />
        <label style={{ display: 'flex', alignItems: 'center' }}>
          <input
            type="checkbox"
            checked={filterLowStock}
            onChange={(e) => setFilterLowStock(e.target.checked)}
          />
          Show low stock only
        </label>
        <CSVLink
          data={filteredInventory}
          filename="inventory.csv"
          style={{
            padding: '8px 16px',
            background: '#3498db',
            color: 'white',
            textDecoration: 'none',
            borderRadius: '5px'
          }}
        >
          Export CSV
        </CSVLink>
      </div>
      {/* Inventory Grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
        gap: '20px'
      }}>
        {filteredInventory.map(item => (
          <div key={item.id} style={{
            border: '1px solid #ddd',
            borderRadius: '8px',
            padding: '15px',
            boxShadow: '0 2px 5px rgba(0,0,0,0.1)',
            backgroundColor: '#f9f9f9',
            transition: 'transform 0.2s'
          }} onMouseOver={(e) => e.target.style.transform = 'scale(1.02)'} onMouseOut={(e) => e.target.style.transform = 'scale(1)'} role="article" aria-labelledby={`item-${item.id}`}>
            <h3 id={`item-${item.id}`}>{item.name}</h3>
            <p>Quantity: {item.quantity}</p>
            <button
              onClick={() => handleAdjust(item.id, 1)}
              style={{ marginRight: '10px', padding: '5px 10px' }}
              aria-label={`Increase quantity of ${item.name}`}
            >
              +1
            </button>
            <button
              onClick={() => handleAdjust(item.id, -1)}
              disabled={item.quantity <= 0}
              style={{ padding: '5px 10px' }}
              aria-label={`Decrease quantity of ${item.name}`}
            >
              -1
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};