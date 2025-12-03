import React from 'react';

// Small reusable status label component.
// Props: status (string)
export const Badge = ({ status }) => {
  const color = status === 'delivered' ? 'green' : 'orange';
  return (
    <span style={{
      backgroundColor: color,
      color: 'white',
      padding: '2px 8px',
      borderRadius: '4px',
      fontSize: '12px',
      marginLeft: '10px'
    }}>
      {status}
    </span>
  );
};