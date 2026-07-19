// @ts-nocheck
'use client';

import React, { useState } from 'react';
import {
  Container,
  Typography,
  Grid,
  Box,
  TextField,
  Button,
  Card,
  CardContent,
  Stack,
  Alert,
  Divider,
} from '@mui/material';
import { FiMail, FiPhone, FiLock, FiArrowLeft } from 'react-icons/fi';
import { useRouter } from 'next/navigation';
import { useDispatch } from 'react-redux';
import { loginSuccess } from '@/store/slices/authSlice';
import Link from 'next/link';

export default function LoginPage() {
  const router = useRouter();
  const dispatch = useDispatch();

  // Mode: 'email' | 'phone' | 'otp' | 'forgot'
  const [mode, setMode] = useState<'email' | 'phone' | 'otp' | 'forgot'>('email');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [phone, setPhone] = useState('');
  const [otpCode, setOtpCode] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [infoMsg, setInfoMsg] = useState<string | null>(null);

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    // Mock Login
    if (mode === 'email') {
      if (!email.trim() || !password.trim()) {
        setErrorMsg('Please write your email and password.');
        return;
      }
      dispatch(
        loginSuccess({
          name: 'Jane Doe',
          email: email.trim(),
          phone: '+1 234 567 8900',
          addresses: [
            {
              name: 'Jane Doe',
              street: '123 Funland Ave, Carousel Suite 10',
              city: 'Toytown',
              state: 'CA',
              zipCode: '90210',
              phone: '+1 234 567 8900',
              email: email.trim(),
            },
          ],
        })
      );
      router.push('/');
    } else if (mode === 'phone') {
      if (!phone.trim()) {
        setErrorMsg('Please write your phone number.');
        return;
      }
      // Trigger OTP mode simulation
      setInfoMsg(`We sent a simulated 4-digit OTP to ${phone}. (Hint: Type "1234" to pass!)`);
      setMode('otp');
    }
  };

  const handleOtpVerify = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (otpCode === '1234') {
      dispatch(
        loginSuccess({
          name: 'Jane Phone-user',
          email: 'phone-user@example.com',
          phone: phone,
          addresses: [],
        })
      );
      router.push('/');
    } else {
      setErrorMsg('Incorrect OTP. The hint was "1234". Try again!');
    }
  };

  const handleForgotPassword = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setInfoMsg('Simulated password recovery email has been sent. Check your fake inbox!');
    setMode('email');
  };

  const triggerGoogleLogin = () => {
    dispatch(
      loginSuccess({
        name: 'Giggles Googler',
        email: 'giggles.googler@gmail.com',
        phone: '+1 800 555 TOYS',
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
        <Card sx={{ p: 4, border: '1px solid #E2E8F0', borderRadius: 4, boxShadow: '0 8px 30px rgba(255, 122, 0, 0.05)' }}>
          {/* Logo Branding */}
          <Box sx={{ textAlignment: 'center', mb: 4, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <Typography variant="h3" sx={{ mb: 1 }}>🤖</Typography>
            <Typography variant="h5" sx={{ fontFamily: 'var(--font-poppins)', fontWeight: 800, color: 'primary.main' }}>
              Sarcastic Shoppy
            </Typography>
            <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 600 }}>
              "Log in to unlock premium toy logic"
            </Typography>
          </Box>

          {errorMsg && <Alert severity="error" sx={{ mb: 2.5, borderRadius: 3 }}>{errorMsg}</Alert>}
          {infoMsg && <Alert severity="info" sx={{ mb: 2.5, borderRadius: 3 }}>{infoMsg}</Alert>}

          {/* 1. EMAIL OR PHONE MODE */}
          {mode === 'email' && (
            <form onSubmit={handleLoginSubmit}>
              <Stack spacing={2.5}>
                <TextField
                  label="Email Address"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  fullWidth
                  required
                  size="small"
                />
                <TextField
                  label="Password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  fullWidth
                  required
                  size="small"
                />
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Button variant="text" size="small" onClick={() => setMode('phone')} sx={{ fontWeight: 600 }}>
                    Login via Phone
                  </Button>
                  <Button variant="text" size="small" onClick={() => setMode('forgot')} sx={{ fontWeight: 600, color: 'text.secondary' }}>
                    Forgot Password?
                  </Button>
                </Box>
                <Button variant="contained" color="primary" type="submit" fullWidth sx={{ color: '#FFF', py: 1.2 }}>
                  Log In
                </Button>
              </Stack>
            </form>
          )}

          {mode === 'phone' && (
            <form onSubmit={handleLoginSubmit}>
              <Stack spacing={2.5}>
                <TextField
                  label="Phone Number"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  fullWidth
                  required
                  size="small"
                />
                <Button variant="text" size="small" onClick={() => setMode('email')} sx={{ fontWeight: 600 }}>
                  Back to Email Login
                </Button>
                <Button variant="contained" color="primary" type="submit" fullWidth sx={{ color: '#FFF', py: 1.2 }}>
                  Send OTP Code
                </Button>
              </Stack>
            </form>
          )}

          {/* 2. OTP CODE SCREEN */}
          {mode === 'otp' && (
            <form onSubmit={handleOtpVerify}>
              <Stack spacing={2.5}>
                <Typography variant="body2" sx={{ textAlign: 'center', color: 'text.secondary' }}>
                  Enter the 4-digit code sent to your phone.
                </Typography>
                <TextField
                  label="OTP Code (Try 1234)"
                  value={otpCode}
                  onChange={(e) => setOtpCode(e.target.value)}
                  fullWidth
                  required
                  size="small"
                />
                <Button variant="contained" color="primary" type="submit" fullWidth sx={{ color: '#FFF', py: 1.2 }}>
                  Verify & Login
                </Button>
                <Button variant="text" size="small" onClick={() => setMode('phone')} startIcon={<FiArrowLeft />}>
                  Change Phone Number
                </Button>
              </Stack>
            </form>
          )}

          {/* 3. FORGOT PASSWORD MODE */}
          {mode === 'forgot' && (
            <form onSubmit={handleForgotPassword}>
              <Stack spacing={2.5}>
                <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                  Write your email address below, and we will send you a simulated link to reset your password.
                </Typography>
                <TextField
                  label="Registered Email"
                  type="email"
                  fullWidth
                  required
                  size="small"
                />
                <Button variant="contained" color="primary" type="submit" fullWidth sx={{ color: '#FFF', py: 1.2 }}>
                  Send Recovery Link
                </Button>
                <Button variant="text" size="small" onClick={() => setMode('email')} startIcon={<FiArrowLeft />}>
                  Back to Login
                </Button>
              </Stack>
            </form>
          )}

          <Divider sx={{ my: 3 }}>Or Connect With</Divider>

          {/* Google Login Simulation */}
          <Button
            variant="outlined"
            fullWidth
            onClick={triggerGoogleLogin}
            sx={{
              borderRadius: 3,
              borderColor: '#E2E8F0',
              color: 'text.primary',
              '&:hover': { bgcolor: '#F8FAFC', borderColor: 'primary.main' }
            }}
          >
            <span style={{ marginRight: 10 }}>Google logo UI</span> Login with Google
          </Button>

          <Typography variant="body2" sx={{ textAlign: 'center', mt: 3, color: 'text.secondary' }}>
            New to Toy Shop?{' '}
            <Link href="/register" style={{ fontWeight: 700, color: '#FF7A00', textDecoration: 'none' }}>
              Create Account
            </Link>
          </Typography>
        </Card>
      </Container>
    </Box>
  );
}
