import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

// Admin layout with notifications panel and suppliers link.
export const AdminLayout = ({ children }) => {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [notifications, setNotifications] = useState([]); // Mock notifications
    const navigate = useNavigate();

    // Mock low-stock alerts (in real app, check inventory periodically)
    useEffect(() => {
        const mockAlerts = [
            { id: 1, message: 'Bandages stock low (below 10)', type: 'warning' },
            { id: 2, message: 'New shipment delivered from Supplier A', type: 'info' },
        ];
        setNotifications(mockAlerts);
        mockAlerts.forEach(alert => toast[alert.type](alert.message));
    }, []);

    const handleLogout = () => {
        localStorage.removeItem('jwt');
        navigate('/login');
    };

    return (
        <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: '#f8f9fa' }}>
            {/* Sidebar */}
            <aside style={{
                width: sidebarOpen ? '280px' : '70px',
                backgroundColor: '#2c3e50',
                color: 'white',
                padding: '30px 15px',
                transition: 'width 0.3s',
                position: 'fixed',
                height: '100vh',
                overflow: 'hidden',
                zIndex: 1000,
                boxShadow: '2px 0 5px rgba(0,0,0,0.1)'
            }}>
                <button
                    onClick={() => setSidebarOpen(!sidebarOpen)}
                    style={{
                        background: 'none',
                        border: 'none',
                        color: 'white',
                        fontSize: '24px',
                        cursor: 'pointer',
                        marginBottom: '20px'
                    }}
                    aria-label="Toggle sidebar"
                >
                    ☰
                </button>
                {sidebarOpen && (
                    <nav style={{ marginTop: '20px' }}>
                        <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                            <li style={{ marginBottom: '15px' }}>
                                <Link to="/" style={{
                                    color: 'white',
                                    textDecoration: 'none',
                                    fontSize: '1.1rem',
                                    padding: '10px',
                                    display: 'block',
                                    borderRadius: '5px',
                                    transition: 'background 0.3s'
                                }} onMouseOver={(e) => e.target.style.backgroundColor = '#34495e'} onMouseOut={(e) => e.target.style.backgroundColor = 'transparent'}>
                                    Dashboard
                                </Link>
                            </li>
                            <li style={{ marginBottom: '15px' }}>
                                <Link to="/inventory" style={{
                                    color: 'white',
                                    textDecoration: 'none',
                                    fontSize: '1.1rem',
                                    padding: '10px',
                                    display: 'block',
                                    borderRadius: '5px',
                                    transition: 'background 0.3s'
                                }} onMouseOver={(e) => e.target.style.backgroundColor = '#34495e'} onMouseOut={(e) => e.target.style.backgroundColor = 'transparent'}>
                                    Inventory
                                </Link>
                            </li>
                            <li style={{ marginBottom: '15px' }}>
                                <Link to="/shipments" style={{
                                    color: 'white',
                                    textDecoration: 'none',
                                    fontSize: '1.1rem',
                                    padding: '10px',
                                    display: 'block',
                                    borderRadius: '5px',
                                    transition: 'background 0.3s'
                                }} onMouseOver={(e) => e.target.style.backgroundColor = '#34495e'} onMouseOut={(e) => e.target.style.backgroundColor = 'transparent'}>
                                    Shipments
                                </Link>
                            </li>
                            <li style={{ marginBottom: '15px' }}>
                                <Link to="/suppliers" style={{ // New link
                                    color: 'white',
                                    textDecoration: 'none',
                                    fontSize: '1.1rem',
                                    padding: '10px',
                                    display: 'block',
                                    borderRadius: '5px',
                                    transition: 'background 0.3s'
                                }} onMouseOver={(e) => e.target.style.backgroundColor = '#34495e'} onMouseOut={(e) => e.target.style.backgroundColor = 'transparent'}>
                                    Suppliers
                                </Link>
                            </li>
                            <li style={{ marginBottom: '15px' }}>
                                <Link to="/analytics" style={{
                                    color: 'white',
                                    textDecoration: 'none',
                                    fontSize: '1.1rem',
                                    padding: '10px',
                                    display: 'block',
                                    borderRadius: '5px',
                                    transition: 'background 0.3s'
                                }} onMouseOver={(e) => e.target.style.backgroundColor = '#34495e'} onMouseOut={(e) => e.target.style.backgroundColor = 'transparent'}>
                                    Analytics
                                </Link>
                            </li>
                        </ul>
                        {/* Notifications Panel */}
                        <div style={{ marginTop: '30px', padding: '10px', backgroundColor: '#34495e', borderRadius: '5px' }}>
                            <h4 style={{ margin: '0 0 10px 0', fontSize: '1rem' }}>Alerts</h4>
                            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                                {notifications.map(note => (
                                    <li key={note.id} style={{ marginBottom: '5px', fontSize: '0.9rem' }}>
                                        {note.message}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </nav>
                )}
            </aside>

            {/* Main Content */}
            <div style={{
                flex: 1,
                marginLeft: sidebarOpen ? '280px' : '70px',
                transition: 'margin-left 0.3s',
                padding: '0'
            }}>
                {/* Top Nav */}
                <header style={{
                    backgroundColor: '#34495e',
                    color: 'white',
                    padding: '20px 30px',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
                }}>
                    <h1 style={{ margin: 0, fontSize: '1.8rem' }}>Healthcare Supply Admin</h1>
                    <button
                        onClick={handleLogout}
                        style={{
                            background: '#e74c3c',
                            color: 'white',
                            border: 'none',
                            padding: '10px 20px',
                            borderRadius: '5px',
                            cursor: 'pointer',
                            fontSize: '1rem',
                            transition: 'background 0.3s'
                        }}
                        onMouseOver={(e) => e.target.style.backgroundColor = '#c0392b'}
                        onMouseOut={(e) => e.target.style.backgroundColor = '#e74c3c'}
                    >
                        Logout
                    </button>
                </header>

                {/* Content Area */}
                <main>
                    {children}
                </main>

                {/* Footer */}
                <footer style={{
                    backgroundColor: '#2c3e50',
                    color: 'white',
                    textAlign: 'center',
                    padding: '10px',
                    position: 'fixed',
                    bottom: 0,
                    width: '100%',
                    fontSize: '0.9rem'
                }}>
                    © 2025 Healthcare Logistics Tool. All rights reserved.
                </footer>
            </div>
        </div>
    );
};