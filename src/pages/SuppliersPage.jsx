import React, { useState, useMemo } from 'react';
import { CSVLink } from 'react-csv';
import { toast } from 'react-toastify';

// Suppliers page with list, add/edit form, search/filter, and export.
export const SuppliersPage = () => {
    const [suppliers, setSuppliers] = useState([
        { id: '1', name: 'Supplier A', contact: 'contact@suppliera.com', location: 'City A' },
        { id: '2', name: 'Supplier B', contact: 'contact@supplierb.com', location: 'City B' },
    ]);
    const [search, setSearch] = useState('');
    const [editing, setEditing] = useState(null);
    const [form, setForm] = useState({ name: '', contact: '', location: '' });

    const filteredSuppliers = useMemo(() => {
        return suppliers.filter(supplier =>
            supplier.name.toLowerCase().includes(search.toLowerCase()) ||
            supplier.location.toLowerCase().includes(search.toLowerCase())
        );
    }, [suppliers, search]);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (editing) {
            setSuppliers(suppliers.map(s => s.id === editing.id ? { ...s, ...form } : s));
            toast.success('Supplier updated!');
        } else {
            const newSupplier = { ...form, id: Date.now().toString() };
            setSuppliers([...suppliers, newSupplier]);
            toast.success('Supplier added!');
        }
        setForm({ name: '', contact: '', location: '' });
        setEditing(null);
    };

    const handleEdit = (supplier) => {
        setEditing(supplier);
        setForm({ name: supplier.name, contact: supplier.contact, location: supplier.location });
    };

    const handleDelete = (id) => {
        setSuppliers(suppliers.filter(s => s.id !== id));
        toast.success('Supplier deleted!');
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
                Suppliers Management
            </h1>
            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
                gap: '40px'
            }}>
                {/* Add/Edit Form */}
                <div style={{
                    backgroundColor: 'white',
                    padding: '30px',
                    borderRadius: '10px',
                    boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
                    border: '1px solid #e9ecef'
                }}>
                    <h2>{editing ? 'Edit Supplier' : 'Add Supplier'}</h2>
                    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                        <input
                            type="text"
                            placeholder="Name"
                            value={form.name}
                            onChange={(e) => setForm({ ...form, name: e.target.value })}
                            required
                            style={{ padding: '10px', borderRadius: '5px', border: '1px solid #ddd' }}
                        />
                        <input
                            type="email"
                            placeholder="Contact Email"
                            value={form.contact}
                            onChange={(e) => setForm({ ...form, contact: e.target.value })}
                            required
                            style={{ padding: '10px', borderRadius: '5px', border: '1px solid #ddd' }}
                        />
                        <input
                            type="text"
                            placeholder="Location"
                            value={form.location}
                            onChange={(e) => setForm({ ...form, location: e.target.value })}
                            required
                            style={{ padding: '10px', borderRadius: '5px', border: '1px solid #ddd' }}
                        />
                        <button
                            type="submit"
                            style={{
                                padding: '10px',
                                background: '#3498db',
                                color: 'white',
                                border: 'none',
                                borderRadius: '5px',
                                cursor: 'pointer'
                            }}
                        >
                            {editing ? 'Update' : 'Add'} Supplier
                        </button>
                        {editing && (
                            <button
                                type="button"
                                onClick={() => { setEditing(null); setForm({ name: '', contact: '', location: '' }); }}
                                style={{
                                    padding: '10px',
                                    background: '#95a5a6',
                                    color: 'white',
                                    border: 'none',
                                    borderRadius: '5px',
                                    cursor: 'pointer'
                                }}
                            >
                                Cancel
                            </button>
                        )}
                    </form>
                </div>

                {/* Suppliers List */}
                <div style={{
                    backgroundColor: 'white',
                    padding: '30px',
                    borderRadius: '10px',
                    boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
                    border: '1px solid #e9ecef'
                }}>
                    <h2>Suppliers List</h2>
                    {/* Search & Export */}
                    <div style={{ marginBottom: '20px', display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                        <input
                            type="text"
                            placeholder="Search by name/location..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            style={{ padding: '8px', flex: 1, minWidth: '200px' }}
                        />
                        <CSVLink
                            data={filteredSuppliers}
                            filename="suppliers.csv"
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
                    {/* List */}
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '20px' }}>
                        {filteredSuppliers.map(supplier => (
                            <div key={supplier.id} style={{
                                border: '1px solid #ddd',
                                borderRadius: '8px',
                                padding: '15px',
                                boxShadow: '0 2px 5px rgba(0,0,0,0.1)',
                                backgroundColor: '#f9f9f9'
                            }} role="article">
                                <h3>{supplier.name}</h3>
                                <p>Contact: {supplier.contact}</p>
                                <p>Location: {supplier.location}</p>
                                <button
                                    onClick={() => handleEdit(supplier)}
                                    style={{ marginRight: '10px', padding: '5px 10px', background: '#f39c12', color: 'white', border: 'none', borderRadius: '5px' }}
                                >
                                    Edit
                                </button>
                                <button
                                    onClick={() => handleDelete(supplier.id)}
                                    style={{ padding: '5px 10px', background: '#e74c3c', color: 'white', border: 'none', borderRadius: '5px' }}
                                >
                                    Delete
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};