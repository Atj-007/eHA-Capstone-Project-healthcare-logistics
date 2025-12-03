import React from 'react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

// Analytics page with Recharts for stock trends and KPIs.
export const AnalyticsPage = () => {
    // Mock data for charts
    const stockTrends = [
        { month: 'Jan', quantity: 100 },
        { month: 'Feb', quantity: 120 },
        { month: 'Mar', quantity: 90 },
        { month: 'Apr', quantity: 150 },
    ];
    const kpis = [
        { name: 'Total Inventory', value: 500 },
        { name: 'Shipments Delivered', value: 50 },
        { name: 'Low Stock Alerts', value: 5 },
    ];

    return (
        <div>
            <h1>Analytics</h1>
            <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
                <div style={{ flex: 1, minWidth: '300px' }}>
                    <h2>Stock Trends</h2>
                    <ResponsiveContainer width="100%" height={300}>
                        <LineChart data={stockTrends}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="month" />
                            <YAxis />
                            <Tooltip />
                            <Legend />
                            <Line type="monotone" dataKey="quantity" stroke="#8884d8" />
                        </LineChart>
                    </ResponsiveContainer>
                </div>
                <div style={{ flex: 1, minWidth: '300px' }}>
                    <h2>KPIs</h2>
                    <ResponsiveContainer width="100%" height={300}>
                        <BarChart data={kpis}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="name" />
                            <YAxis />
                            <Tooltip />
                            <Legend />
                            <Bar dataKey="value" fill="#82ca9d" />
                        </BarChart>
                    </ResponsiveContainer>
                </div>

            </div>
        </div>
    );
};