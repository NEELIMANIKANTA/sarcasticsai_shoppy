// @ts-nocheck
'use client';

import React, { useState } from 'react';
import { Box, Container, Typography, TextField, Button, Stack, IconButton, Alert, Snackbar, Divider } from '@mui/material';
import Grid from '@mui/material/Grid';
import { FiFacebook, FiInstagram, FiTwitter, FiGithub } from 'react-icons/fi';
import Link from 'next/link';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
    }
  };

  return (
    <Box sx={{ bgcolor: '#FFF', borderTop: '1px solid #E2E8F0', pt: 8, pb: 4, mt: 'auto' }}>
      <Container maxWidth="lg">
        <Grid container spacing={4} sx={{ mb: 6 }}>
          {/* Brand Info */}
          <Grid item xs={12} md={4}>
            <Stack spacing={2.5}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Typography variant="h4" sx={{ fontSize: 32 }}>🤖</Typography>
                <Box>
                  <Typography variant="h6" sx={{ fontFamily: 'var(--font-poppins)', fontWeight: 800, color: 'primary.main', lineHeight: 1.1 }}>
                    Sarcastic Shoppy
                  </Typography>
                  <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 600 }}>
                    "Big Smiles Start With Small Toys"
                  </Typography>
                </Box>
              </Box>
              <Typography variant="body2" sx={{ color: 'text.secondary', lineHeight: 1.6 }}>
                We believe toys should bring joy, laughter, and a healthy dose of realistic humor to your child's life. We specialize in products that make both children and parents laugh.
              </Typography>
              <Stack direction="row" spacing={1.5}>
                {[FiFacebook, FiInstagram, FiTwitter, FiGithub].map((Icon, idx) => (
                  <IconButton
                    key={idx}
                    size="small"
                    sx={{
                      bgcolor: '#F1F5F9',
                      color: 'text.secondary',
                      '&:hover': { bgcolor: 'primary.main', color: '#FFF' },
                    }}
                  >
                    <Icon size={16} />
                  </IconButton>
                ))}
              </Stack>
            </Stack>
          </Grid>

          {/* Quick Links */}
          <Grid item xs={6} md={2}>
            <Typography variant="subtitle1" sx={{ fontFamily: 'var(--font-poppins)', fontWeight: 700, mb: 2.5 }}>
              Shop Links
            </Typography>
            <Stack spacing={1.5}>
              <Link href="/products" style={{ textDecoration: 'none', color: 'inherit' }}>
                <Typography variant="body2" sx={{ color: 'text.secondary', '&:hover': { color: 'primary.main' } }}>All Toys</Typography>
              </Link>
              <Link href="/products?category=Action%20Figures" style={{ textDecoration: 'none', color: 'inherit' }}>
                <Typography variant="body2" sx={{ color: 'text.secondary', '&:hover': { color: 'primary.main' } }}>Action Figures</Typography>
              </Link>
              <Link href="/products?category=Soft%20Toys" style={{ textDecoration: 'none', color: 'inherit' }}>
                <Typography variant="body2" sx={{ color: 'text.secondary', '&:hover': { color: 'primary.main' } }}>Plushies</Typography>
              </Link>
              <Link href="/products?category=Board%20Games" style={{ textDecoration: 'none', color: 'inherit' }}>
                <Typography variant="body2" sx={{ color: 'text.secondary', '&:hover': { color: 'primary.main' } }}>Board Games</Typography>
              </Link>
            </Stack>
          </Grid>

          {/* Useful Links */}
          <Grid item xs={6} md={2}>
            <Typography variant="subtitle1" sx={{ fontFamily: 'var(--font-poppins)', fontWeight: 700, mb: 2.5 }}>
              Explore
            </Typography>
            <Stack spacing={1.5}>
              <Link href="/about" style={{ textDecoration: 'none', color: 'inherit' }}>
                <Typography variant="body2" sx={{ color: 'text.secondary', '&:hover': { color: 'primary.main' } }}>About Us</Typography>
              </Link>
              <Link href="/contact" style={{ textDecoration: 'none', color: 'inherit' }}>
                <Typography variant="body2" sx={{ color: 'text.secondary', '&:hover': { color: 'primary.main' } }}>Contact Form</Typography>
              </Link>
              <Link href="/track-order" style={{ textDecoration: 'none', color: 'inherit' }}>
                <Typography variant="body2" sx={{ color: 'text.secondary', '&:hover': { color: 'primary.main' } }}>Track Order</Typography>
              </Link>
              <Link href="/contact#faq" style={{ textDecoration: 'none', color: 'inherit' }}>
                <Typography variant="body2" sx={{ color: 'text.secondary', '&:hover': { color: 'primary.main' } }}>FAQs</Typography>
              </Link>
            </Stack>
          </Grid>

          {/* Newsletter */}
          <Grid item xs={12} md={4}>
            <Typography variant="subtitle1" sx={{ fontFamily: 'var(--font-poppins)', fontWeight: 700, mb: 2.5 }}>
              Sarcastic Newsletter
            </Typography>
            <Typography variant="body2" sx={{ color: 'text.secondary', mb: 2 }}>
              Subscribe to get updates on new pranks, sarcastic toy launches, and coupons we regret releasing.
            </Typography>
            <form onSubmit={handleSubmit}>
              <Stack direction="row" spacing={1}>
                <TextField
                  placeholder="Your child-like email..."
                  size="small"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  type="email"
                  required
                  sx={{
                    bgcolor: '#F1F5F9',
                    borderRadius: 3,
                    flex: 1,
                    '& fieldset': { border: 'none' },
                  }}
                />
                <Button variant="contained" color="primary" type="submit" sx={{ color: '#FFF', borderRadius: 3, px: 3 }}>
                  Join
                </Button>
              </Stack>
            </form>
          </Grid>
        </Grid>

        <Divider sx={{ mb: 4 }} />

        {/* Bottom Bar */}
        <Box sx={{ display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, justifyContent: 'space-between', alignItems: 'center', gap: 2 }}>
          <Typography variant="caption" sx={{ color: 'text.secondary' }}>
            &copy; {new Date().getFullYear()} Sarcastic Shoppy Ltd. Made with developer tears and children laughter.
          </Typography>
          <Stack direction="row" spacing={3}>
            <Typography variant="caption" sx={{ color: 'text.secondary', cursor: 'pointer', '&:hover': { color: 'primary.main' } }}>Privacy Policy</Typography>
            <Typography variant="caption" sx={{ color: 'text.secondary', cursor: 'pointer', '&:hover': { color: 'primary.main' } }}>Terms of Play</Typography>
          </Stack>
        </Box>
      </Container>

      {/* Subscription Alert */}
      <Snackbar open={subscribed} autoHideDuration={4000} onClose={() => setSubscribed(false)} anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}>
        <Alert severity="success" sx={{ borderRadius: 3, fontWeight: 600 }}>
          Congratulations! You are officially subscribed to our regretful emails.
        </Alert>
      </Snackbar>
    </Box>
  );
}
