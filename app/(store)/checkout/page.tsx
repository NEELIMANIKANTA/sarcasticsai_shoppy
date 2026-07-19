// @ts-nocheck
'use client';

import React, { useState } from 'react';
import {
  Container,
  Typography,
  Box,
  TextField,
  Button,
  Radio,
  RadioGroup,
  FormControlLabel,
  Card,
  CardContent,
  Divider,
  Stack,
  Alert,
  Avatar,
} from '@mui/material';
import Grid from '@mui/material/Grid';
import { FiCheckCircle, FiCreditCard, FiSmartphone, FiDollarSign } from 'react-icons/fi';
import { useRouter } from 'next/navigation';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@/store';
import { useCart } from '@/hooks/useCart';
import { placeOrder } from '@/store/slices/orderSlice';
import { clearCart } from '@/store/slices/cartSlice';
import { Order, Address } from '@/types';

export default function CheckoutPage() {
  const router = useRouter();
  const dispatch = useDispatch();
  const { user } = useSelector((state: RootState) => state.auth);
  const { items, subtotal, discount, shipping, tax, grandTotal } = useCart();

  // Address State
  const defaultAddress = user?.addresses[0] || {
    name: '',
    street: '',
    city: '',
    state: '',
    zipCode: '',
    phone: '',
    email: '',
  };

  const [address, setAddress] = useState<Address>(defaultAddress);
  const [paymentMethod, setPaymentMethod] = useState<'UPI' | 'Credit Card' | 'Debit Card' | 'Cash on Delivery'>('Credit Card');
  const [error, setError] = useState<string | null>(null);

  const handleInputChange = (field: keyof Address, value: string) => {
    setAddress({ ...address, [field]: value });
  };

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    // Basic Validation
    if (!address.name || !address.street || !address.city || !address.state || !address.zipCode || !address.phone || !address.email) {
      setError('Please fill in all shipping details. The toys need to know where to go!');
      return;
    }

    if (items.length === 0) {
      setError('Your cart is empty. You cannot buy thin air!');
      return;
    }

    // Generate random Order ID
    const randomNum = Math.floor(10000 + Math.random() * 90000);
    const orderId = `SS-${randomNum}`;

    // Expected Delivery: 4 days from now
    const deliveryDateObj = new Date();
    deliveryDateObj.setDate(deliveryDateObj.getDate() + 4);
    const expectedDeliveryDate = deliveryDateObj.toISOString().split('T')[0];

    const newOrder: Order = {
      id: orderId,
      items,
      shippingAddress: address,
      paymentMethod,
      subtotal,
      tax,
      shipping,
      discount,
      grandTotal,
      status: 'Placed',
      orderDate: new Date().toISOString(),
      expectedDeliveryDate,
    };

    // Save order, clear cart, go to tracking page
    dispatch(placeOrder(newOrder));
    dispatch(clearCart());
    router.push(`/track-order?id=${orderId}`);
  };

  return (
    <Container maxWidth="lg" sx={{ py: 6 }}>
      <Typography variant="h3" sx={{ fontFamily: 'var(--font-poppins)', fontWeight: 800, mb: 4 }}>
        Secure Checkout
      </Typography>

      {error && <Alert severity="error" sx={{ mb: 3, borderRadius: 3 }}>{error}</Alert>}

      <form onSubmit={handlePlaceOrder}>
        <Grid container spacing={4}>
          {/* Shipping Address & Payment Form */}
          <Grid item xs={12} md={7.5}>
            {/* Shipping details */}
            <Card sx={{ p: 4, mb: 4, border: '1px solid #E2E8F0', borderRadius: 4 }}>
              <Typography variant="h6" sx={{ fontFamily: 'var(--font-poppins)', fontWeight: 700, mb: 3 }}>
                Shipping Address
              </Typography>
              <Grid container spacing={2}>
                <Grid item xs={12}>
                  <TextField
                    label="Full Name"
                    value={address.name}
                    onChange={(e) => handleInputChange('name', e.target.value)}
                    required
                    fullWidth
                    size="small"
                  />
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    label="Street Address"
                    value={address.street}
                    onChange={(e) => handleInputChange('street', e.target.value)}
                    required
                    fullWidth
                    size="small"
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    label="City"
                    value={address.city}
                    onChange={(e) => handleInputChange('city', e.target.value)}
                    required
                    fullWidth
                    size="small"
                  />
                </Grid>
                <Grid item xs={12} sm={3}>
                  <TextField
                    label="State"
                    value={address.state}
                    onChange={(e) => handleInputChange('state', e.target.value)}
                    required
                    fullWidth
                    size="small"
                  />
                </Grid>
                <Grid item xs={12} sm={3}>
                  <TextField
                    label="Zip Code"
                    value={address.zipCode}
                    onChange={(e) => handleInputChange('zipCode', e.target.value)}
                    required
                    fullWidth
                    size="small"
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    label="Phone Number"
                    value={address.phone}
                    onChange={(e) => handleInputChange('phone', e.target.value)}
                    required
                    fullWidth
                    size="small"
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    label="Email Address"
                    value={address.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    required
                    fullWidth
                    type="email"
                    size="small"
                  />
                </Grid>
              </Grid>
            </Card>

            {/* Payment Methods */}
            <Card sx={{ p: 4, border: '1px solid #E2E8F0', borderRadius: 4 }}>
              <Typography variant="h6" sx={{ fontFamily: 'var(--font-poppins)', fontWeight: 700, mb: 3 }}>
                Payment Method
              </Typography>
              <RadioGroup
                value={paymentMethod}
                onChange={(e) => setPaymentMethod(e.target.value as any)}
              >
                <Stack spacing={2}>
                  <Box
                    sx={{
                      p: 2,
                      border: '1px solid #E2E8F0',
                      borderRadius: 3,
                      display: 'flex',
                      alignItems: 'center',
                      bgcolor: paymentMethod === 'Credit Card' ? 'rgba(255, 122, 0, 0.03)' : '#FFF',
                      borderColor: paymentMethod === 'Credit Card' ? 'primary.main' : '#E2E8F0',
                    }}
                  >
                    <FormControlLabel
                      value="Credit Card"
                      control={<Radio />}
                      label={
                        <Stack direction="row" alignItems="center" spacing={1.5}>
                          <FiCreditCard size={18} />
                          <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>Credit Card</Typography>
                        </Stack>
                      }
                      sx={{ width: '100%', m: 0 }}
                    />
                  </Box>

                  <Box
                    sx={{
                      p: 2,
                      border: '1px solid #E2E8F0',
                      borderRadius: 3,
                      display: 'flex',
                      alignItems: 'center',
                      bgcolor: paymentMethod === 'UPI' ? 'rgba(255, 122, 0, 0.03)' : '#FFF',
                      borderColor: paymentMethod === 'UPI' ? 'primary.main' : '#E2E8F0',
                    }}
                  >
                    <FormControlLabel
                      value="UPI"
                      control={<Radio />}
                      label={
                        <Stack direction="row" alignItems="center" spacing={1.5}>
                          <FiSmartphone size={18} />
                          <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>Unified Payments Interface (UPI)</Typography>
                        </Stack>
                      }
                      sx={{ width: '100%', m: 0 }}
                    />
                  </Box>

                  <Box
                    sx={{
                      p: 2,
                      border: '1px solid #E2E8F0',
                      borderRadius: 3,
                      display: 'flex',
                      alignItems: 'center',
                      bgcolor: paymentMethod === 'Cash on Delivery' ? 'rgba(255, 122, 0, 0.03)' : '#FFF',
                      borderColor: paymentMethod === 'Cash on Delivery' ? 'primary.main' : '#E2E8F0',
                    }}
                  >
                    <FormControlLabel
                      value="Cash on Delivery"
                      control={<Radio />}
                      label={
                        <Stack direction="row" alignItems="center" spacing={1.5}>
                          <FiDollarSign size={18} />
                          <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>Cash on Delivery (COD)</Typography>
                        </Stack>
                      }
                      sx={{ width: '100%', m: 0 }}
                    />
                  </Box>
                </Stack>
              </RadioGroup>
            </Card>
          </Grid>

          {/* Right Side Order Summary */}
          <Grid item xs={12} md={4.5}>
            <Card sx={{ p: 3, border: '1px solid #E2E8F0', borderRadius: 4, position: 'sticky', top: 100 }}>
              <Typography variant="subtitle1" sx={{ fontFamily: 'var(--font-poppins)', fontWeight: 700, mb: 2.5 }}>
                Order Summary
              </Typography>

              {/* Items List */}
              <Stack spacing={2} sx={{ mb: 3, maxHeight: 220, overflowY: 'auto', pr: 1 }}>
                {items.map((item) => (
                  <Stack key={`${item.product.id}-${item.selectedColor}`} direction="row" spacing={2} alignItems="center">
                    <Avatar variant="rounded" src={item.product.images[0]} sx={{ width: 50, height: 50, borderRadius: 2, bgcolor: '#FEF3C7' }} />
                    <Box sx={{ flexGrow: 1 }}>
                      <Typography variant="body2" sx={{ fontWeight: 700, display: '-webkit-box', WebkitLineClamp: 1, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{item.product.name}</Typography>
                      <Typography variant="caption" sx={{ color: 'text.secondary' }}>Qty: {item.quantity}</Typography>
                    </Box>
                    <Typography variant="body2" sx={{ fontWeight: 700 }}>
                      ${(item.product.discountPrice * item.quantity)}
                    </Typography>
                  </Stack>
                ))}
              </Stack>

              <Divider sx={{ mb: 2.5 }} />

              {/* Pricing breakdown */}
              <Stack spacing={1.5} sx={{ mb: 3 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                  <Typography variant="body2" sx={{ color: 'text.secondary' }}>Subtotal</Typography>
                  <Typography variant="body2" sx={{ fontWeight: 600 }}>₹{subtotal}</Typography>
                </Box>
                {discount > 0 && (
                  <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                    <Typography variant="body2" sx={{ color: 'success.main', fontWeight: 600 }}>Discount Applied</Typography>
                    <Typography variant="body2" sx={{ color: 'success.main', fontWeight: 700 }}>-₹{discount}</Typography>
                  </Box>
                )}
                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                  <Typography variant="body2" sx={{ color: 'text.secondary' }}>Shipping Charge</Typography>
                  <Typography variant="body2" sx={{ fontWeight: 600 }}>
                    {shipping === 0 ? <span style={{ color: '#37B24D' }}>FREE</span> : `₹${shipping}`}
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                  <Typography variant="body2" sx={{ color: 'text.secondary' }}>Tax (8%)</Typography>
                  <Typography variant="body2" sx={{ fontWeight: 600 }}>₹{tax}</Typography>
                </Box>

                <Divider sx={{ my: 1 }} />

                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                  <Typography variant="subtitle1" sx={{ fontFamily: 'var(--font-poppins)', fontWeight: 800 }}>Grand Total</Typography>
                  <Typography variant="subtitle1" sx={{ fontFamily: 'var(--font-poppins)', fontWeight: 800, color: 'primary.main' }}>
                    ₹{grandTotal}
                  </Typography>
                </Box>
              </Stack>

              <Button
                variant="contained"
                color="primary"
                fullWidth
                size="large"
                type="submit"
                sx={{ color: '#FFF', py: 1.5 }}
              >
                Place Order (₹{grandTotal})
              </Button>
            </Card>
          </Grid>
        </Grid>
      </form>
    </Container>
  );
}
