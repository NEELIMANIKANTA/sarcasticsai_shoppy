// @ts-nocheck
'use client';

import React, { useState } from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Button,
  FormControl,
  Select,
  MenuItem,
  Stack,
  Typography,
  Card,
  Alert,
  Box,
} from '@mui/material';
import { FiSliders, FiPackage, FiShoppingBag, FiTruck } from 'react-icons/fi';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '@/store';
import { updateOrderStatus } from '@/store/slices/orderSlice';

export default function AdminOrdersPage() {
  const dispatch = useDispatch();
  const { orders } = useSelector((state: RootState) => state.orders);

  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const handleStatusChange = (orderId: string, status: any) => {
    dispatch(updateOrderStatus({ orderId, status }));
    setSuccessMsg(`Order ${orderId} updated to status "${status}".`);
    setTimeout(() => setSuccessMsg(null), 3000);
  };

  return (
    <Box>
      <Typography variant="h4" sx={{ fontFamily: 'var(--font-poppins)', fontWeight: 800, mb: 4 }}>
        Manage Orders ({orders.length})
      </Typography>

      {successMsg && <Alert severity="success" sx={{ mb: 3, borderRadius: 3 }}>{successMsg}</Alert>}

      {orders.length === 0 ? (
        <Card sx={{ p: 6, textAlign: 'center', border: '1px dashed #E2E8F0', borderRadius: 4 }}>
          <Typography variant="h4" sx={{ mb: 2 }}>📦</Typography>
          <Typography variant="body1" sx={{ color: 'text.secondary' }}>
            No orders have been placed in the store yet.
          </Typography>
        </Card>
      ) : (
        <TableContainer component={Paper} sx={{ borderRadius: 4, border: '1px solid #E2E8F0', boxShadow: 'none' }}>
          <Table>
            <TableHead sx={{ bgcolor: '#F8FAFC' }}>
              <TableRow>
                <TableCell sx={{ fontWeight: 700 }}>Order ID</TableCell>
                <TableCell sx={{ fontWeight: 700 }}>Customer Name</TableCell>
                <TableCell sx={{ fontWeight: 700 }}>Total Items</TableCell>
                <TableCell sx={{ fontWeight: 700 }}>Grand Total</TableCell>
                <TableCell sx={{ fontWeight: 700 }}>Order Date</TableCell>
                <TableCell sx={{ fontWeight: 700 }}>Tracking Status</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {orders.map((order) => (
                <TableRow key={order.id} hover>
                  <TableCell sx={{ fontWeight: 700 }}>{order.id}</TableCell>
                  <TableCell>{order.shippingAddress.name}</TableCell>
                  <TableCell>
                    {order.items.reduce((sum, item) => sum + item.quantity, 0)} units
                  </TableCell>
                  <TableCell sx={{ color: 'primary.main', fontWeight: 700 }}>
                    ₹{order.grandTotal}
                  </TableCell>
                  <TableCell>{new Date(order.orderDate).toLocaleDateString()}</TableCell>
                  <TableCell>
                    <FormControl size="small" sx={{ minWidth: 160 }}>
                      <Select
                        value={order.status}
                        onChange={(e) => handleStatusChange(order.id, e.target.value as any)}
                        sx={{
                          borderRadius: 3,
                          fontWeight: 600,
                          color: order.status === 'Delivered' ? 'success.main' : 'warning.main',
                        }}
                      >
                        <MenuItem value="Placed">Placed</MenuItem>
                        <MenuItem value="Packed">Packed</MenuItem>
                        <MenuItem value="Shipped">Shipped</MenuItem>
                        <MenuItem value="Out For Delivery">Out For Delivery</MenuItem>
                        <MenuItem value="Delivered">Delivered</MenuItem>
                      </Select>
                    </FormControl>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}
    </Box>
  );
}
