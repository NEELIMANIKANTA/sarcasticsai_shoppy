// @ts-nocheck
'use client';

import React, { useState } from 'react';
import { Card, CardMedia, CardContent, Typography, Stack, Button, IconButton, Rating, Box, Chip, Dialog, Divider } from '@mui/material';
import Grid from '@mui/material/Grid';
import { FiHeart, FiEye, FiShoppingBag, FiCheck, FiPlus, FiMinus } from 'react-icons/fi';
import { Product } from '@/types';
import { useCart } from '@/hooks/useCart';
import { useWishlist } from '@/hooks/useWishlist';
import Link from 'next/link';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { items: cartItems, addToCart, incrementQty, decrementQty, removeFromCart } = useCart();
  const { toggleWishlist, isWishlisted } = useWishlist();

  // Local States
  const [quickViewOpen, setQuickViewOpen] = useState(false);
  const [isAdded, setIsAdded] = useState(false);
  const [activeImageIdx, setActiveImageIdx] = useState(0);

  const isFavorite = isWishlisted(product.id);
  const defaultColor = product.colors && product.colors.length > 0 ? product.colors[0] : '';
  const defaultSize = product.sizes && product.sizes.length > 0 ? product.sizes[0] : '';

  // Unified gradient from the logo: Yellow/Orange/Red combination
  const brandTheme = {
    main: '#FF7A00', // Brand Orange
    light: '#FFF7ED', // Very light orange background
    gradient: 'linear-gradient(135deg, #FFB000 0%, #FF7A00 50%, #E03131 100%)', // Playful Yellow-Orange-Red gradient
  };

  // Find if this product is already in the cart
  const existingCartItem = cartItems.find(
    (item) =>
      item.product.id === product.id &&
      item.selectedColor === defaultColor &&
      item.selectedSize === defaultSize
  );

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, 1, defaultColor, defaultSize);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
  };

  const handleIncrement = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (existingCartItem && existingCartItem.quantity < product.stock) {
      incrementQty(product.id, defaultColor, defaultSize);
    }
  };

  const handleDecrement = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (existingCartItem) {
      if (existingCartItem.quantity > 1) {
        decrementQty(product.id, defaultColor, defaultSize);
      } else {
        removeFromCart(product.id, defaultColor, defaultSize);
      }
    }
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-IN').format(price);
  };

  return (
    <>
      <Card
        sx={{
          position: 'relative',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          borderRadius: 2.5,
          overflow: 'hidden',
          bgcolor: '#FFFFFF',
          border: '1px solid #E2E8F0',
          borderTop: `4px solid ${brandTheme.main}`, // Accent top bar in brand orange
          boxShadow: '0 4px 20px rgba(0, 0, 0, 0.05)', // Standard soft card shadow
          transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
          cursor: 'pointer',
          '&:hover': {
            transform: 'translateY(-6px)',
            boxShadow: '0 16px 36px rgba(255, 122, 0, 0.15)', // Playful orange hover glow
            '& .hover-actions': { opacity: 1, transform: 'translateY(0)' },
            '& .card-image': { transform: 'scale(1.05)' },
          },
        }}
      >
        {/* Badges */}
        <Stack direction="row" spacing={0.8} sx={{ position: 'absolute', top: 14, left: 14, zIndex: 2 }}>
          {product.offerPercentage > 0 && (
            <Chip
              label={`${product.offerPercentage}% OFF`}
              size="small"
              sx={{ bgcolor: '#E03131', color: '#FFF', fontWeight: 700, borderRadius: 2, fontSize: 11, height: 24 }}
            />
          )}
          {product.isBestSeller && (
            <Chip
              label="Best Seller"
              size="small"
              sx={{ bgcolor: '#FF7A00', color: '#FFF', fontWeight: 700, borderRadius: 2, fontSize: 11, height: 24 }}
            />
          )}
          {product.isNewArrival && (
            <Chip
              label="New"
              size="small"
              sx={{ bgcolor: '#0CA678', color: '#FFF', fontWeight: 700, borderRadius: 2, fontSize: 11, height: 24 }}
            />
          )}
        </Stack>

        {/* Hover Quick Actions */}
        <Stack
          className="hover-actions"
          spacing={0.8}
          sx={{
            position: 'absolute',
            top: 14,
            right: 14,
            zIndex: 2,
            opacity: { xs: 1, md: 0 },
            transform: { xs: 'none', md: 'translateY(-10px)' },
            transition: 'all 0.25s ease-in-out',
          }}
        >
          <IconButton
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              toggleWishlist(product);
            }}
            size="small"
            sx={{
              bgcolor: 'rgba(255,255,255,0.9)',
              backdropFilter: 'blur(8px)',
              color: isFavorite ? '#E03131' : '#64748B',
              boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
              '&:hover': { bgcolor: '#FFF', color: '#E03131' },
            }}
          >
            <FiHeart size={16} fill={isFavorite ? '#E03131' : 'transparent'} />
          </IconButton>
          <IconButton
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              setQuickViewOpen(true);
            }}
            size="small"
            sx={{
              bgcolor: 'rgba(255,255,255,0.9)',
              backdropFilter: 'blur(8px)',
              color: '#64748B',
              boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
              '&:hover': { bgcolor: '#FFF', color: '#FF7A00' },
            }}
          >
            <FiEye size={16} />
          </IconButton>
        </Stack>

        {/* Product Image Link - display block to prevent collapsible heights */}
        <Link href={`/products/${product.id}`} passHref style={{ textDecoration: 'none', display: 'block', width: '100%' }}>
          <Box sx={{ width: '100%', height: 200, position: 'relative', overflow: 'hidden', bgcolor: '#F8FAFC' }}>
            <CardMedia
              className="card-image"
              component="img"
              image={product.images[0]}
              alt={product.name}
              sx={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                transition: 'transform 0.5s ease',
              }}
            />
          </Box>
        </Link>

        {/* Content with Aligned Positions */}
        <CardContent sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column', p: 2, pb: '16px !important' }}>
          {/* Category Label (Fixed Height) */}
          <Typography
            variant="caption"
            sx={{
              color: brandTheme.main,
              fontWeight: 800,
              textTransform: 'uppercase',
              letterSpacing: '0.08em',
              fontSize: 10,
              height: 16,
              mb: 0.5,
              display: 'block',
            }}
          >
            {product.category}
          </Typography>

          {/* Product Name (Fixed Height) */}
          <Link href={`/products/${product.id}`} passHref style={{ textDecoration: 'none', color: 'inherit', display: 'block' }}>
            <Typography
              variant="subtitle2"
              sx={{
                fontFamily: 'var(--font-poppins)',
                fontWeight: 700,
                lineHeight: 1.35,
                fontSize: '0.9rem',
                height: 40,
                overflow: 'hidden',
                display: '-webkit-box',
                WebkitLineClamp: 2,
                WebkitBoxOrient: 'vertical',
                mb: 0.8,
                color: '#1E293B',
                '&:hover': { color: brandTheme.main },
              }}
            >
              {product.name}
            </Typography>
          </Link>

          {/* Rating Row (Fixed Position & Height) */}
          <Stack direction="row" spacing={0.5} alignItems="center" sx={{ height: 20, mb: 1.2 }}>
            <Rating name="read-only" value={product.rating} precision={0.1} readOnly size="small" sx={{ fontSize: 16 }} />
            <Typography variant="caption" sx={{ color: '#94A3B8', fontWeight: 600, fontSize: 11 }}>
              ({product.reviewCount})
            </Typography>
          </Stack>

          {/* Price & Stock Row (Fixed Positions) */}
          <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ height: 28, mb: 1.5 }}>
            <Stack direction="row" alignItems="center" spacing={0.8}>
              <Typography sx={{ fontWeight: 800, fontSize: '1.05rem', color: '#1E293B', fontFamily: 'var(--font-poppins)' }}>
                ₹{formatPrice(product.discountPrice)}
              </Typography>
              {product.price > product.discountPrice && (
                <Typography variant="body2" sx={{ textDecoration: 'line-through', color: '#CBD5E1', fontSize: '0.78rem', fontWeight: 500 }}>
                  ₹{formatPrice(product.price)}
                </Typography>
              )}
            </Stack>
            <Typography
              variant="caption"
              sx={{
                color: product.stock > 5 ? '#0CA678' : product.stock > 0 ? '#E03131' : '#94A3B8',
                fontWeight: 700,
                fontSize: 10.5,
              }}
            >
              {product.stock > 5 ? 'In Stock' : product.stock > 0 ? `Only ${product.stock}!` : 'Out of Stock'}
            </Typography>
          </Stack>

          {/* Action Row - Toggles Add To Cart / Quantity selector */}
          <Box sx={{ mt: 'auto', height: 38 }}>
            {existingCartItem ? (
              /* Inline Quantity Controller replacing Add to Cart button (flexbox box style) */
              <Box
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  bgcolor: brandTheme.light, // Unified light orange background
                  border: `1.5px solid ${brandTheme.main}`, // Unified orange border
                  borderRadius: 2,
                  height: '100%',
                  width: '100%',
                  px: 0.5,
                }}
              >
                <IconButton
                  onClick={handleDecrement}
                  size="small"
                  sx={{
                    color: brandTheme.main,
                    flex: 1,
                    borderRadius: 2,
                    '&:hover': { bgcolor: '#FFEDD5' },
                  }}
                >
                  <FiMinus size={14} />
                </IconButton>
                <Typography
                  sx={{
                    fontWeight: 800,
                    fontSize: 14,
                    color: brandTheme.main,
                    fontFamily: 'var(--font-poppins)',
                    userSelect: 'none',
                    textAlign: 'center',
                    flex: 1,
                  }}
                >
                  {existingCartItem.quantity}
                </Typography>
                <IconButton
                  onClick={handleIncrement}
                  disabled={existingCartItem.quantity >= product.stock}
                  size="small"
                  sx={{
                    color: brandTheme.main,
                    flex: 1,
                    borderRadius: 2,
                    '&:hover': { bgcolor: '#FFEDD5' },
                    '&.Mui-disabled': { color: '#CBD5E1' },
                  }}
                >
                  <FiPlus size={14} />
                </IconButton>
              </Box>
            ) : (
              /* Add to Cart Button with beautiful Logo Gradient */
              <Button
                variant="contained"
                fullWidth
                disabled={product.stock === 0}
                onClick={handleAddToCart}
                startIcon={isAdded ? <FiCheck /> : <FiShoppingBag size={15} />}
                sx={{
                  background: isAdded ? 'linear-gradient(135deg, #10B981 0%, #059669 100%)' : brandTheme.gradient,
                  color: '#FFF',
                  height: '100%',
                  borderRadius: 2,
                  fontWeight: 700,
                  fontSize: 13,
                  textTransform: 'none',
                  boxShadow: 'none',
                  '&:hover': {
                    filter: 'brightness(0.95)',
                    boxShadow: 'none',
                  },
                }}
              >
                {isAdded ? 'Added!' : 'Add to Cart'}
              </Button>
            )}
          </Box>
        </CardContent>
      </Card>

      {/* Quick View Dialog Modal */}
      <Dialog
        open={quickViewOpen}
        onClose={() => setQuickViewOpen(false)}
        maxWidth="md"
        fullWidth
        PaperProps={{ sx: { borderRadius: 4, overflow: 'hidden' } }}
      >
        <Box sx={{ position: 'relative', p: { xs: 2, md: 4 } }}>
          <IconButton
            onClick={() => setQuickViewOpen(false)}
            sx={{ position: 'absolute', top: 12, right: 12, zIndex: 10 }}
          >
            <FiX size={20} />
          </IconButton>

          <Grid container spacing={4}>
            {/* Gallery */}
            <Grid item xs={12} md={6}>
              <Box sx={{ width: '100%', pt: '80%', position: 'relative', borderRadius: 3, overflow: 'hidden', bgcolor: '#F8FAFC', mb: 2 }}>
                <img
                  src={product.images[activeImageIdx]}
                  alt={product.name}
                  style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </Box>
              <Stack direction="row" spacing={1}>
                {product.images.map((img, idx) => (
                  <Box
                    key={idx}
                    onClick={() => setActiveImageIdx(idx)}
                    sx={{
                      width: 60,
                      height: 60,
                      borderRadius: 2,
                      overflow: 'hidden',
                      cursor: 'pointer',
                      border: activeImageIdx === idx ? '2px solid #FF7A00' : '2px solid transparent',
                    }}
                  >
                    <img src={img} alt="thumbnail" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  </Box>
                ))}
              </Stack>
            </Grid>

            {/* Content Details */}
            <Grid item xs={12} md={6} sx={{ display: 'flex', flexDirection: 'column' }}>
              <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 600, textTransform: 'uppercase' }}>
                {product.category}
              </Typography>
              <Typography variant="h5" sx={{ fontFamily: 'var(--font-poppins)', fontWeight: 800, mt: 1, mb: 1 }}>
                {product.name}
              </Typography>

              <Stack direction="row" spacing={1.5} alignItems="center" sx={{ mb: 2 }}>
                <Rating value={product.rating} precision={0.1} readOnly size="small" />
                <Typography variant="body2" sx={{ color: 'text.secondary', fontWeight: 600 }}>
                  ({product.reviewCount} reviews)
                </Typography>
              </Stack>

              <Stack direction="row" spacing={1.5} alignItems="baseline" sx={{ mb: 2.5 }}>
                <Typography variant="h4" sx={{ fontWeight: 800, color: 'primary.main' }}>
                  ₹{formatPrice(product.discountPrice)}
                </Typography>
                {product.price > product.discountPrice && (
                  <Typography variant="body1" sx={{ textDecoration: 'line-through', color: 'text.secondary' }}>
                    ₹{formatPrice(product.price)}
                  </Typography>
                )}
                {product.offerPercentage > 0 && (
                  <Chip label={`${product.offerPercentage}% OFF`} size="small" sx={{ bgcolor: '#FFF7ED', color: '#FF7A00', fontWeight: 700 }} />
                )}
              </Stack>

              <Typography variant="body2" sx={{ color: 'text.secondary', mb: 3, lineHeight: 1.6 }}>
                {product.description}
              </Typography>

              <Divider sx={{ mb: 2 }} />

              {/* Specs info */}
              <Stack spacing={1} sx={{ mb: 3 }}>
                <Typography variant="body2"><strong>Age:</strong> {product.ageGroup}</Typography>
                <Typography variant="body2"><strong>Brand:</strong> {product.brand}</Typography>
                <Typography variant="body2"><strong>Gender:</strong> {product.gender}</Typography>
              </Stack>

              <Box sx={{ mt: 'auto' }}>
                <Button
                  variant="contained"
                  fullWidth
                  disabled={product.stock === 0}
                  onClick={handleAddToCart}
                  startIcon={isAdded ? <FiCheck /> : <FiShoppingBag />}
                  sx={{
                    background: isAdded ? 'linear-gradient(135deg, #10B981 0%, #059669 100%)' : brandTheme.gradient,
                    color: '#FFF',
                    py: 1.5,
                    fontSize: 16,
                    borderRadius: 3,
                  }}
                >
                  {isAdded ? 'Added to Cart!' : `Add to Cart — ₹${formatPrice(product.discountPrice)}`}
                </Button>
                <Button
                  variant="text"
                  color="inherit"
                  fullWidth
                  onClick={() => {
                    setQuickViewOpen(false);
                  }}
                  component={Link}
                  href={`/products/${product.id}`}
                  sx={{ mt: 1.5, fontWeight: 600 }}
                >
                  View Full Product Details
                </Button>
              </Box>
            </Grid>
          </Grid>
        </Box>
      </Dialog>
    </>
  );
}

// Custom Close icon
function FiX({ size }: { size: number }) {
  return (
    <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" height={size} width={size} xmlns="http://www.w3.org/2000/svg">
      <line x1="18" y1="6" x2="6" y2="18"></line>
      <line x1="6" y1="6" x2="18" y2="18"></line>
    </svg>
  );
}
