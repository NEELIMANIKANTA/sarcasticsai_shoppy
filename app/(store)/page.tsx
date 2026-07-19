// @ts-nocheck
'use client';

import React, { useState, useEffect } from 'react';
import { Box, Container, Typography, Button, Stack, Card, CardContent, Avatar, Rating } from '@mui/material';
import Grid from '@mui/material/Grid';
import { FiArrowRight, FiTrendingUp, FiAward, FiTruck, FiShield, FiHeart, FiGift, FiZap } from 'react-icons/fi';
import { motion } from 'framer-motion';
import Link from 'next/link';
import ProductCard from '@/components/products/ProductCard';
import { useSelector } from 'react-redux';
import { RootState } from '@/store';
import { customerReviews, categories as mockCategories } from '@/services/mockData';

export default function HomePage() {
  const [activeReviewIdx, setActiveReviewIdx] = useState(0);
  
  // Select dynamic products and categories from Redux store
  const { products, categories } = useSelector((state: RootState) => state.admin);
  const categoriesList = categories && categories.length > 0 ? categories : mockCategories;

  // Auto-slide for customer reviews
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveReviewIdx((prev) => (prev + 1) % customerReviews.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  // Filter products for various sections using dynamic inventory state
  const trendingProducts = products.filter((p) => p.isTrending);
  const featuredProducts = products.filter((p) => p.isFeatured);
  const newArrivals = products.slice(0, 4); 
  const bestSellers = products.filter((p) => p.isBestSeller);

  // Floating animations for background toys
  const floatVariant = {
    animate: {
      y: [0, -15, 0],
      rotate: [0, 5, -5, 0],
      transition: {
        duration: 6,
        repeat: Infinity,
        ease: 'easeInOut',
      },
    },
  };

  const floatVariantSlow = {
    animate: {
      y: [0, 15, 0],
      rotate: [0, -4, 4, 0],
      transition: {
        duration: 8,
        repeat: Infinity,
        ease: 'easeInOut',
      },
    },
  };

  return (
    <Box sx={{ overflow: 'hidden', bgcolor: '#F8FAFC' }}>
      {/* 1. HERO SECTION */}
      <Box
        sx={{
          background: 'linear-gradient(135deg, #FFF9E6 0%, #FFEBE6 100%)',
          position: 'relative',
          pt: { xs: 8, md: 12 },
          pb: { xs: 8, md: 14 },
          display: 'flex',
          alignItems: 'center',
          borderBottomLeftRadius: { xs: 40, md: 100 },
          borderBottomRightRadius: { xs: 40, md: 100 },
        }}
      >
        {/* Animated Background Toys */}
        <motion.div
          variants={floatVariant}
          animate="animate"
          style={{ position: 'absolute', top: '15%', left: '8%', fontSize: '4.5rem', opacity: 0.15, cursor: 'default', userSelect: 'none' }}
        >
          🧸
        </motion.div>
        <motion.div
          variants={floatVariantSlow}
          animate="animate"
          style={{ position: 'absolute', bottom: '20%', left: '12%', fontSize: '4rem', opacity: 0.15, cursor: 'default', userSelect: 'none' }}
        >
          🚗
        </motion.div>
        <motion.div
          variants={floatVariant}
          animate="animate"
          style={{ position: 'absolute', top: '20%', right: '10%', fontSize: '5rem', opacity: 0.15, cursor: 'default', userSelect: 'none' }}
        >
          🤖
        </motion.div>
        <motion.div
          variants={floatVariantSlow}
          animate="animate"
          style={{ position: 'absolute', bottom: '15%', right: '15%', fontSize: '4.5rem', opacity: 0.15, cursor: 'default', userSelect: 'none' }}
        >
          🚀
        </motion.div>

        <Container maxWidth="lg">
          <Box
            sx={{
              display: 'flex',
              flexDirection: { xs: 'column', md: 'row' },
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: { xs: 6, md: 4 },
              width: '100%',
            }}
          >
            {/* Hero Text */}
            <Box sx={{ flex: 1, width: '100%' }}>
              <Stack spacing={3.5}>
                <motion.div
                  initial={{ opacity: 0.1, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                >
                  <Typography
                    variant="h6"
                    sx={{
                      color: 'primary.main',
                      fontWeight: 800,
                      textTransform: 'uppercase',
                      letterSpacing: '0.15em',
                      fontFamily: 'var(--font-poppins)',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 1,
                    }}
                  >
                    <FiZap /> Sarcastic & Premium Toys
                  </Typography>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0.1, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.1 }}
                >
                  <Typography
                    variant="h1"
                    sx={{
                      fontSize: { xs: '2.5rem', sm: '3.5rem', md: '4rem' },
                      fontFamily: 'var(--font-poppins)',
                      fontWeight: 900,
                      lineHeight: 1.15,
                      color: 'text.primary',
                    }}
                  >
                    Big Smiles Start With{' '}
                    <span style={{ color: '#FF7A00', position: 'relative' }}>
                      Small Toys
                      <svg
                        style={{ position: 'absolute', left: 0, bottom: -12, width: '100%', height: '14px' }}
                        viewBox="0 0 100 12"
                        preserveAspectRatio="none"
                      >
                        <path d="M5,1 Q50,11 95,1" stroke="#FFD54A" strokeWidth="6" fill="none" strokeLinecap="round" />
                      </svg>
                    </span>
                  </Typography>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0.1, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                >
                  <Typography variant="body1" sx={{ color: 'text.secondary', fontSize: '1.15rem', lineHeight: 1.6, maxWidth: 500 }}>
                    "Welcome to the only e-commerce toy shop that doesn't lie. Our premium toys are funny, indestructible, and highly educational—delivering joy not only to kids, but to grown-ups who need to lighten up (whether they like it or not)."
                  </Typography>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0.1, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                >
                  <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
                    <Link href="/products" passHref style={{ textDecoration: 'none' }}>
                      <Button
                        variant="contained"
                        color="primary"
                        size="large"
                        endIcon={<FiArrowRight />}
                        sx={{ color: '#FFF', py: 1.8, px: 4, fontSize: 16, borderRadius: 30 }}
                      >
                        Shop Now
                      </Button>
                    </Link>
                    <Link href="#trending" passHref style={{ textDecoration: 'none' }}>
                      <Button
                        variant="outlined"
                        color="primary"
                        size="large"
                        sx={{ py: 1.8, px: 4, fontSize: 16, borderRadius: 30 }}
                      >
                        Trending Toys
                      </Button>
                    </Link>
                  </Stack>
                </motion.div>
              </Stack>
            </Box>

            {/* Hero Mascot Logo Display */}
            <Box sx={{ flex: 1, width: '100%', display: 'flex', justifyContent: { xs: 'center', md: 'flex-end' } }}>
              <motion.div
                initial={{ opacity: 0.1, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, type: 'spring' }}
                style={{ position: 'relative' }}
              >
                {/* Colorful blob behind logo */}
                <Box
                  sx={{
                    position: 'absolute',
                    top: '50%',
                    left: '50%',
                    transform: 'translate(-50%, -50%)',
                    width: '115%',
                    height: '115%',
                    background: 'radial-gradient(circle, rgba(255,122,0,0.2) 0%, rgba(255,213,74,0.05) 75%)',
                    borderRadius: '50%',
                    filter: 'blur(35px)',
                    zIndex: 0,
                  }}
                />

                {/* Floating Mascot Logo Circle */}
                <Box
                  sx={{
                    width: { xs: 260, sm: 380 },
                    height: { xs: 260, sm: 380 },
                    borderRadius: '50%',
                    overflow: 'hidden',
                    border: '8px solid #FFFFFF',
                    outline: '4px solid #FF7A00', // Brand Orange outline border
                    boxShadow: '0 24px 50px rgba(255, 122, 0, 0.28)', // Rich orange shadow glow
                    position: 'relative',
                    zIndex: 1,
                    bgcolor: '#FFFFFF',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    animation: 'float 6s ease-in-out infinite', // Gentle floating animation from globals.css
                  }}
                >
                  <img
                    src="/logo.png"
                    alt="Sarcastic Shoppy Mascot Logo"
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                    }}
                  />
                </Box>
              </motion.div>
            </Box>
          </Box>
        </Container>
      </Box>

      {/* 2. CATEGORIES SECTION */}
      <Container maxWidth="lg" sx={{ py: 10 }}>
        <Stack alignItems="center" spacing={1.5} sx={{ mb: 6 }}>
          <Typography variant="h3" sx={{ fontFamily: 'var(--font-poppins)', fontWeight: 800, textAlign: 'center' }}>
            Explore Fun Categories
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary', textAlign: 'center' }}>
            Find the perfect toy for whatever level of chaos you wish to invite.
          </Typography>
        </Stack>

        <Grid container spacing={3} justifyContent="center">
          {categoriesList.map((cat, idx) => (
            <Grid item xs={6} sm={4} md={2.4} key={idx}>
              <Link href={`/products?category=${encodeURIComponent(cat.name)}`} style={{ textDecoration: 'none' }}>
                <Card
                  sx={{
                    textAlign: 'center',
                    p: 3,
                    borderRadius: 4,
                    transition: 'all 0.2s',
                    border: '1px solid rgba(226,232,240,0.8)',
                    '&:hover': {
                      transform: 'scale(1.05)',
                      boxShadow: `0 12px 24px ${cat.color}20`,
                      borderColor: cat.color,
                    },
                  }}
                >
                  <Box sx={{ fontSize: '3rem', mb: 1.5 }}>{cat.icon}</Box>
                  <Typography variant="subtitle2" sx={{ fontFamily: 'var(--font-poppins)', fontWeight: 700 }}>
                    {cat.name}
                  </Typography>
                </Card>
              </Link>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* 3. TRENDING PRODUCTS SLIDER */}
      <Box id="trending" sx={{ py: 10, bgcolor: '#FFF', borderTop: '1px solid #F1F5F9', borderBottom: '1px solid #F1F5F9' }}>
        <Container maxWidth="lg">
          <Box sx={{ display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, justifyContent: 'space-between', alignItems: { xs: 'flex-start', sm: 'flex-end' }, gap: 2, mb: 5, width: '100%' }}>
            <Box>
              <Typography variant="h3" sx={{ fontFamily: 'var(--font-poppins)', fontWeight: 800, display: 'flex', alignItems: 'center', gap: 1.5 }}>
                <FiTrendingUp color="#FF7A00" /> Trending Toys
              </Typography>
              <Typography variant="body2" sx={{ color: 'text.secondary', mt: 1 }}>
                Toys that are currently causing global sensations or minor household disputes.
              </Typography>
            </Box>
            <Link href="/products?sort=Popularity" passHref style={{ textDecoration: 'none' }}>
              <Button endIcon={<FiArrowRight />} sx={{ fontWeight: 700 }}>
                View All Trending
              </Button>
            </Link>
          </Box>

          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: {
                xs: '1fr',
                sm: 'repeat(2, 1fr)',
                md: 'repeat(4, 1fr)',
              },
              gap: 3,
              width: '100%',
            }}
          >
            {trendingProducts.slice(0, 4).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </Box>
        </Container>
      </Box>

      {/* 4. FEATURED PRODUCTS GRID */}
      <Container maxWidth="lg" sx={{ py: 10 }}>
        <Stack alignItems="center" spacing={1.5} sx={{ mb: 6 }}>
          <Typography variant="h3" sx={{ fontFamily: 'var(--font-poppins)', fontWeight: 800, textAlign: 'center' }}>
            Featured Toys
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary', textAlign: 'center' }}>
            Handpicked premium selection for discerning children and sarcastic adults.
          </Typography>
        </Stack>

        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: {
              xs: '1fr',
              sm: 'repeat(2, 1fr)',
              md: 'repeat(4, 1fr)',
            },
            gap: 3,
            width: '100%',
          }}
        >
          {featuredProducts.slice(0, 4).map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </Box>
      </Container>

      {/* 5. BEST SELLING TOYS */}
      <Box sx={{ py: 10, bgcolor: '#FEF3C7', position: 'relative' }}>
        <Container maxWidth="lg">
          <Stack spacing={1} sx={{ mb: 5, textAlign: 'center' }}>
            <Typography variant="h3" sx={{ fontFamily: 'var(--font-poppins)', fontWeight: 800, color: '#92400E' }}>
              Best Selling Toys
            </Typography>
            <Typography variant="body2" sx={{ color: '#B45309' }}>
              Beloved classics that fly off the shelves faster than you can say "is it battery operated?"
            </Typography>
          </Stack>

          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: {
                xs: '1fr',
                sm: 'repeat(2, 1fr)',
                md: 'repeat(4, 1fr)',
              },
              gap: 3,
              width: '100%',
            }}
          >
            {bestSellers.slice(0, 4).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </Box>
        </Container>
      </Box>

      {/* 6. WHY CHOOSE US SECTION */}
      <Container maxWidth="lg" sx={{ py: 10 }}>
        <Stack alignItems="center" spacing={1.5} sx={{ mb: 6 }}>
          <Typography variant="h3" sx={{ fontFamily: 'var(--font-poppins)', fontWeight: 800, textAlign: 'center' }}>
            Why Choose Sarcastic Shoppy?
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary', textAlign: 'center' }}>
            Here is what makes us different (besides our premium humor).
          </Typography>
        </Stack>

        <Grid container spacing={4}>
          {[
            { title: 'Quality Assurance', desc: 'Made with baby-safe, child-tested materials meant to withstand intense chewing and throwing.', icon: <FiAward size={32} color="#FF7A00" /> },
            { title: 'Fast Delivery', desc: 'Shipped faster than a toddler throws a tantrum at the supermarket checkout line.', icon: <FiTruck size={32} color="#FFD54A" /> },
            { title: 'Secure Payments', desc: 'Bank-level encryptions. No, we do not accept toy coins or monopoly cash.', icon: <FiShield size={32} color="#3BC9DB" /> },
            { title: 'Original Products', desc: 'No bootlegs. Every single product is authentic and registered with our legal humor departments.', icon: <FiGift size={32} color="#E03131" /> },
          ].map((item, idx) => (
            <Grid item xs={12} sm={6} md={3} key={idx}>
              <Card sx={{ p: 4, height: '100%', borderRadius: 4, display: 'flex', flexDirection: 'column', border: '1px solid #E2E8F0' }}>
                <Box sx={{ mb: 2, display: 'flex', justifyContent: 'center' }}>{item.icon}</Box>
                <Typography variant="h6" sx={{ fontFamily: 'var(--font-poppins)', fontWeight: 700, mb: 1.5, textAlign: 'center' }}>
                  {item.title}
                </Typography>
                <Typography variant="body2" sx={{ color: 'text.secondary', textAlign: 'center', lineHeight: 1.6 }}>
                  {item.desc}
                </Typography>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* 7. CUSTOMER REVIEWS AUTO-SLIDER */}
      <Box sx={{ py: 10, bgcolor: '#FFF', borderTop: '1px solid #F1F5F9', borderBottom: '1px solid #F1F5F9' }}>
        <Container maxWidth="md">
          <Typography variant="h3" sx={{ fontFamily: 'var(--font-poppins)', fontWeight: 800, textAlign: 'center', mb: 6 }}>
            What Our Customers Say
          </Typography>

          <Box sx={{ minHeight: 200, display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
            <motion.div
              key={activeReviewIdx}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.4 }}
            >
              <Rating value={customerReviews[activeReviewIdx].rating} readOnly sx={{ mb: 2 }} />
              <Typography variant="h6" sx={{ fontFamily: 'var(--font-nunito)', fontWeight: 600, fontStyle: 'italic', color: 'text.primary', px: { xs: 2, md: 6 }, mb: 4, lineHeight: 1.6 }}>
                "{customerReviews[activeReviewIdx].review}"
              </Typography>
              <Stack direction="row" spacing={2} alignItems="center" justifyContent="center">
                <Avatar src={customerReviews[activeReviewIdx].avatar} sx={{ width: 48, height: 48, border: '2px solid #FF7A00' }} />
                <Box sx={{ textAlign: 'left' }}>
                  <Typography sx={{ fontWeight: 700, fontSize: 15 }}>
                    {customerReviews[activeReviewIdx].name}
                  </Typography>
                  <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                    {customerReviews[activeReviewIdx].role}
                  </Typography>
                </Box>
              </Stack>
            </motion.div>
          </Box>
        </Container>
      </Box>

      {/* 8. BRANDS SECTION */}
      <Container maxWidth="lg" sx={{ py: 8 }}>
        <Typography variant="subtitle1" sx={{ textAlign: 'center', fontWeight: 700, color: 'text.secondary', tracking: '0.1em', textTransform: 'uppercase', mb: 4 }}>
          Featured Brand Partners
        </Typography>
        <Grid container spacing={3} sx={{ justifyContent: 'center', alignItems: 'center' }}>
          {['DevToys', 'Sigh & Cuddle', 'Reality Check', 'GreenThumb', 'Sarcastic Brands', 'OldSchool'].map((brand, idx) => (
            <Grid item xs={4} sm={2} key={idx} sx={{ textAlign: 'center' }}>
              <Typography variant="h6" sx={{ fontFamily: 'var(--font-poppins)', fontWeight: 800, color: '#94A3B8', '&:hover': { color: 'primary.main' }, cursor: 'pointer', transition: 'color 0.2s' }}>
                {brand}
              </Typography>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}
