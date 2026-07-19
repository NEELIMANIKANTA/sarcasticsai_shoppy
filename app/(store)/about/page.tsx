// @ts-nocheck
'use client';

import React from 'react';
import { Container, Typography, Box, Card, CardContent, Avatar, Stack } from '@mui/material';
import Grid from '@mui/material/Grid';
import { FiAward, FiEye, FiCompass, FiUsers } from 'react-icons/fi';
import { motion } from 'framer-motion';

export default function AboutPage() {
  const galleryImages = [
    { url: 'https://images.unsplash.com/photo-1515488042361-404e9250afef?w=600&auto=format&fit=crop&q=80', caption: 'Store Interior - Toy Haven' },
    { url: 'https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?w=600&auto=format&fit=crop&q=80', caption: 'Kids Playing - Testing Durability' },
    { url: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=600&auto=format&fit=crop&q=80', caption: 'Happy Customers - Unboxing Joy' }
  ];

  return (
    <Container maxWidth="lg" sx={{ py: 6 }}>
      {/* Hero Banner */}
      <Box
        sx={{
          background: 'linear-gradient(135deg, #FFEBE6 0%, #FFD54A20 100%)',
          borderRadius: 8,
          p: { xs: 4, md: 8 },
          textAlign: 'center',
          mb: 8,
          position: 'relative',
          overflow: 'hidden'
        }}
      >
        <Typography variant="h2" sx={{ fontFamily: 'var(--font-poppins)', fontWeight: 800, mb: 2, color: 'primary.main' }}>
          Our Story
        </Typography>
        <Typography variant="h6" sx={{ fontFamily: 'var(--font-nunito)', fontWeight: 600, color: 'text.secondary', maxWidth: 700, mx: 'auto', lineHeight: 1.6 }}>
          "Because standard toys are too boring, and kids deserve to laugh at reality."
        </Typography>
      </Box>

      {/* Main Content */}
      <Grid container spacing={6} sx={{ mb: 8, alignItems: 'center' }}>
        <Grid item xs={12} md={6}>
          <Typography variant="h4" sx={{ fontFamily: 'var(--font-poppins)', fontWeight: 800, mb: 3 }}>
            Why We Started Sarcastic Shoppy
          </Typography>
          <Typography variant="body1" sx={{ color: 'text.secondary', lineHeight: 1.8, mb: 3 }}>
            Sarcastic Shoppy was born in 2025. Our founder, Barnaby Shoppy, was shopping for his niece. He noticed that every toy store was filled with plastic widgets that made repetitive chirping noises or promoted impossible standards of perfection.
          </Typography>
          <Typography variant="body1" sx={{ color: 'text.secondary', lineHeight: 1.8 }}>
            He thought: "What if toys were honest? What if a teddy bear acknowledged that bedtime is just a simulation? What if a remote control car was actually tough enough to stand a staircase, but acknowledged it can't swim?" Thus, Sarcastic Shoppy was born. We make premium, high-quality, hilarious toys.
          </Typography>
        </Grid>

        <Grid item xs={12} md={6}>
          <Box sx={{ width: '100%', pt: '75%', position: 'relative', borderRadius: 5, overflow: 'hidden', bgcolor: '#FEF3C7' }}>
            <img
              src="https://images.unsplash.com/photo-1559251606-c623743a6d76?w=600&auto=format&fit=crop&q=80"
              alt="Toy factory"
              style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </Box>
        </Grid>
      </Grid>

      {/* Mission & Vision Cards */}
      <Grid container spacing={4} sx={{ mb: 8 }}>
        <Grid item xs={12} md={4}>
          <Card sx={{ p: 4, height: '100%', border: '1px solid #E2E8F0', borderRadius: 4 }}>
            <Stack spacing={2} alignItems="center" sx={{ textAlign: 'center' }}>
              <Box sx={{ p: 1.5, bgcolor: 'rgba(255, 122, 0, 0.1)', borderRadius: '50%' }}>
                <FiCompass size={28} color="#FF7A00" />
              </Box>
              <Typography variant="h6" sx={{ fontFamily: 'var(--font-poppins)', fontWeight: 700 }}>
                Our Mission
              </Typography>
              <Typography variant="body2" sx={{ color: 'text.secondary', lineHeight: 1.6 }}>
                To manufacture durable, high-quality toys that stimulate logic, promote family humor, and stand up to childhood physical tests.
              </Typography>
            </Stack>
          </Card>
        </Grid>

        <Grid item xs={12} md={4}>
          <Card sx={{ p: 4, height: '100%', border: '1px solid #E2E8F0', borderRadius: 4 }}>
            <Stack spacing={2} alignItems="center" sx={{ textAlign: 'center' }}>
              <Box sx={{ p: 1.5, bgcolor: 'rgba(255, 213, 74, 0.2)', borderRadius: '50%' }}>
                <FiEye size={28} color="#C7A218" />
              </Box>
              <Typography variant="h6" sx={{ fontFamily: 'var(--font-poppins)', fontWeight: 700 }}>
                Our Vision
              </Typography>
              <Typography variant="body2" sx={{ color: 'text.secondary', lineHeight: 1.6 }}>
                A world where children laugh heartily, parents play with toys they actually find entertaining, and Developer Action Figures are on every desktop.
              </Typography>
            </Stack>
          </Card>
        </Grid>

        <Grid item xs={12} md={4}>
          <Card sx={{ p: 4, height: '100%', border: '1px solid #E2E8F0', borderRadius: 4 }}>
            <Stack spacing={2} alignItems="center" sx={{ textAlign: 'center' }}>
              <Box sx={{ p: 1.5, bgcolor: 'rgba(59, 201, 219, 0.1)', borderRadius: '50%' }}>
                <FiUsers size={28} color="#3BC9DB" />
              </Box>
              <Typography variant="h6" sx={{ fontFamily: 'var(--font-poppins)', fontWeight: 700 }}>
                Our Customers
              </Typography>
              <Typography variant="body2" sx={{ color: 'text.secondary', lineHeight: 1.6 }}>
                Families who value premium quality, good-natured sarcasm, and memories made from unboxing gifts that bring genuine smiles.
              </Typography>
            </Stack>
          </Card>
        </Grid>
      </Grid>

      {/* Owner Profile Card */}
      <Card sx={{ p: 4, border: '1px solid #E2E8F0', borderRadius: 4, mb: 8, display: 'flex', flexDirection: { xs: 'column', md: 'row' }, alignItems: 'center', gap: 4 }}>
        <Avatar
          src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80"
          sx={{ width: 140, height: 140, border: '4px solid #FFD54A' }}
        />
        <Box sx={{ flex: 1 }}>
          <Typography variant="caption" sx={{ color: 'primary.main', fontWeight: 700 }}>FOUNDER & HEAD OF JOKES</Typography>
          <Typography variant="h5" sx={{ fontFamily: 'var(--font-poppins)', fontWeight: 800, mt: 0.5, mb: 1.5 }}>
            Barnaby Shoppy
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary', lineHeight: 1.6 }}>
            "Barnaby was an engineer who decided that creating toy spreadsheets was less fun than designing transparent puzzles that drive people mad. He inspects every toy box to ensure the sarcasm is perfectly balanced and the quality is premium."
          </Typography>
        </Box>
      </Card>

      {/* Photo Gallery Grid */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" sx={{ fontFamily: 'var(--font-poppins)', fontWeight: 800, mb: 4, textAlign: 'center' }}>
          Sarcastic Shoppy HQ Gallery
        </Typography>
        <Grid container spacing={3}>
          {galleryImages.map((img, idx) => (
            <Grid item xs={12} sm={4} key={idx}>
              <Card sx={{ border: '1px solid #E2E8F0', borderRadius: 4, overflow: 'hidden' }}>
                <Box sx={{ pt: '70%', position: 'relative', bgcolor: '#FEF3C7' }}>
                  <img src={img.url} alt={img.caption} style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
                </Box>
                <CardContent sx={{ p: 2, textAlign: 'center' }}>
                  <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>{img.caption}</Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Box>
    </Container>
  );
}
