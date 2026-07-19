// @ts-nocheck
'use client';

import React, { useState, useMemo } from 'react';
import { useParams, useRouter } from 'next/navigation';
import {
  Container,
  Typography,
  Stack,
  Rating,
  Box,
  Button,
  IconButton,
  Divider,
  Tab,
  Tabs,
  TextField,
  Card,
  CardContent,
  Avatar,
  Chip,
  Alert,
  Breadcrumbs,
} from '@mui/material';
import Grid from '@mui/material/Grid';
import {
  FiHeart,
  FiShoppingBag,
  FiTruck,
  FiRefreshCw,
  FiShare2,
  FiCheck,
  FiPlus,
  FiMinus,
  FiGift,
} from 'react-icons/fi';
import Link from 'next/link';
import { useCart } from '@/hooks/useCart';
import { useWishlist } from '@/hooks/useWishlist';
import { mockProducts, mockReviews } from '@/services/mockData';
import ProductCard from '@/components/products/ProductCard';

export default function ProductDetailsPage() {
  const { id } = useParams();
  const router = useRouter();
  const { addToCart } = useCart();
  const { toggleWishlist, isWishlisted } = useWishlist();

  // Find Product
  const product = useMemo(() => {
    return mockProducts.find((p) => p.id === id) || mockProducts[0];
  }, [id]);

  // States
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [selectedColor, setSelectedColor] = useState(product.colors[0] || '');
  const [selectedSize, setSelectedSize] = useState(product.sizes[0] || '');
  const [activeTab, setActiveTab] = useState(0);
  const [isAdded, setIsAdded] = useState(false);
  const [reviewName, setReviewName] = useState('');
  const [reviewText, setReviewText] = useState('');
  const [reviewRating, setReviewRating] = useState<number | null>(5);
  const [addedReviews, setAddedReviews] = useState<typeof mockReviews>([]);
  const [showShareAlert, setShowShareAlert] = useState(false);

  const isFavorite = isWishlisted(product.id);

  // Filter Reviews
  const productReviews = useMemo(() => {
    const list = mockReviews.filter((r) => r.productId === product.id);
    return [...list, ...addedReviews.filter((r) => r.productId === product.id)];
  }, [product.id, addedReviews]);

  // Similar products
  const similarProducts = useMemo(() => {
    return mockProducts.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 3);
  }, [product]);

  // Combo Deal Product
  const comboProduct = useMemo(() => {
    return mockProducts.find((p) => p.id !== product.id) || mockProducts[1];
  }, [product.id]);

  const handleAddToCart = () => {
    addToCart(product, quantity, selectedColor, selectedSize);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2500);
  };

  const handleBuyNow = () => {
    addToCart(product, quantity, selectedColor, selectedSize);
    router.push('/checkout');
  };

  const handleAddCombo = () => {
    // Add current and combo product
    addToCart(product, 1, selectedColor, selectedSize);
    addToCart(comboProduct, 1, comboProduct.colors[0], comboProduct.sizes[0]);
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (reviewName.trim() && reviewText.trim()) {
      const newReview = {
        id: `r-new-${Date.now()}`,
        productId: product.id,
        userName: reviewName,
        rating: reviewRating || 5,
        comment: reviewText,
        date: new Date().toISOString().split('T')[0]
      };
      setAddedReviews([newReview, ...addedReviews]);
      setReviewName('');
      setReviewText('');
      setReviewRating(5);
    }
  };

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setShowShareAlert(true);
    setTimeout(() => setShowShareAlert(false), 3000);
  };

  return (
    <Container maxWidth="lg" sx={{ py: 6 }}>
      {/* Breadcrumbs */}
      <Breadcrumbs aria-label="breadcrumb" sx={{ mb: 4 }}>
        <Link href="/" style={{ textDecoration: 'none', color: 'inherit' }}>Home</Link>
        <Link href="/products" style={{ textDecoration: 'none', color: 'inherit' }}>Toys</Link>
        <Typography color="text.primary" sx={{ fontWeight: 600 }}>{product.name}</Typography>
      </Breadcrumbs>

      {/* Share Alert */}
      {showShareAlert && (
        <Alert severity="success" sx={{ mb: 3, borderRadius: 3 }}>
          Product link copied to clipboard! Share the sarcasm with friends.
        </Alert>
      )}

      {/* Main Details Grid */}
      <Grid container spacing={6} sx={{ mb: 8 }}>
        {/* Left Side Gallery */}
        <Grid item xs={12} md={6}>
          <Box sx={{ border: '1px solid #E2E8F0', borderRadius: 4, overflow: 'hidden', mb: 2, bgcolor: '#FEF3C7', position: 'relative', pt: '100%' }}>
            <img
              src={product.images[activeImageIdx]}
              alt={product.name}
              style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.3s' }}
            />
          </Box>
          <Stack direction="row" spacing={1.5}>
            {product.images.map((img, idx) => (
              <Box
                key={idx}
                onClick={() => setActiveImageIdx(idx)}
                sx={{
                  width: 80,
                  height: 80,
                  borderRadius: 3,
                  overflow: 'hidden',
                  cursor: 'pointer',
                  border: activeImageIdx === idx ? '3px solid #FF7A00' : '3px solid transparent',
                  bgcolor: '#F8FAFC'
                }}
              >
                <img src={img} alt="thumbnail" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </Box>
            ))}
          </Stack>
        </Grid>

        {/* Right Side Content Info */}
        <Grid item xs={12} md={6} sx={{ display: 'flex', flexDirection: 'column' }}>
          <Box sx={{ mb: 3 }}>
            <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 700, textTransform: 'uppercase', tracking: '0.05em' }}>
              {product.category}
            </Typography>
            <Typography variant="h3" sx={{ fontFamily: 'var(--font-poppins)', fontWeight: 800, mt: 1, mb: 1.5, lineHeight: 1.2 }}>
              {product.name}
            </Typography>
            <Stack direction="row" spacing={2} alignItems="center">
              <Rating value={product.rating} precision={0.1} readOnly size="small" />
              <Typography variant="body2" sx={{ color: 'text.secondary', fontWeight: 600 }}>
                {productReviews.length} Customer Reviews
              </Typography>
            </Stack>
          </Box>

          {/* Price Card */}
          <Card sx={{ bgcolor: 'rgba(255, 122, 0, 0.04)', border: 'none', borderRadius: 4, p: 3, mb: 3.5 }}>
            <Stack direction="row" alignItems="baseline" spacing={2}>
              <Typography variant="h3" sx={{ fontWeight: 800, color: 'primary.main' }}>
                ${product.discountPrice}
              </Typography>
              {product.price > product.discountPrice && (
                <Typography variant="h6" sx={{ textDecoration: 'line-through', color: 'text.secondary' }}>
                  ${product.price}
                </Typography>
              )}
              {product.offerPercentage > 0 && (
                <Chip label={`${product.offerPercentage}% OFF`} size="small" sx={{ bgcolor: '#FF7A00', color: '#FFF', fontWeight: 700, borderRadius: 2 }} />
              )}
            </Stack>
            <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block', mt: 1, fontWeight: 500 }}>
              *Price includes VAT/GST. Sarcasm is provided absolutely free of charge.
            </Typography>
          </Card>

          <Typography variant="body1" sx={{ color: 'text.secondary', lineHeight: 1.7, mb: 4 }}>
            {product.description}
          </Typography>

          {/* Color & Size Selectors */}
          <Stack spacing={3} sx={{ mb: 4 }}>
            {product.colors.length > 0 && (
              <Box>
                <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1 }}>Selected Color: {selectedColor}</Typography>
                <Stack direction="row" spacing={1.5}>
                  {product.colors.map((c) => (
                    <Button
                      key={c}
                      variant={selectedColor === c ? 'contained' : 'outlined'}
                      size="small"
                      onClick={() => setSelectedColor(c)}
                      sx={{ borderRadius: 3, color: selectedColor === c ? '#FFF' : 'text.primary', borderColor: '#E2E8F0' }}
                    >
                      {c}
                    </Button>
                  ))}
                </Stack>
              </Box>
            )}

            {product.sizes.length > 0 && (
              <Box>
                <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1 }}>Selected Size: {selectedSize}</Typography>
                <Stack direction="row" spacing={1.5}>
                  {product.sizes.map((s) => (
                    <Button
                      key={s}
                      variant={selectedSize === s ? 'contained' : 'outlined'}
                      size="small"
                      onClick={() => setSelectedSize(s)}
                      sx={{ borderRadius: 3, color: selectedSize === s ? '#FFF' : 'text.primary', borderColor: '#E2E8F0' }}
                    >
                      {s}
                    </Button>
                  ))}
                </Stack>
              </Box>
            )}

            {/* Qty Selector */}
            <Box>
              <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1 }}>Quantity</Typography>
              <Stack direction="row" alignItems="center" sx={{ border: '1px solid #E2E8F0', borderRadius: 4, width: 120, px: 0.5, bgcolor: '#F8FAFC' }}>
                <IconButton size="small" onClick={() => setQuantity(Math.max(1, quantity - 1))} disabled={quantity <= 1}>
                  <FiMinus size={14} />
                </IconButton>
                <Typography sx={{ flexGrow: 1, textAlign: 'center', fontWeight: 700 }}>{quantity}</Typography>
                <IconButton size="small" onClick={() => setQuantity(Math.min(product.stock, quantity + 1))} disabled={quantity >= product.stock}>
                  <FiPlus size={14} />
                </IconButton>
              </Stack>
            </Box>
          </Stack>

          {/* Action Buttons */}
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ mb: 4 }}>
            <Button
              variant="contained"
              color={isAdded ? 'success' : 'primary'}
              fullWidth
              size="large"
              onClick={handleAddToCart}
              startIcon={isAdded ? <FiCheck /> : <FiShoppingBag />}
              sx={{ color: '#FFF', py: 1.8, fontSize: 16 }}
            >
              {isAdded ? 'Added to Bag!' : 'Add to Toy Bag'}
            </Button>
            <Button
              variant="outlined"
              color="primary"
              fullWidth
              size="large"
              onClick={handleBuyNow}
              sx={{ py: 1.8, fontSize: 16 }}
            >
              Buy It Now
            </Button>
            <IconButton onClick={() => toggleWishlist(product)} sx={{ border: '1px solid #E2E8F0', borderRadius: 3, width: 56, height: 56, color: isFavorite ? '#E03131' : 'text.secondary' }}>
              <FiHeart size={20} fill={isFavorite ? '#E03131' : 'transparent'} />
            </IconButton>
            <IconButton onClick={handleShare} sx={{ border: '1px solid #E2E8F0', borderRadius: 3, width: 56, height: 56 }}>
              <FiShare2 size={20} />
            </IconButton>
          </Stack>

          <Divider sx={{ my: 2 }} />

          {/* Policy Information */}
          <Stack spacing={2} sx={{ color: 'text.secondary' }}>
            <Stack direction="row" spacing={1.5} alignItems="center">
              <FiTruck color="#FF7A00" size={18} />
              <Typography variant="body2">
                Estimated Delivery: <strong>3-5 Business Days</strong> (depending on your location's postal humor).
              </Typography>
            </Stack>
            <Stack direction="row" spacing={1.5} alignItems="center">
              <FiRefreshCw color="#FFD54A" size={18} />
              <Typography variant="body2">
                Return Policy: <strong>30-day returns</strong>. Must be unused, unless the toy insulted you, in which case we accept returns instantly.
              </Typography>
            </Stack>
          </Stack>
        </Grid>
      </Grid>

      {/* Tabs description / specification / reviews */}
      <Box sx={{ mb: 8 }}>
        <Tabs value={activeTab} onChange={(_, val) => setActiveTab(val)} sx={{ borderBottom: '1px solid #E2E8F0', mb: 3 }}>
          <Tab label="Specifications" sx={{ fontFamily: 'var(--font-poppins)', fontWeight: 700 }} />
          <Tab label={`Reviews (${productReviews.length})`} sx={{ fontFamily: 'var(--font-poppins)', fontWeight: 700 }} />
        </Tabs>

        {activeTab === 0 && (
          <Card sx={{ p: 4, border: '1px solid #E2E8F0', borderRadius: 4 }}>
            <Grid container spacing={3}>
              {[
                { label: 'Recommended Age', value: product.ageGroup },
                { label: 'Manufacturer Brand', value: product.brand },
                { label: 'Gender Suitability', value: product.gender },
                { label: 'Sub-Category Group', value: product.subCategory },
                { label: 'Safe Materials Used', value: 'Hypoallergenic Organic Wood, Fleece and Polyester blends' },
                { label: 'Batteries Required', value: 'No screens, no charger, powered purely by imagination (and parent patience)' },
              ].map((spec, idx) => (
                <Grid item xs={12} sm={6} key={idx}>
                  <Stack direction="row" justifyContent="space-between" sx={{ borderBottom: '1px solid #F1F5F9', pb: 1.5 }}>
                    <Typography variant="body2" sx={{ fontWeight: 600, color: 'text.secondary' }}>{spec.label}</Typography>
                    <Typography variant="body2" sx={{ fontWeight: 700 }}>{spec.value}</Typography>
                  </Stack>
                </Grid>
              ))}
            </Grid>
          </Card>
        )}

        {activeTab === 1 && (
          <Box>
            <Grid container spacing={5}>
              {/* Review list */}
              <Grid item xs={12} md={7}>
                <Typography variant="h6" sx={{ fontFamily: 'var(--font-poppins)', fontWeight: 700, mb: 3 }}>
                  Customer Reviews
                </Typography>
                {productReviews.length === 0 ? (
                  <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                    No reviews yet. Be the first to leave a sarcastic comment!
                  </Typography>
                ) : (
                  <Stack spacing={3}>
                    {productReviews.map((rev) => (
                      <Card key={rev.id} sx={{ p: 3, border: '1px solid #E2E8F0', borderRadius: 4 }}>
                        <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 1.5 }}>
                          <Avatar sx={{ bgcolor: 'secondary.main', color: 'text.primary', fontWeight: 700 }}>
                            {rev.userName[0]}
                          </Avatar>
                          <Box>
                            <Typography sx={{ fontWeight: 700, fontSize: 15 }}>{rev.userName}</Typography>
                            <Typography variant="caption" sx={{ color: 'text.secondary' }}>{rev.date}</Typography>
                          </Box>
                        </Stack>
                        <Rating value={rev.rating} size="small" readOnly sx={{ mb: 1 }} />
                        <Typography variant="body2" sx={{ color: 'text.secondary', lineHeight: 1.6 }}>
                          "{rev.comment}"
                        </Typography>
                      </Card>
                    ))}
                  </Stack>
                )}
              </Grid>

              {/* Add review form */}
              <Grid item xs={12} md={5}>
                <Card sx={{ p: 4, border: '1px solid #E2E8F0', borderRadius: 4, position: 'sticky', top: 120 }}>
                  <Typography variant="h6" sx={{ fontFamily: 'var(--font-poppins)', fontWeight: 700, mb: 3 }}>
                    Share Your Feedback
                  </Typography>
                  <form onSubmit={handleReviewSubmit}>
                    <Stack spacing={2.5}>
                      <Box>
                        <Typography variant="body2" sx={{ fontWeight: 600, mb: 0.8 }}>Your Rating</Typography>
                        <Rating
                          value={reviewRating}
                          onChange={(_, val) => setReviewRating(val)}
                          size="large"
                        />
                      </Box>
                      <TextField
                        label="Full Name"
                        value={reviewName}
                        onChange={(e) => setReviewName(e.target.value)}
                        fullWidth
                        required
                        size="small"
                      />
                      <TextField
                        label="Your Comment"
                        value={reviewText}
                        onChange={(e) => setReviewText(e.target.value)}
                        fullWidth
                        multiline
                        rows={4}
                        required
                        size="small"
                      />
                      <Button variant="contained" color="primary" type="submit" sx={{ color: '#FFF', py: 1.2 }}>
                        Submit Review
                      </Button>
                    </Stack>
                  </form>
                </Card>
              </Grid>
            </Grid>
          </Box>
        )}
      </Box>

      {/* Frequently Bought Together Combo Bundle */}
      <Card sx={{ p: 4, border: '2px dashed #FFD54A', borderRadius: 5, bgcolor: '#FFFDF5', mb: 8 }}>
        <Typography variant="h5" sx={{ fontFamily: 'var(--font-poppins)', fontWeight: 800, color: 'secondary.dark', mb: 1, display: 'flex', alignItems: 'center', gap: 1 }}>
          🎁 Frequently Bought Together
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary', mb: 4 }}>
          Pair this toy with our recommendations and get a special mock bundle deal!
        </Typography>
        <Grid container spacing={3} sx={{ alignItems: 'center' }}>
          {/* Main Product */}
          <Grid item xs={12} sm={3.5}>
            <Stack direction="row" spacing={2} alignItems="center">
              <Avatar variant="rounded" src={product.images[0]} sx={{ width: 80, height: 80, borderRadius: 3, bgcolor: '#FEF3C7' }} />
              <Box>
                <Typography variant="subtitle2" sx={{ fontWeight: 700, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{product.name}</Typography>
                <Typography variant="body2" sx={{ fontWeight: 700, color: 'primary.main' }}>${product.discountPrice}</Typography>
              </Box>
            </Stack>
          </Grid>

          <Grid item xs={12} sm={0.5} sx={{ textAlign: 'center' }}>
            <Typography variant="h5" sx={{ fontWeight: 700, color: 'text.secondary' }}>+</Typography>
          </Grid>

          {/* Combo Product */}
          <Grid item xs={12} sm={3.5}>
            <Stack direction="row" spacing={2} alignItems="center">
              <Avatar variant="rounded" src={comboProduct.images[0]} sx={{ width: 80, height: 80, borderRadius: 3, bgcolor: '#FEF3C7' }} />
              <Box>
                <Typography variant="subtitle2" sx={{ fontWeight: 700, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{comboProduct.name}</Typography>
                <Typography variant="body2" sx={{ fontWeight: 700, color: 'primary.main' }}>${comboProduct.discountPrice}</Typography>
              </Box>
            </Stack>
          </Grid>

          {/* Bundle Summary */}
          <Grid item xs={12} sm={4.5} sx={{ pl: { sm: 4 }, borderLeft: { sm: '1px solid #E2E8F0' } }}>
            <Stack spacing={2} alignItems={{ xs: 'center', sm: 'flex-start' }}>
              <Box>
                <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 600 }}>COMBO BUNDLE PRICE</Typography>
                <Stack direction="row" spacing={1} alignItems="baseline">
                  <Typography variant="h5" sx={{ fontWeight: 800, color: 'success.main' }}>
                    ${(product.discountPrice + comboProduct.discountPrice - 5)}
                  </Typography>
                  <Typography variant="body2" sx={{ textDecoration: 'line-through', color: 'text.secondary' }}>
                    ${(product.discountPrice + comboProduct.discountPrice)}
                  </Typography>
                </Stack>
              </Box>
              <Button variant="contained" color="secondary" onClick={handleAddCombo} startIcon={<FiGift />} sx={{ py: 1.2, px: 3, color: '#1E1E1E' }}>
                Add Both to Bag
              </Button>
            </Stack>
          </Grid>
        </Grid>
      </Card>

      {/* Similar Toys Slider */}
      {similarProducts.length > 0 && (
        <Box>
          <Typography variant="h4" sx={{ fontFamily: 'var(--font-poppins)', fontWeight: 800, mb: 4 }}>
            Similar Sarcastic Toys
          </Typography>
          <Grid container spacing={3}>
            {similarProducts.map((p) => (
              <Grid item xs={12} sm={6} md={3} key={p.id}>
                <ProductCard product={p} />
              </Grid>
            ))}
          </Grid>
        </Box>
      )}
    </Container>
  );
}
