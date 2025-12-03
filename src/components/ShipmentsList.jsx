import React, { useState, useMemo } from 'react';
import { CSVLink } from 'react-csv';
import { LoadingIndicator } from './LoadingIndicator';
import { Badge } from './Badge';

// Enhanced with search, filter, and export.
export const ShipmentsList = ({ shipments, loading, error }) => {
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');

  const filteredShipments = useMemo(() => {
    let filtered = shipments.filter(shipment =>
      shipment.origin.toLowerCase().includes(search.toLowerCase()) ||
      shipment.destination.toLowerCase().includes(search.toLowerCase())
    );
    if (filterStatus !== 'all') {
      filtered = filtered.filter(shipment => shipment.status === filterStatus);
    }
    return filtered;
  }, [shipments, search, filterStatus]);

  if (loading) return <LoadingIndicator />;
  if (error) return <div style={{ color: 'red' }}>Error: {error}</div>;

  return (
    <div>
      <h2>Shipments</h2>
      {/* Search & Filter */}
      <div style={{ marginBottom: '20px', display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
        <input
          type="text"
          placeholder="Search by origin/destination..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ padding: '8px', flex: 1, minWidth: '200px' }}
        />
        <select
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
          style={{ padding: '8px' }}
        >
          <option value="all">All Statuses</option>
          <option value="incoming">Incoming</option>
          <option value="delivered">Delivered</option>
        </select>
        <CSVLink
          data={filteredShipments}
          filename="shipments.csv"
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
      {/* Shipments List */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '20px' }}>
        {filteredShipments.map(shipment => (
          <div key={shipment.id} style={{
            border: '1px solid #ddd',
            borderRadius: '8px',
            padding: '15px',
            boxShadow: '0 2px 5px rgba(0,0,0,0.1)',
            backgroundColor: '#f9f9f9'
          }} role="article">
            <p>{shipment.origin} → {shipment.destination} ({shipment.itemsCount} items) - {shipment.remark}</p>
            <Badge status={shipment.status} />
          </div>
        ))}
      </div>
    </div>
  );
};