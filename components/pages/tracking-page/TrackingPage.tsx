'use client'
import React, { useState } from 'react';
import { Button, Card, Input, Typography } from '@mui/material';

type OrderDetails = {
  id: string;
  product: string;
  status: string;
  estimatedDelivery: string;
};

const dummyOrderDatabase: Record<string, OrderDetails> = {
  'MC12345': {
    id: 'MC12345',
    product: 'Naruto Theme Mobile Cover',
    status: 'Shipped',
    estimatedDelivery: 'April 15, 2025',
  },
  'MC67890': {
    id: 'MC67890',
    product: 'iPhone 14 Transparent Cover',
    status: 'Out for Delivery',
    estimatedDelivery: 'April 12, 2025',
  },
};

const OrderTrackingPage: React.FC = () => {
  const [trackerId, setTrackerId] = useState('');
  const [orderDetails, setOrderDetails] = useState<OrderDetails | null>(null);
  const [error, setError] = useState('');

  const handleTrackOrder = () => {
    const order = dummyOrderDatabase[trackerId.trim()];
    if (order) {
      setOrderDetails(order);
      setError('');
    } else {
      setOrderDetails(null);
      setError('Order not found. Please check your tracking ID.');
    }
  };

  return (
    <div style={{ maxWidth: 400, margin: 'auto', padding: 20 }}>
      <Typography variant="h5" gutterBottom>
        Track Your Order
      </Typography>
      <Input
        fullWidth
        placeholder="Enter Tracker ID"
        value={trackerId}
        onChange={(e) => setTrackerId(e.target.value)}
        style={{ marginBottom: 16 }}
      />
      <Button
        variant="contained"
        fullWidth
        color="primary"
        onClick={handleTrackOrder}
      >
        Show Order Details
      </Button>

      {error && <Typography color="error" style={{ marginTop: 16 }}>{error}</Typography>}

      {orderDetails && (
        <Card style={{ marginTop: 20, padding: 16 }}>
          <Typography variant="subtitle1"><strong>Order ID:</strong> {orderDetails.id}</Typography>
          <Typography><strong>Product:</strong> {orderDetails.product}</Typography>
          <Typography><strong>Status:</strong> {orderDetails.status}</Typography>
          <Typography><strong>Estimated Delivery:</strong> {orderDetails.estimatedDelivery}</Typography>
        </Card>
      )}
    </div>
  );
};

export default OrderTrackingPage;
