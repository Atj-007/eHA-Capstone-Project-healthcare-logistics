import React from 'react';
import { useAsync } from '../hooks/useAsync';
import { useInventoryReducer } from '../hooks/useInventoryReducer';
import { fetchInventory } from '../api/mockApi';
import { InventoryList } from '../components/InventoryList';

// Dedicated inventory page with improved spacing.
export const InventoryPage = () => {
    const { inventory, error, adjustItem, setInventory } = useInventoryReducer();
    const { loading, error: fetchError, value: fetchedInventory } = useAsync(fetchInventory, []);

    React.useEffect(() => {
        if (fetchedInventory) setInventory(fetchedInventory);
    }, [fetchedInventory, setInventory]);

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
                Inventory Management
            </h1>
            <InventoryList
                inventory={inventory}
                onAdjust={adjustItem}
                loading={loading}
                error={error || fetchError}
            />
        </div>
    );
};