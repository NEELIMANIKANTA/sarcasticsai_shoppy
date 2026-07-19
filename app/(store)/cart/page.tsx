// @ts-nocheck
'use client';

import React, { useState } from 'react';
import {
  Container,
  Typography,
  Grid,
  Box,
  Button,
  TextField,
  Divider,
  Stack,
  IconButton,
  Avatar,
  Card,
  CardContent,
  Alert,
} from '@mui/material';
import { FiTrash2, FiPlus, FiMinus, FiShoppingBag, FiArrowRight, FiArrowLeft, FiPercent } from 'react-icons/fi';
import Link from 'next/link';
import { useCart } from '@/hooks/useCart';
import { mockCoupons } from '@/services/mockData';
import { useSelector } from 'react-redux';
import { RootState } from '@/store';

export default function CartPage() {
  const {
    items,
    coupon,
    subtotal,
    discount,
    shipping,
    tax,
    grandTotal,
    incrementQty,
    decrementQty,
    removeFromCart,
    applyCoupon,
    clearCart,
  } = useCart();

  // Coupon Form State
  const { coupons } = useSelector((state: RootState) => state.admin);
  const couponsList = coupons && coupons.length > 0 ? coupons : mockCoupons;
  const cleanCouponsList = couponsList.map((c) => {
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

  const [couponCode, setCouponCode] = useState(coupon ? coupon.code : '');
  const [couponError, setCouponError] = useState<string | null>(null);
  const [couponSuccess, setCouponSuccess] = useState<string | null>(coupon ? 'Coupon is currently applied!' : null);

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    setCouponError(null);
    setCouponSuccess(null);

    if (!couponCode.trim()) return;

    const found = cleanCouponsList.find((c) => c.code.toUpperCase() === couponCode.trim().toUpperCase());

    if (!found) {
      setCouponError('Invalid coupon code. Nice try, though.');
      applyCoupon(null);
      return;
    }

    if (subtotal < found.minPurchase) {
      setCouponError(`Min purchase of ₹${new Intl.NumberFormat('en-IN').format(found.minPurchase)} required. Add more toys!`);
      applyCoupon(null);
      return;
    }

    applyCoupon(found);
    setCouponSuccess(`Success! "${found.code}" applied: ${found.description}`);
  };

  const handleRemoveCoupon = () => {
    applyCoupon(null);
    setCouponCode('');
    setCouponSuccess(null);
    setCouponError(null);
  };

  return (
    <Container maxWidth="lg" sx={{ py: 6 }}>
      <Typography variant="h3" sx={{ fontFamily: 'var(--font-poppins)', fontWeight: 800, mb: 4 }}>
        Your Shopping Bag
      </Typography>

      {items.length === 0 ? (
        <Card sx={{ p: 6, textAlign: 'center', border: '1px dashed #E2E8F0', borderRadius: 5 }}>
          <Typography variant="h2" sx={{ mb: 2 }}>🛒</Typography>
          <Typography variant="h5" sx={{ fontFamily: 'var(--font-poppins)', fontWeight: 700, mb: 1.5 }}>
            Your Toy Bag is Empty!
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary', mb: 4, maxWidth: 450, mx: 'auto' }}>
            "You haven't added any sarcastic toys yet. Your child might actually have to read a book. Let's fix that!"
          </Typography>
          <Link href="/products" passHref style={{ textDecoration: 'none' }}>
            <Button variant="contained" color="primary" size="large" startIcon={<FiShoppingBag />} sx={{ color: '#FFF' }}>
              Explore Toys Catalog
            </Button>
          </Link>
        </Card>
      ) : (
        <Grid container spacing={4}>
          {/* Cart Items List */}
          <Grid item xs={12} md={8}>
            <Stack spacing={2} sx={{ mb: 3 }}>
              {items.map((item) => (
                <Card
                  key={`${item.product.id}-${item.selectedColor}-${item.selectedSize}`}
                  sx={{ p: 2.5, border: '1px solid #E2E8F0', borderRadius: 4 }}
                >
                  <Grid container spacing={2} alignItems="center">
                    {/* Item Image */}
                    <Grid item xs={3} sm={2}>
                      <Avatar
                        variant="rounded"
                        src={item.product.images[0]}
                        sx={{ width: { xs: 60, sm: 80 }, height: { xs: 60, sm: 80 }, borderRadius: 3, bgcolor: '#FEF3C7' }}
                      />
                    </Grid>

                    {/* Item Info */}
                    <Grid item xs={9} sm={5}>
                      <Typography variant="subtitle1" sx={{ fontFamily: 'var(--font-poppins)', fontWeight: 700 }}>
                        {item.product.name}
                      </Typography>
                      <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block', mt: 0.5 }}>
                        {item.selectedColor && `Color: ${item.selectedColor}`}
                        {item.selectedColor && item.selectedSize && ' | '}
                        {item.selectedSize && `Size: ${item.selectedSize}`}
                      </Typography>
                      <Typography variant="body2" sx={{ fontWeight: 700, color: 'primary.main', display: { xs: 'block', sm: 'none' }, mt: 1 }}>
                        ${item.product.discountPrice} each
                      </Typography>
                    </Grid>

                    {/* Quantity Controls */}
                    <Grid item xs={6} sm={3}>
                      <Stack direction="row" alignItems="center" sx={{ border: '1px solid #E2E8F0', borderRadius: 4, width: 110, px: 0.5, bgcolor: '#F8FAFC' }}>
                        <IconButton
                          size="small"
                          onClick={() => decrementQty(item.product.id, item.selectedColor, item.selectedSize)}
                          disabled={item.quantity <= 1}
                        >
                          <FiMinus size={12} />
                        </IconButton>
                        <Typography sx={{ flexGrow: 1, textAlign: 'center', fontWeight: 700, fontSize: 14 }}>
                          {item.quantity}
                        </Typography>
                        <IconButton
                          size="small"
                          onClick={() => incrementQty(item.product.id, item.selectedColor, item.selectedSize)}
                        >
                          <FiPlus size={12} />
                        </IconButton>
                      </Stack>
                    </Grid>

                    {/* Total Price & Delete */}
                    <Grid item xs={6} sm={2} sx={{ textAlign: 'right' }}>
                      <Stack direction="row" justifyContent="flex-end" alignItems="center" spacing={1.5}>
                        <Box sx={{ textAlign: 'right' }}>
                          <Typography sx={{ fontWeight: 800, fontSize: '1.1rem' }}>
                            ${(item.product.discountPrice * item.quantity)}
                          </Typography>
                          <Typography variant="caption" sx={{ color: 'text.secondary', display: { xs: 'none', sm: 'block' } }}>
                            ${item.product.discountPrice} each
                          </Typography>
                        </Box>
                        <IconButton
                          color="error"
                          onClick={() => removeFromCart(item.product.id, item.selectedColor, item.selectedSize)}
                        >
                          <FiTrash2 size={18} />
                        </IconButton>
                      </Stack>
                    </Grid>
                  </Grid>
                </Card>
              ))}
            </Stack>

            {/* Actions: Continue Shopping & Clear Cart */}
            <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 4 }}>
              <Link href="/products" passHref style={{ textDecoration: 'none' }}>
                <Button variant="text" color="primary" startIcon={<FiArrowLeft />} sx={{ fontWeight: 700 }}>
                  Continue Shopping
                </Button>
              </Link>
              <Button variant="outlined" color="error" onClick={clearCart} sx={{ borderRadius: 3 }}>
                Clear All Cart Bag
              </Button>
            </Stack>
          </Grid>

          {/* Pricing & Billing Summary Card */}
          <Grid item xs={12} md={4}>
            <Stack spacing={3}>
              {/* Coupon Apply Form */}
              <Card sx={{ p: 3, border: '1px solid #E2E8F0', borderRadius: 4 }}>
                <Typography variant="subtitle1" sx={{ fontFamily: 'var(--font-poppins)', fontWeight: 700, mb: 2, display: 'flex', alignItems: 'center', gap: 1 }}>
                  <FiPercent color="#FFD54A" /> Apply Coupon
                </Typography>
                <form onSubmit={handleApplyCoupon}>
                  <Stack spacing={1.5}>
                    <Stack direction="row" spacing={1}>
                      <TextField
                        placeholder="e.g. SARCASTIC25"
                        size="small"
                        value={couponCode}
                        onChange={(e) => setCouponCode(e.target.value.toUpperCase())}
                        disabled={Boolean(coupon)}
                        fullWidth
                        sx={{ bgcolor: '#F8FAFC' }}
                      />
                      {coupon ? (
                        <Button variant="outlined" color="error" onClick={handleRemoveCoupon} sx={{ borderRadius: 3 }}>
                          Remove
                        </Button>
                      ) : (
                        <Button variant="contained" color="primary" type="submit" sx={{ color: '#FFF', borderRadius: 3 }}>
                          Apply
                        </Button>
                      )}
                    </Stack>
                    {couponError && <Typography variant="caption" color="error" sx={{ fontWeight: 600 }}>{couponError}</Typography>}
                    {couponSuccess && <Typography variant="caption" color="success.main" sx={{ fontWeight: 600 }}>{couponSuccess}</Typography>}
                  </Stack>
                </form>
              </Card>

              {/* Bill Summary */}
              <Card sx={{ p: 3, border: '1px solid #E2E8F0', borderRadius: 4, bgcolor: '#FFF' }}>
                <Typography variant="subtitle1" sx={{ fontFamily: 'var(--font-poppins)', fontWeight: 700, mb: 2.5 }}>
                  Billing Details
                </Typography>

                <Stack spacing={2}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                    <Typography variant="body2" sx={{ color: 'text.secondary' }}>Cart Subtotal</Typography>
                    <Typography variant="body2" sx={{ fontWeight: 700 }}>₹{subtotal}</Typography>
                  </Box>

                  {discount > 0 && (
                    <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                      <Typography variant="body2" sx={{ color: 'success.main', fontWeight: 600 }}>Coupon Discount</Typography>
                      <Typography variant="body2" sx={{ color: 'success.main', fontWeight: 700 }}>-₹{discount}</Typography>
                    </Box>
                  )}

                  <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                    <Typography variant="body2" sx={{ color: 'text.secondary' }}>Shipping Fee</Typography>
                    <Typography variant="body2" sx={{ fontWeight: 700 }}>
                      {shipping === 0 ? <span style={{ color: '#37B24D' }}>FREE</span> : `₹${shipping}`}
                    </Typography>
                  </Box>

                  <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                    <Typography variant="body2" sx={{ color: 'text.secondary' }}>Estimated Tax (8%)</Typography>
                    <Typography variant="body2" sx={{ fontWeight: 700 }}>₹{tax}</Typography>
                  </Box>

                  <Divider />

                  <Box sx={{ display: 'flex', justifyContent: 'space-between', pt: 1 }}>
                    <Typography variant="subtitle1" sx={{ fontFamily: 'var(--font-poppins)', fontWeight: 800 }}>Grand Total</Typography>
                    <Typography variant="subtitle1" sx={{ fontFamily: 'var(--font-poppins)', fontWeight: 800, color: 'primary.main' }}>
                      ₹{grandTotal}
                    </Typography>
                  </Box>

                  {subtotal <= 1500 && (
                    <Alert severity="warning" sx={{ borderRadius: 3, py: 0.5, px: 1.5, '& .MuiAlert-message': { fontSize: 11 } }}>
                      Add <strong>₹{(1500 - subtotal)}</strong> more to unlock <strong>FREE SHIPPING</strong>!
                    </Alert>
                  )}

                  <Link href="/checkout" passHref style={{ textDecoration: 'none' }}>
                    <Button variant="contained" color="primary" fullWidth size="large" endIcon={<FiArrowRight />} sx={{ color: '#FFF', py: 1.5, mt: 1 }}>
                      Proceed to Checkout
                    </Button>
                  </Link>
                </Stack>
              </Card>
            </Stack>
          </Grid>
        </Grid>
      )}
    </Container>
  );
}
