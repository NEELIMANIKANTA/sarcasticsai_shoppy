// @ts-nocheck
'use client';

import React from 'react';
import { Drawer, Box, Typography, IconButton, Button, List, ListItem, ListItemText, ListItemAvatar, Avatar, Divider, Stack } from '@mui/material';
import { FiX, FiPlus, FiMinus, FiTrash2, FiShoppingBag, FiArrowRight } from 'react-icons/fi';
import { useCart } from '@/hooks/useCart';
import Link from 'next/link';

interface CartDrawerProps {
  open: boolean;
  onClose: () => void;
}

export default function CartDrawer({ open, onClose }: CartDrawerProps) {
  const { items, subtotal, incrementQty, decrementQty, removeFromCart } = useCart();

  return (
    <Drawer anchor="right" open={open} onClose={onClose} PaperProps={{ sx: { width: { xs: '100%', sm: 400 }, borderRadius: { xs: 0, sm: '20px 0 0 20px' } } }}>
      <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column', bgcolor: '#F8FAFC' }}>
        {/* Header */}
        <Box sx={{ p: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center', bgcolor: '#FFF', borderBottom: '1px solid #E2E8F0' }}>
          <Stack direction="row" spacing={1.5} alignItems="center">
            <FiShoppingBag size={22} color="#FF7A00" />
            <Typography variant="h6" sx={{ fontFamily: 'var(--font-poppins)', fontWeight: 600 }}>
              Your Toy Bag ({items.reduce((acc, curr) => acc + curr.quantity, 0)})
            </Typography>
          </Stack>
          <IconButton onClick={onClose} size="small">
            <FiX size={20} />
          </IconButton>
        </Box>

        {/* Cart Items List */}
        <Box sx={{ flex: 1, overflowY: 'auto', p: 2 }}>
          {items.length === 0 ? (
            <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', gap: 2 }}>
              <Typography variant="h5" sx={{ fontSize: 60 }}>🧸</Typography>
              <Typography variant="h6" sx={{ fontFamily: 'var(--font-poppins)', fontWeight: 600, color: 'text.secondary' }}>
                Your cart is empty!
              </Typography>
              <Typography variant="body2" sx={{ color: 'text.secondary', textAlign: 'center', px: 3 }}>
                "An empty cart is a sad cart. Put some smiles in here!"
              </Typography>
              <Button variant="contained" color="primary" onClick={onClose} sx={{ mt: 2 }}>
                Start Shopping
              </Button>
            </Box>
          ) : (
            <List disablePadding>
              {items.map((item) => (
                <ListItem
                  key={`${item.product.id}-${item.selectedColor}-${item.selectedSize}`}
                  sx={{
                    bgcolor: '#FFF',
                    borderRadius: 3,
                    mb: 1.5,
                    p: 1.5,
                    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.02)',
                    border: '1px solid #F1F5F9',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'stretch'
                  }}
                >
                  <Box sx={{ display: 'flex', width: '100%', gap: 1.5 }}>
                    <ListItemAvatar sx={{ minWidth: 60 }}>
                      <Avatar
                        variant="rounded"
                        src={item.product.images[0]}
                        sx={{ width: 60, height: 60, borderRadius: 2, bgcolor: '#FEF3C7' }}
                      />
                    </ListItemAvatar>
                    <ListItemText
                      primary={
                        <Typography variant="subtitle2" sx={{ fontFamily: 'var(--font-poppins)', fontWeight: 600, color: 'text.primary', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                          {item.product.name}
                        </Typography>
                      }
                      secondary={
                        <Typography variant="caption" sx={{ color: 'text.secondary', mt: 0.5, display: 'block' }}>
                          {item.selectedColor && `Color: ${item.selectedColor}`}
                          {item.selectedColor && item.selectedSize && ' | '}
                          {item.selectedSize && `Size: ${item.selectedSize}`}
                        </Typography>
                      }
                    />
                    <IconButton
                      onClick={() => removeFromCart(item.product.id, item.selectedColor, item.selectedSize)}
                      size="small"
                      color="error"
                      sx={{ alignSelf: 'flex-start' }}
                    >
                      <FiTrash2 size={16} />
                    </IconButton>
                  </Box>

                  <Divider sx={{ my: 1 }} />

                  {/* Quantity Controls & Price */}
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%' }}>
                    <Stack direction="row" alignItems="center" sx={{ border: '1px solid #E2E8F0', borderRadius: 4, px: 0.5, bgcolor: '#F8FAFC' }}>
                      <IconButton
                        size="small"
                        onClick={() => decrementQty(item.product.id, item.selectedColor, item.selectedSize)}
                        disabled={item.quantity <= 1}
                      >
                        <FiMinus size={12} />
                      </IconButton>
                      <Typography sx={{ px: 1.5, fontWeight: 600, fontSize: 14 }}>
                        {item.quantity}
                      </Typography>
                      <IconButton
                        size="small"
                        onClick={() => incrementQty(item.product.id, item.selectedColor, item.selectedSize)}
                      >
                        <FiPlus size={12} />
                      </IconButton>
                    </Stack>

                    <Typography sx={{ fontWeight: 700, color: 'primary.main', fontSize: 15 }}>
                      ₹{(item.product.discountPrice * item.quantity)}
                    </Typography>
                  </Box>
                </ListItem>
              ))}
            </List>
          )}
        </Box>

        {/* Footer Billing Summary */}
        {items.length > 0 && (
          <Box sx={{ p: 2.5, bgcolor: '#FFF', borderTop: '1px solid #E2E8F0', boxShadow: '0 -8px 20px rgba(0,0,0,0.03)' }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
              <Typography sx={{ color: 'text.secondary', fontWeight: 500 }}>Subtotal</Typography>
              <Typography sx={{ fontWeight: 700, color: 'text.primary' }}>₹{subtotal}</Typography>
            </Box>
            <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block', mb: 2, textAlign: 'center' }}>
              Shipping and taxes calculated at checkout.
            </Typography>
            <Stack spacing={1.5}>
              <Link href="/cart" passHref style={{ textDecoration: 'none' }} onClick={onClose}>
                <Button variant="outlined" color="primary" fullWidth sx={{ py: 1.2 }}>
                  View Full Cart
                </Button>
              </Link>
              <Link href="/checkout" passHref style={{ textDecoration: 'none' }} onClick={onClose}>
                <Button variant="contained" color="primary" fullWidth endIcon={<FiArrowRight />} sx={{ py: 1.2, color: '#FFF' }}>
                  Proceed to Checkout
                </Button>
              </Link>
            </Stack>
          </Box>
        )}
      </Box>
    </Drawer>
  );
}
