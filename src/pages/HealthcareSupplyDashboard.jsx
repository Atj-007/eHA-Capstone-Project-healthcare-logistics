import React from 'react';
import { useAsync } from '../hooks/useAsync';
import { useInventoryReducer } from '../hooks/useInventoryReducer';
import { fetchInventory, fetchShipments, createShipment } from '../api/mockApi';
import { InventoryList } from '../components/InventoryList';
import { ShipmentForm } from '../components/ShipmentForm';
import { ShipmentsList } from '../components/ShipmentsList';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

// Main dashboard page with added charts and improved spacing/professional layout.
export const HealthcareSupplyDashboard = () => {
  const { inventory, error: inventoryError, adjustItem, setInventory } = useInventoryReducer();
  const { loading: inventoryLoading, error: fetchInventoryError, value: fetchedInventory } = useAsync(fetchInventory, []);
  const { loading: shipmentsLoading, error: shipmentsError, value: shipments } = useAsync(fetchShipments, []);
  const { loading: createLoading, error: createError, value: newShipment } = useAsync(() => Promise.resolve(), []); // Placeholder for create

  // Set inventory when fetched
  React.useEffect(() => {
    if (fetchedInventory) setInventory(fetchedInventory);
  }, [fetchedInventory, setInventory]);

  // Handle shipment creation
  const handleCreateShipment = async (shipment) => {
    try {
      await createShipment(shipment);
      // Refresh shipments (in real app, use a refetch function)
      window.location.reload(); // Simple reload for demo
    } catch (error) {
      console.error(error);
    }
  };

  // Mock data for dashboard charts (reuse from analytics, but dashboard-specific)
  const inventoryTrends = [
    { month: 'Jan', quantity: 100 },
    { month: 'Feb', quantity: 120 },
    { month: 'Mar', quantity: 90 },
    { month: 'Apr', quantity: 150 },
  ];
  const shipmentKPIs = [
    { name: 'Incoming', value: shipments?.filter(s => s.status === 'incoming').length || 0 },
    { name: 'Delivered', value: shipments?.filter(s => s.status === 'delivered').length || 0 },
  ];

  return (
    <div style={{
      padding: '40px',
      backgroundColor: '#f8f9fa',
      minHeight: '100vh',
      fontFamily: 'Arial, sans-serif'
    }}>
      <h1 style={{
        textAlign: 'center',
        marginBottom: '40px',
        color: '#2c3e50',
        fontSize: '2.5rem',
        fontWeight: 'bold'
      }}>
        Healthcare Supply Dashboard
      </h1>

      {/* Charts Section */}
      <section style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
        gap: '30px',
        marginBottom: '50px'
      }}>
        <div style={{
          backgroundColor: 'white',
          padding: '30px',
          borderRadius: '10px',
          boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
          border: '1px solid #e9ecef'
        }}>
          <h2 style={{ marginBottom: '20px', color: '#34495e', fontSize: '1.5rem' }}>Inventory Trends</h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={inventoryTrends}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="quantity" stroke="#3498db" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>
        <div style={{
          backgroundColor: 'white',
          padding: '30px',
          borderRadius: '10px',
          boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
          border: '1px solid #e9ecef'
        }}>
          <h2 style={{ marginBottom: '20px', color: '#34495e', fontSize: '1.5rem' }}>Shipment KPIs</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={shipmentKPIs}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="value" fill="#82ca9d" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </section>

      {/* Main Content Grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
        gap: '40px'
      }}>
        <div style={{
          backgroundColor: 'white',
          padding: '30px',
          borderRadius: '10px',
          boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
          border: '1px solid #e9ecef'
        }}>
          <InventoryList
            inventory={inventory}
            onAdjust={adjustItem}
            loading={inventoryLoading}
            error={inventoryError || fetchInventoryError}
          />
        </div>
        <div style={{
          backgroundColor: 'white',
          padding: '30px',
          borderRadius: '10px',
          boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
          border: '1px solid #e9ecef',
          display: 'flex',
          flexDirection: 'column',
          gap: '30px'
        }}>
          <ShipmentForm
            onSubmit={handleCreateShipment}
            loading={createLoading}
            error={createError}
          />
          <ShipmentsList
            shipments={shipments || []}
            loading={shipmentsLoading}
            error={shipmentsError}
          />
        </div>
      </div>
    </div>
  );
};