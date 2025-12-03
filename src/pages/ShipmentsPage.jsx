import React from 'react';
import { useAsync } from '../hooks/useAsync';
import { fetchShipments, createShipment } from '../api/mockApi';
import { ShipmentForm } from '../components/ShipmentForm';
import { ShipmentsList } from '../components/ShipmentsList';

// Dedicated shipments page with improved spacing.
export const ShipmentsPage = () => {
    const { loading: shipmentsLoading, error: shipmentsError, value: shipments } = useAsync(fetchShipments, []);
    const { loading: createLoading, error: createError } = useAsync(() => Promise.resolve(), []);

    const handleCreateShipment = async (shipment) => {
        try {
            await createShipment(shipment);
            window.location.reload(); // Simple reload for demo
        } catch (error) {
            console.error(error);
        }
    };

    return (
        <div style={{
            padding: '40px',
            backgroundColor: '#f8f9fa',
            minHeight: '100vh',
            fontFamily: 'Arial, sans-serif'
        }}>
            <h1 style={{
                marginBottom: '40px',
                color: '#2c3e50',
                fontSize: '2.5rem',
                fontWeight: 'bold'
            }}>
                Shipments Management
            </h1>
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
                    <ShipmentForm
                        onSubmit={handleCreateShipment}
                        loading={createLoading}
                        error={createError}
                    />
                </div>
                <div style={{
                    backgroundColor: 'white',
                    padding: '30px',
                    borderRadius: '10px',
                    boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
                    border: '1px solid #e9ecef'
                }}>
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