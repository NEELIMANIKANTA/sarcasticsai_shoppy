// @ts-nocheck
'use client';

import React, { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import {
  Container,
  Typography,
  Box,
  TextField,
  Button,
  Card,
  CardContent,
  Divider,
  Stack,
  Alert,
  Avatar,
} from '@mui/material';
import Grid from '@mui/material/Grid';
import { FiSearch, FiFileText, FiCheck, FiTruck, FiPackage, FiShoppingBag, FiMapPin } from 'react-icons/fi';
import { useSelector } from 'react-redux';
import { RootState } from '@/store';
import { Order } from '@/types';
import { motion } from 'framer-motion';

const STEPS = [
  { label: 'Order Placed', status: 'Placed', icon: FiShoppingBag },
  { label: 'Packed', status: 'Packed', icon: FiPackage },
  { label: 'Shipped', status: 'Shipped', icon: FiTruck },
  { label: 'Out For Delivery', status: 'Out For Delivery', icon: FiTruck },
  { label: 'Delivered', status: 'Delivered', icon: FiCheck },
];

export default function OrderTrackingPage() {
  const searchParams = useSearchParams();
  const initialId = searchParams.get('id') || '';

  const { orders } = useSelector((state: RootState) => state.orders);

  // States
  const [searchQuery, setSearchQuery] = useState(initialId);
  const [activeOrder, setActiveOrder] = useState<Order | null>(null);
  const [searched, setSearched] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Auto-search if parameter `id` is present on load
  useEffect(() => {
    if (initialId) {
      handleSearch(initialId);
    }
  }, [initialId, orders]);

  const handleSearch = (idToSearch = searchQuery) => {
    setErrorMsg(null);
    setSearched(true);

    if (!idToSearch.trim()) {
      setActiveOrder(null);
      return;
    }

    const query = idToSearch.trim().toLowerCase();
    const found = orders.find(
      (o) =>
        o.id.toLowerCase() === query ||
        o.shippingAddress.phone.toLowerCase().includes(query) ||
        o.shippingAddress.email.toLowerCase().includes(query)
    );

    if (found) {
      setActiveOrder(found);
    } else {
      setActiveOrder(null);
      setErrorMsg('No order found. Make sure the Order ID is correct.');
    }
  };

  const handleDownloadInvoice = () => {
    if (!activeOrder) return;
    const invoiceContent = `
=============================================
             SARCASTIC SHOPPY
       "Big Smiles Start With Small Toys"
=============================================
Order ID: ${activeOrder.id}
Order Date: ${new Date(activeOrder.orderDate).toLocaleString()}
Expected Delivery: ${activeOrder.expectedDeliveryDate}

Shipping To:
${activeOrder.shippingAddress.name}
${activeOrder.shippingAddress.street}
${activeOrder.shippingAddress.city}, ${activeOrder.shippingAddress.state} ${activeOrder.shippingAddress.zipCode}
Phone: ${activeOrder.shippingAddress.phone}

Items:
${activeOrder.items
  .map((item) => `- ${item.product.name} x${item.quantity} (₹${(item.product.discountPrice * item.quantity)})`)
  .join('\n')}

Subtotal: ₹${activeOrder.subtotal}
Discount: -₹${activeOrder.discount}
Shipping: ₹${activeOrder.shipping}
Tax (8%): ₹${activeOrder.tax}
=============================================
Grand Total: ₹${activeOrder.grandTotal}
=============================================
Status: ${activeOrder.status}
Thank you for shopping with Sarcastic Shoppy!
    `;

    const blob = new Blob([invoiceContent], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Invoice-${activeOrder.id}.txt`;
    link.click();
    URL.revokeObjectURL(url);
  };

  // Determine current step index
  const currentStepIdx = useMemo(() => {
    if (!activeOrder) return -1;
    return STEPS.findIndex((s) => s.status === activeOrder.status);
  }, [activeOrder]);

  return (
    <Container maxWidth="lg" sx={{ py: 6 }}>
      <Typography variant="h3" sx={{ fontFamily: 'var(--font-poppins)', fontWeight: 800, mb: 2, textAlign: 'center' }}>
        Track Your Order
      </Typography>
      <Typography variant="body2" sx={{ color: 'text.secondary', textAlign: 'center', mb: 5 }}>
        Input your Order ID, Phone, or Email to check where your package is hiding.
      </Typography>

      {/* Search form */}
      <Box sx={{ maxWidth: 600, mx: 'auto', mb: 6 }}>
        <Card sx={{ p: 2, border: '1px solid #E2E8F0', borderRadius: 4 }}>
          <Stack direction="row" spacing={1}>
            <TextField
              placeholder="e.g. SS-98765"
              fullWidth
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              size="small"
              sx={{ bgcolor: '#F8FAFC' }}
            />
            <Button
              variant="contained"
              color="primary"
              onClick={() => handleSearch()}
              startIcon={<FiSearch />}
              sx={{ color: '#FFF', borderRadius: 3, px: 3 }}
            >
              Search
            </Button>
          </Stack>
        </Card>
      </Box>

      {errorMsg && (
        <Alert severity="warning" sx={{ maxWidth: 600, mx: 'auto', mb: 4, borderRadius: 3 }}>
          {errorMsg}
        </Alert>
      )}

      {/* Order Details and Timeline */}
      {activeOrder && (
        <Grid container spacing={4} justifyContent="center">
          {/* Tracking Timeline Card */}
          <Grid item xs={12} md={8}>
            <Card sx={{ p: 4, border: '1px solid #E2E8F0', borderRadius: 4, mb: 4 }}>
              <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 4 }}>
                <Box>
                  <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 600 }}>ORDER DETAILS</Typography>
                  <Typography variant="h5" sx={{ fontFamily: 'var(--font-poppins)', fontWeight: 800 }}>
                    Order ID: {activeOrder.id}
                  </Typography>
                </Box>
                <Button variant="outlined" color="primary" onClick={handleDownloadInvoice} startIcon={<FiFileText />}>
                  Download Invoice
                </Button>
              </Stack>

              {/* Timeline Graphic */}
              <Box sx={{ py: 4, px: 2 }}>
                <Grid container spacing={2} justifyContent="space-between" sx={{ position: 'relative' }}>
                  {/* Connecting Line background */}
                  <Box
                    sx={{
                      position: 'absolute',
                      top: '28px',
                      left: '5%',
                      width: '90%',
                      height: '4px',
                      bgcolor: '#E2E8F0',
                      zIndex: 0,
                      display: { xs: 'none', sm: 'block' },
                    }}
                  />
                  {/* Active Line background */}
                  {currentStepIdx >= 0 && (
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${(currentStepIdx / (STEPS.length - 1)) * 90}%` }}
                      transition={{ duration: 0.8 }}
                      style={{
                        position: 'absolute',
                        top: '28px',
                        left: '5%',
                        height: '4px',
                        backgroundColor: '#FF7A00',
                        zIndex: 1,
                        display: 'none', // Overwritten in responsive block
                      }}
                      className="timeline-progress-bar"
                    />
                  )}
                  <style>{`
                    @media (min-width: 600px) {
                      .timeline-progress-bar { display: block !important; }
                    }
                  `}</style>

                  {STEPS.map((step, idx) => {
                    const StepIcon = step.icon;
                    const isActive = idx <= currentStepIdx;
                    return (
                      <Grid item xs={12} sm={2.4} key={idx} sx={{ position: 'relative', zIndex: 2, display: 'flex', flexDirection: { xs: 'row', sm: 'column' }, alignItems: 'center', gap: { xs: 2, sm: 1 }, textAlign: 'center' }}>
                        {/* Circle */}
                        <Box
                          sx={{
                            width: 50,
                            height: 50,
                            borderRadius: '50%',
                            bgcolor: isActive ? 'primary.main' : '#E2E8F0',
                            color: isActive ? '#FFF' : 'text.secondary',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            boxShadow: isActive ? '0 4px 15px rgba(255, 122, 0, 0.3)' : 'none',
                            transition: 'all 0.3s',
                          }}
                        >
                          <StepIcon size={20} />
                        </Box>
                        {/* Label */}
                        <Box sx={{ textAlign: { xs: 'left', sm: 'center' } }}>
                          <Typography variant="subtitle2" sx={{ fontWeight: isActive ? 700 : 500, color: isActive ? 'text.primary' : 'text.secondary' }}>
                            {step.label}
                          </Typography>
                          {isActive && idx === currentStepIdx && (
                            <Typography variant="caption" sx={{ color: 'primary.main', fontWeight: 600, display: 'block' }}>
                              Current Status
                            </Typography>
                          )}
                        </Box>
                      </Grid>
                    );
                  })}
                </Grid>
              </Box>
            </Card>

            {/* Order Items list in this tracking */}
            <Card sx={{ p: 4, border: '1px solid #E2E8F0', borderRadius: 4 }}>
              <Typography variant="subtitle1" sx={{ fontFamily: 'var(--font-poppins)', fontWeight: 700, mb: 3 }}>
                Items Packed
              </Typography>
              <Stack spacing={2}>
                {activeOrder.items.map((item) => (
                  <Stack key={item.product.id} direction="row" spacing={2} alignItems="center">
                    <Avatar variant="rounded" src={item.product.images[0]} sx={{ width: 60, height: 60, borderRadius: 2, bgcolor: '#FEF3C7' }} />
                    <Box sx={{ flexGrow: 1 }}>
                      <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>{item.product.name}</Typography>
                      <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                        Qty: {item.quantity} | Price: ₹{item.product.discountPrice}
                      </Typography>
                    </Box>
                    <Typography variant="body2" sx={{ fontWeight: 700 }}>
                      ₹{(item.product.discountPrice * item.quantity)}
                    </Typography>
                  </Stack>
                ))}
              </Stack>
            </Card>
          </Grid>

          {/* Right Side Delivery Summary Details Card */}
          <Grid item xs={12} md={4}>
            <Stack spacing={4}>
              <Card sx={{ p: 3, border: '1px solid #E2E8F0', borderRadius: 4, bgcolor: '#FFF' }}>
                <Typography variant="subtitle1" sx={{ fontFamily: 'var(--font-poppins)', fontWeight: 700, mb: 2.5 }}>
                  Delivery Details
                </Typography>
                <Stack spacing={2.5}>
                  <Box>
                    <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 600 }}>EXPECTED DELIVERY</Typography>
                    <Typography sx={{ fontWeight: 700, fontSize: 16 }}>{activeOrder.expectedDeliveryDate}</Typography>
                  </Box>

                  <Box>
                    <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 600 }}>SHIPPING ADDRESS</Typography>
                    <Stack direction="row" spacing={1} alignItems="flex-start" sx={{ mt: 0.5 }}>
                      <FiMapPin style={{ marginTop: 4, color: '#FF7A00' }} />
                      <Typography variant="body2" sx={{ lineHeight: 1.5 }}>
                        <strong>{activeOrder.shippingAddress.name}</strong><br />
                        {activeOrder.shippingAddress.street}<br />
                        {activeOrder.shippingAddress.city}, {activeOrder.shippingAddress.state} {activeOrder.shippingAddress.zipCode}
                      </Typography>
                    </Stack>
                  </Box>

                  <Box>
                    <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 600 }}>PAYMENT DETAILS</Typography>
                    <Typography variant="body2" sx={{ mt: 0.5 }}>
                      Paid via <strong>{activeOrder.paymentMethod}</strong>
                    </Typography>
                  </Box>
                </Stack>
              </Card>

              {/* Pricing card details summary */}
              <Card sx={{ p: 3, border: '1px solid #E2E8F0', borderRadius: 4 }}>
                <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 2 }}>Payment Summary</Typography>
                <Stack spacing={1.5}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                    <Typography variant="caption" sx={{ color: 'text.secondary' }}>Subtotal</Typography>
                    <Typography variant="caption" sx={{ fontWeight: 600 }}>₹{activeOrder.subtotal}</Typography>
                  </Box>
                  {activeOrder.discount > 0 && (
                    <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                      <Typography variant="caption" sx={{ color: 'success.main', fontWeight: 600 }}>Discount Applied</Typography>
                      <Typography variant="caption" sx={{ color: 'success.main', fontWeight: 700 }}>-₹{activeOrder.discount}</Typography>
                    </Box>
                  )}
                  <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                    <Typography variant="caption" sx={{ color: 'text.secondary' }}>Shipping</Typography>
                    <Typography variant="caption" sx={{ fontWeight: 600 }}>₹{activeOrder.shipping}</Typography>
                  </Box>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                    <Typography variant="caption" sx={{ color: 'text.secondary' }}>Taxes</Typography>
                    <Typography variant="caption" sx={{ fontWeight: 600 }}>₹{activeOrder.tax}</Typography>
                  </Box>
                  <Divider />
                  <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                    <Typography variant="body2" sx={{ fontWeight: 700 }}>Total Paid</Typography>
                    <Typography variant="body2" sx={{ fontWeight: 800, color: 'primary.main' }}>
                      ₹{activeOrder.grandTotal}
                    </Typography>
                  </Box>
                </Stack>
              </Card>
            </Stack>
          </Grid>
        </Grid>
      )}

      {searched && !activeOrder && !errorMsg && (
        <Box sx={{ py: 6, textAlign: 'center' }}>
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            Please write a search term above.
          </Typography>
        </Box>
      )}
    </Container>
  );
}
