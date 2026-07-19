// @ts-nocheck
'use client';

import React, { useState, useMemo } from 'react';
import {
  Card,
  CardContent,
  Typography,
  Box,
  Stack,
  Button,
  TextField,
  Divider,
  List,
  ListItem,
  ListItemText,
  Alert,
  IconButton,
} from '@mui/material';
import Grid from '@mui/material/Grid';
import { FiDollarSign, FiLayers, FiAlertCircle, FiTag, FiPlus, FiTrash2 } from 'react-icons/fi';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '@/store';
import { adminAddCoupon, adminDeleteCoupon } from '@/store/slices/adminSlice';
import { Coupon } from '@/types';

export default function AdminDashboardPage() {
  const dispatch = useDispatch();
  const { products, coupons } = useSelector((state: RootState) => state.admin);
  const cleanCouponsList = coupons.map((c) => {
    if (c.code === 'SMILE10' && c.minPurchase <= 100) {
      return {
        ...c,
        minPurchase: 1500,
        description: '10% off on all orders above ₹1,500. Because you look cute today!'
      };
    }
    if (c.code === 'SARCASTIC25' && c.minPurchase <= 100) {
      return {
        ...c,
        minPurchase: 4000,
        description: '25% off on orders above ₹4,000. Use it before we change our minds.'
      };
    }
    if (c.code === 'TOYFREE5' || (c.code === 'TOYFREE500' && c.minPurchase <= 100)) {
      return {
        code: 'TOYFREE500',
        discountType: 'fixed',
        value: 500,
        minPurchase: 1200,
        description: '₹500 flat discount. Literally buys you a samosa plate. You are welcome.'
      };
    }
    return c;
  });
  const { orders } = useSelector((state: RootState) => state.orders);

  // States
  const [newCoupon, setNewCoupon] = useState<Coupon>({
    code: '',
    discountType: 'percentage',
    value: 10,
    minPurchase: 20,
    description: '',
  });
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  // Calculate metrics
  const totalSales = useMemo(() => {
    return orders.reduce((sum, order) => sum + order.grandTotal, 0);
  }, [orders]);

  const lowStockProducts = useMemo(() => {
    return products.filter((p) => p.stock <= 10);
  }, [products]);

  const handleAddCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (newCoupon.code.trim()) {
      dispatch(adminAddCoupon({ ...newCoupon, code: newCoupon.code.toUpperCase().trim() }));
      setNewCoupon({ code: '', discountType: 'percentage', value: 10, minPurchase: 20, description: '' });
      setSuccessMsg('New coupon added successfully!');
      setTimeout(() => setSuccessMsg(null), 3000);
    }
  };

  return (
    <Box>
      <Typography variant="h4" sx={{ fontFamily: 'var(--font-poppins)', fontWeight: 800, mb: 4 }}>
        Admin Dashboard Overview
      </Typography>

      {successMsg && <Alert severity="success" sx={{ mb: 3, borderRadius: 3 }}>{successMsg}</Alert>}

      {/* KPI Cards */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        {[
          { title: 'Total Sales Revenue', value: `₹${totalSales}`, icon: <Box sx={{ fontWeight: 800, fontSize: 22, color: '#FF7A00', fontFamily: 'var(--font-poppins)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: 24, height: 24 }}>₹</Box>, color: '#FFFDF9', border: '1px solid #FF7A0030' },
          { title: 'Orders Placed', value: orders.length, icon: <FiLayers size={24} color="#FFD54A" />, color: '#FFF', border: '1px solid #E2E8F0' },
          { title: 'Low Stock Alerts', value: lowStockProducts.length, icon: <FiAlertCircle size={24} color="#E03131" />, color: '#FFF', border: '1px solid #E2E8F0' },
          { title: 'Active Coupons', value: coupons.length, icon: <FiTag size={24} color="#3BC9DB" />, color: '#FFF', border: '1px solid #E2E8F0' },
        ].map((kpi, idx) => (
          <Grid item xs={12} sm={6} md={3} key={idx}>
            <Card sx={{ bgcolor: kpi.color, border: kpi.border, borderRadius: 4 }}>
              <CardContent sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', p: 3 }}>
                <Box>
                  <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 600 }}>{kpi.title}</Typography>
                  <Typography variant="h4" sx={{ fontFamily: 'var(--font-poppins)', fontWeight: 800, mt: 0.5 }}>
                    {kpi.value}
                  </Typography>
                </Box>
                <Box sx={{ p: 1.5, bgcolor: '#F8FAFC', borderRadius: 3 }}>{kpi.icon}</Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Main Dashboard Layout */}
      <Grid container spacing={4}>
        {/* Left Column: Visual Sales Chart representation & Inventory */}
        <Grid item xs={12} md={7}>
          {/* Simulated Chart */}
          <Card sx={{ p: 4, border: '1px solid #E2E8F0', borderRadius: 4, mb: 4 }}>
            <Typography variant="subtitle1" sx={{ fontFamily: 'var(--font-poppins)', fontWeight: 700, mb: 3 }}>
              Sales Operations Trend (Demo Data)
            </Typography>
            {/* Visual Flex Chart bars */}
            <Stack direction="row" spacing={3} alignItems="flex-end" sx={{ height: 200, px: 2, pb: 1, borderBottom: '2px solid #E2E8F0' }}>
              {[
                { label: 'Jan', val: '40%' },
                { label: 'Feb', val: '60%' },
                { label: 'Mar', val: '50%' },
                { label: 'Apr', val: '75%' },
                { label: 'May', val: '90%' },
                { label: 'Jun', val: '80%' },
                { label: 'Jul', val: '95%' }
              ].map((bar, idx) => (
                <Box key={idx} sx={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', height: '100%', justifyContent: 'flex-end' }}>
                  <Box sx={{ height: bar.val, width: '100%', background: 'linear-gradient(to top, #FFE280, #FF7A00)', borderRadius: '6px 6px 0 0' }} />
                  <Typography variant="caption" sx={{ mt: 1, fontWeight: 700, color: 'text.secondary' }}>{bar.label}</Typography>
                </Box>
              ))}
            </Stack>
          </Card>

          {/* Low Stock Alerts */}
          <Card sx={{ p: 4, border: '1px solid #E2E8F0', borderRadius: 4 }}>
            <Typography variant="subtitle1" sx={{ fontFamily: 'var(--font-poppins)', fontWeight: 700, mb: 3, display: 'flex', alignItems: 'center', gap: 1 }}>
              <FiAlertCircle color="#E03131" /> Low Stock Inventory Items
            </Typography>
            {lowStockProducts.length === 0 ? (
              <Typography variant="body2" sx={{ color: 'text.secondary' }}>All toys are fully stocked. Good job!</Typography>
            ) : (
              <List disablePadding>
                {lowStockProducts.map((p) => (
                  <ListItem
                    key={p.id}
                    sx={{
                      mb: 1.5,
                      bgcolor: '#F8FAFC',
                      borderRadius: 3,
                      border: '1px solid #E2E8F0',
                      justifyContent: 'space-between'
                    }}
                  >
                    <ListItemText
                      primary={p.name}
                      secondary={`Category: ${p.category} | SKU: TS-00${p.id}`}
                      primaryTypographyProps={{ style: { fontWeight: 700 } }}
                    />
                    <Typography variant="body2" sx={{ fontWeight: 800, color: 'error.main' }}>
                      {p.stock} units left
                    </Typography>
                  </ListItem>
                ))}
              </List>
            )}
          </Card>
        </Grid>

        {/* Right Column: Manage Coupon Codes */}
        <Grid item xs={12} md={5}>
          <Stack spacing={4}>
            {/* Create Coupon form */}
            <Card sx={{ p: 4, border: '1px solid #E2E8F0', borderRadius: 4 }}>
              <Typography variant="subtitle1" sx={{ fontFamily: 'var(--font-poppins)', fontWeight: 700, mb: 3 }}>
                Generate Promotion Code
              </Typography>
              <form onSubmit={handleAddCoupon}>
                <Stack spacing={2.5}>
                  <TextField
                    label="Promo Code"
                    value={newCoupon.code}
                    onChange={(e) => setNewCoupon({ ...newCoupon, code: e.target.value })}
                    required
                    fullWidth
                    size="small"
                  />
                  <TextField
                    label="Description"
                    value={newCoupon.description}
                    onChange={(e) => setNewCoupon({ ...newCoupon, description: e.target.value })}
                    required
                    fullWidth
                    size="small"
                  />
                  <Stack direction="row" spacing={2}>
                    <TextField
                      label="Value"
                      type="number"
                      value={newCoupon.value}
                      onChange={(e) => setNewCoupon({ ...newCoupon, value: parseFloat(e.target.value) || 0 })}
                      required
                      fullWidth
                      size="small"
                    />
                    <TextField
                      label="Min Purchase"
                      type="number"
                      value={newCoupon.minPurchase}
                      onChange={(e) => setNewCoupon({ ...newCoupon, minPurchase: parseFloat(e.target.value) || 0 })}
                      required
                      fullWidth
                      size="small"
                    />
                  </Stack>
                  <Button variant="contained" color="primary" type="submit" startIcon={<FiPlus />} sx={{ color: '#FFF' }}>
                    Create Coupon
                  </Button>
                </Stack>
              </form>
            </Card>

            {/* Coupons List */}
            <Card sx={{ p: 4, border: '1px solid #E2E8F0', borderRadius: 4 }}>
              <Typography variant="subtitle1" sx={{ fontFamily: 'var(--font-poppins)', fontWeight: 700, mb: 3 }}>
                Active Store Coupons
              </Typography>
              <List disablePadding>
                {cleanCouponsList.map((c) => (
                  <ListItem
                    key={c.code}
                    sx={{
                      mb: 1.5,
                      bgcolor: '#FFFDF9',
                      borderRadius: 3,
                      border: '1px dashed #FF7A00',
                      justifyContent: 'space-between'
                    }}
                  >
                    <ListItemText
                      primary={<strong style={{ color: '#FF7A00' }}>{c.code}</strong>}
                      secondary={`${c.description} (Min: ₹${c.minPurchase})`}
                      primaryTypographyProps={{ style: { fontWeight: 700 } }}
                    />
                    <IconButton color="error" onClick={() => dispatch(adminDeleteCoupon(c.code))}>
                      <FiTrash2 size={16} />
                    </IconButton>
                  </ListItem>
                ))}
              </List>
            </Card>
          </Stack>
        </Grid>
      </Grid>
    </Box>
  );
}
