// @ts-nocheck
'use client';

import React, { useState } from 'react';
import { Container, Typography, Card, TextField, Button, Stack, Alert, Box } from '@mui/material';
import { useRouter } from 'next/navigation';
import { useDispatch } from 'react-redux';
import { loginSuccess } from '@/store/slices/authSlice';
import Link from 'next/link';

export default function RegisterPage() {
  const router = useRouter();
  const dispatch = useDispatch();

  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '', confirmPassword: '' });
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    // Validation
    if (form.password !== form.confirmPassword) {
      setErrorMsg('Passwords do not match. Please verify your typing.');
      return;
    }

    if (form.password.length < 6) {
      setErrorMsg('Password should be at least 6 characters. Safety first!');
      return;
    }

    // Success Mock Account creation
    dispatch(
      loginSuccess({
        name: form.name,
        email: form.email,
        phone: form.phone,
        addresses: [],
      })
    );
    router.push('/');
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        bgcolor: '#FFFDF9',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        p: 3,
      }}
    >
      <Container maxWidth="xs">
        <Card sx={{ p: 4, border: '1px solid #E2E8F0', borderRadius: 4 }}>
          <Box sx={{ textAlignment: 'center', mb: 4, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <Typography variant="h3" sx={{ mb: 1 }}>🤖</Typography>
            <Typography variant="h5" sx={{ fontFamily: 'var(--font-poppins)', fontWeight: 800, color: 'primary.main' }}>
              Create Account
            </Typography>
            <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 600 }}>
              "Join our sarcastic toy family today"
            </Typography>
          </Box>

          {errorMsg && <Alert severity="error" sx={{ mb: 2.5, borderRadius: 3 }}>{errorMsg}</Alert>}

          <form onSubmit={handleRegister}>
            <Stack spacing={2.5}>
              <TextField
                label="Full Name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                required
                fullWidth
                size="small"
              />
              <TextField
                label="Email Address"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                required
                fullWidth
                type="email"
                size="small"
              />
              <TextField
                label="Phone Number"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                required
                fullWidth
                size="small"
              />
              <TextField
                label="Password"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                required
                fullWidth
                type="password"
                size="small"
              />
              <TextField
                label="Confirm Password"
                value={form.confirmPassword}
                onChange={(e) => setForm({ ...form, confirmPassword: e.target.value })}
                required
                fullWidth
                type="password"
                size="small"
              />
              <Button variant="contained" color="primary" type="submit" fullWidth sx={{ color: '#FFF', py: 1.2 }}>
                Sign Up
              </Button>
            </Stack>
          </form>

          <Typography variant="body2" sx={{ textAlign: 'center', mt: 3, color: 'text.secondary' }}>
            Already have an account?{' '}
            <Link href="/login" style={{ fontWeight: 700, color: '#FF7A00', textDecoration: 'none' }}>
              Log In
            </Link>
          </Typography>
        </Card>
      </Container>
    </Box>
  );
}
