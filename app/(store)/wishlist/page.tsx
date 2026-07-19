// @ts-nocheck
'use client';

import React, { useState } from 'react';
import { Container, Typography, Box, Button, Card, CardMedia, CardContent, IconButton, Alert, Stack } from '@mui/material';
import Grid from '@mui/material/Grid';
import { FiTrash2, FiShoppingBag, FiShare2, FiHeart } from 'react-icons/fi';
import { useWishlist } from '@/hooks/useWishlist';
import { useCart } from '@/hooks/useCart';
import Link from 'next/link';
import { Product } from '@/types';

export default function WishlistPage() {
  const { items, removeFromWishlist, clearWishlist } = useWishlist();
  const { addToCart } = useCart();
  const [shareAlert, setShareAlert] = useState(false);

  const handleMoveToCart = (product: Product) => {
    // Add to cart
    addToCart(product, 1, product.colors[0], product.sizes[0]);
    // Remove from wishlist
    removeFromWishlist(product.id);
  };

  const handleShareWishlist = () => {
    navigator.clipboard.writeText(`${window.location.origin}/wishlist?shared=true`);
    setShareAlert(true);
    setTimeout(() => setShareAlert(false), 3000);
  };

  return (
    <Container maxWidth="lg" sx={{ py: 6 }}>
      <Stack direction={{ xs: 'column', sm: 'row' }} justifyContent="space-between" alignItems={{ xs: 'flex-start', sm: 'center' }} spacing={2} sx={{ mb: 4 }}>
        <Typography variant="h3" sx={{ fontFamily: 'var(--font-poppins)', fontWeight: 800 }}>
          Your Toy Wishlist
        </Typography>
        {items.length > 0 && (
          <Stack direction="row" spacing={1.5}>
            <Button variant="outlined" color="primary" startIcon={<FiShare2 />} onClick={handleShareWishlist}>
              Share Wishlist
            </Button>
            <Button variant="text" color="error" onClick={clearWishlist}>
              Clear Wishlist
            </Button>
          </Stack>
        )}
      </Stack>

      {shareAlert && (
        <Alert severity="success" sx={{ mb: 3, borderRadius: 3 }}>
          Wishlist share link copied! Let your relatives know exactly what to buy.
        </Alert>
      )}

      {items.length === 0 ? (
        <Card sx={{ p: 6, textAlign: 'center', border: '1px dashed #E2E8F0', borderRadius: 5 }}>
          <Typography variant="h2" sx={{ mb: 2 }}>💖</Typography>
          <Typography variant="h5" sx={{ fontFamily: 'var(--font-poppins)', fontWeight: 700, mb: 1.5 }}>
            Your Wishlist is Empty
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary', mb: 4, maxWidth: 450, mx: 'auto' }}>
            "No toys saved yet. Remember: saving a toy does not mean you bought it. But it represents hope. Let's add some!"
          </Typography>
          <Link href="/products" passHref style={{ textDecoration: 'none' }}>
            <Button variant="contained" color="primary" size="large" startIcon={<FiShoppingBag />} sx={{ color: '#FFF' }}>
              Find Toys
            </Button>
          </Link>
        </Card>
      ) : (
        <Grid container spacing={3}>
          {items.map((product) => (
            <Grid item xs={12} sm={6} md={3} key={product.id}>
              <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column', position: 'relative' }}>
                {/* Thumbnail */}
                <Box sx={{ position: 'relative', pt: '100%', bgcolor: '#FEF3C7' }}>
                  <CardMedia
                    component="img"
                    image={product.images[0]}
                    alt={product.name}
                    style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                  <IconButton
                    onClick={() => removeFromWishlist(product.id)}
                    sx={{ position: 'absolute', top: 12, right: 12, bgcolor: '#FFF', color: 'error.main', '&:hover': { bgcolor: '#FEF2F2' } }}
                  >
                    <FiTrash2 size={16} />
                  </IconButton>
                </Box>

                {/* Details */}
                <CardContent sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column', p: 2 }}>
                  <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 600, mb: 0.5 }}>
                    {product.category}
                  </Typography>
                  <Typography variant="subtitle2" sx={{ fontFamily: 'var(--font-poppins)', fontWeight: 700, mb: 1, height: 36, overflow: 'hidden' }}>
                    {product.name}
                  </Typography>
                  <Typography sx={{ fontWeight: 800, color: 'primary.main', mb: 2 }}>
                    ₹{product.discountPrice}
                  </Typography>

                  <Button
                    variant="contained"
                    color="primary"
                    fullWidth
                    onClick={() => handleMoveToCart(product)}
                    startIcon={<FiShoppingBag />}
                    sx={{ color: '#FFF', mt: 'auto' }}
                  >
                    Move to Cart
                  </Button>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}
    </Container>
  );
}
