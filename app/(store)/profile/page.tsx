// @ts-nocheck
'use client';

import React, { useState } from 'react';
import {
  Container,
  Typography,
  Box,
  Card,
  CardContent,
  Tab,
  Tabs,
  TextField,
  Button,
  Stack,
  Avatar,
  Divider,
  List,
  ListItem,
  ListItemText,
  Alert,
  IconButton,
} from '@mui/material';
import Grid from '@mui/material/Grid';
import { FiUser, FiPackage, FiMapPin, FiLogOut, FiPlus, FiTrash2, FiClock } from 'react-icons/fi';
import { useRouter } from 'next/navigation';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@/store';
import { logout, addAddress, removeAddress, updateProfile } from '@/store/slices/authSlice';
import { Address } from '@/types';

export default function ProfilePage() {
  const router = useRouter();
  const dispatch = useDispatch();
  const { user, isLoggedIn } = useSelector((state: RootState) => state.auth);
  const { orders } = useSelector((state: RootState) => state.orders);

  // Tab State
  const [activeTab, setActiveTab] = useState(0);

  // Profile Edit State
  const [profileForm, setProfileForm] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
  });
  const [profileSuccess, setProfileSuccess] = useState(false);

  // Address Add Form State
  const [addressForm, setAddressForm] = useState({
    name: '',
    street: '',
    city: '',
    state: '',
    zipCode: '',
    phone: '',
    email: '',
  });
  const [showAddressForm, setShowAddressForm] = useState(false);

  // Protect Route (Client-side)
  React.useEffect(() => {
    if (!isLoggedIn) {
      router.push('/login');
    }
  }, [isLoggedIn]);

  if (!isLoggedIn || !user) {
    return (
      <Container maxWidth="sm" sx={{ py: 12, textAlign: 'center' }}>
        <Typography>Loading profile...</Typography>
      </Container>
    );
  }

  const handleProfileSave = (e: React.FormEvent) => {
    e.preventDefault();
    dispatch(updateProfile(profileForm));
    setProfileSuccess(true);
    setTimeout(() => setProfileSuccess(false), 3000);
  };

  const handleAddressSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (addressForm.name && addressForm.street && addressForm.city && addressForm.zipCode) {
      dispatch(addAddress(addressForm as Address));
      setAddressForm({ name: '', street: '', city: '', state: '', zipCode: '', phone: '', email: '' });
      setShowAddressForm(false);
    }
  };

  const handleLogout = () => {
    dispatch(logout());
    router.push('/');
  };

  return (
    <Container maxWidth="lg" sx={{ py: 6 }}>
      {/* Profile Header */}
      <Box sx={{ mb: 5, display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 3 }}>
        <Avatar
          sx={{ width: 80, height: 80, bgcolor: 'primary.main', fontSize: 32, fontWeight: 700, border: '4px solid #FEF3C7' }}
        >
          {user.name.split(' ').map((n) => n[0]).join('')}
        </Avatar>
        <Box sx={{ flexGrow: 1 }}>
          <Typography variant="h4" sx={{ fontFamily: 'var(--font-poppins)', fontWeight: 800 }}>
            Hello, {user.name}!
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary', mt: 0.5 }}>
            {user.email} | {user.phone}
          </Typography>
        </Box>
        <Button variant="outlined" color="error" startIcon={<FiLogOut />} onClick={handleLogout} sx={{ borderRadius: 3 }}>
          Sign Out
        </Button>
      </Box>

      <Grid container spacing={4}>
        {/* Left Side Tab Navigation */}
        <Grid item xs={12} md={3}>
          <Card sx={{ border: '1px solid #E2E8F0', borderRadius: 4 }}>
            <Tabs
              orientation="vertical"
              value={activeTab}
              onChange={(_, val) => setActiveTab(val)}
              sx={{
                '& .MuiTabs-indicator': { left: 0, right: 'auto', width: 4 },
                '& .MuiTab-root': { alignItems: 'flex-start', textAlign: 'left', py: 2, px: 3, fontWeight: 700 },
              }}
            >
              <Tab label="Edit Profile" icon={<FiUser size={18} style={{ marginRight: 8, verticalAlign: 'middle' }} />} iconPosition="start" />
              <Tab label={`Order History (${orders.length})`} icon={<FiPackage size={18} style={{ marginRight: 8, verticalAlign: 'middle' }} />} iconPosition="start" />
              <Tab label={`Saved Addresses (${user.addresses.length})`} icon={<FiMapPin size={18} style={{ marginRight: 8, verticalAlign: 'middle' }} />} iconPosition="start" />
            </Tabs>
          </Card>
        </Grid>

        {/* Right Side Tab Panels */}
        <Grid item xs={12} md={9}>
          {/* TAB 0: EDIT PROFILE */}
          {activeTab === 0 && (
            <Card sx={{ p: 4, border: '1px solid #E2E8F0', borderRadius: 4 }}>
              <Typography variant="h6" sx={{ fontFamily: 'var(--font-poppins)', fontWeight: 700, mb: 3 }}>
                Profile Information
              </Typography>
              {profileSuccess && (
                <Alert severity="success" sx={{ mb: 3, borderRadius: 3 }}>
                  Profile details updated successfully!
                </Alert>
              )}
              <form onSubmit={handleProfileSave}>
                <Grid container spacing={3}>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      label="Full Name"
                      value={profileForm.name}
                      onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })}
                      required
                      fullWidth
                      size="small"
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      label="Email Address"
                      value={profileForm.email}
                      onChange={(e) => setProfileForm({ ...profileForm, email: e.target.value })}
                      required
                      fullWidth
                      type="email"
                      size="small"
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      label="Phone Number"
                      value={profileForm.phone}
                      onChange={(e) => setProfileForm({ ...profileForm, phone: e.target.value })}
                      required
                      fullWidth
                      size="small"
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <Button variant="contained" color="primary" type="submit" sx={{ color: '#FFF' }}>
                      Save Changes
                    </Button>
                  </Grid>
                </Grid>
              </form>
            </Card>
          )}

          {/* TAB 1: ORDER HISTORY */}
          {activeTab === 1 && (
            <Stack spacing={3}>
              <Typography variant="h6" sx={{ fontFamily: 'var(--font-poppins)', fontWeight: 700 }}>
                Your Order History
              </Typography>
              {orders.length === 0 ? (
                <Card sx={{ p: 5, textAlign: 'center', border: '1px dashed #E2E8F0', borderRadius: 4 }}>
                  <Typography variant="h4" sx={{ mb: 1 }}>📦</Typography>
                  <Typography variant="body1" sx={{ color: 'text.secondary', fontWeight: 600 }}>
                    You haven't made any purchases yet. Let's change that!
                  </Typography>
                </Card>
              ) : (
                orders.map((order) => (
                  <Card key={order.id} sx={{ p: 3, border: '1px solid #E2E8F0', borderRadius: 4 }}>
                    <Box sx={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', mb: 2, gap: 1 }}>
                      <Box>
                        <Typography sx={{ fontWeight: 800 }}>ID: {order.id}</Typography>
                        <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                          Placed on: {new Date(order.orderDate).toLocaleDateString()}
                        </Typography>
                      </Box>
                      <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
                        <Typography variant="subtitle2" sx={{ fontWeight: 800, color: 'primary.main' }}>
                          ₹{order.grandTotal}
                        </Typography>
                        <Button
                          variant="contained"
                          size="small"
                          color="secondary"
                          onClick={() => router.push(`/track-order?id=${order.id}`)}
                          sx={{ color: '#1E1E1E' }}
                        >
                          Track Package
                        </Button>
                      </Box>
                    </Box>
                    <Divider sx={{ my: 1.5 }} />

                    {/* Order items summary */}
                    <Stack spacing={1.5}>
                      {order.items.map((item, idx) => (
                        <Box key={idx} sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                            {item.product.name} (x{item.quantity})
                          </Typography>
                          <Typography variant="body2" sx={{ fontWeight: 600 }}>
                            ₹{(item.product.discountPrice * item.quantity)}
                          </Typography>
                        </Box>
                      ))}
                    </Stack>

                    <Divider sx={{ my: 1.5 }} />
                    <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                      <Typography variant="caption" sx={{ color: 'text.secondary' }}>Shipping: {order.shippingAddress.street}</Typography>
                      <Typography variant="caption" sx={{ fontWeight: 700, color: order.status === 'Delivered' ? 'success.main' : 'warning.main' }}>
                        Status: {order.status}
                      </Typography>
                    </Box>
                  </Card>
                ))
              )}
            </Stack>
          )}

          {/* TAB 2: ADDRESSES MANAGEMENT */}
          {activeTab === 2 && (
            <Stack spacing={3}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Typography variant="h6" sx={{ fontFamily: 'var(--font-poppins)', fontWeight: 700 }}>
                  Saved Addresses
                </Typography>
                {!showAddressForm && (
                  <Button variant="outlined" color="primary" startIcon={<FiPlus />} onClick={() => setShowAddressForm(true)}>
                    Add Address
                  </Button>
                )}
              </Box>

              {/* Address Form */}
              {showAddressForm && (
                <Card sx={{ p: 4, border: '1px solid #FF7A00', borderRadius: 4 }}>
                  <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 2 }}>
                    New Delivery Address
                  </Typography>
                  <form onSubmit={handleAddressSave}>
                    <Grid container spacing={2}>
                      <Grid item xs={12}>
                        <TextField
                          label="Recipient Name"
                          value={addressForm.name}
                          onChange={(e) => setAddressForm({ ...addressForm, name: e.target.value })}
                          required
                          fullWidth
                          size="small"
                        />
                      </Grid>
                      <Grid item xs={12}>
                        <TextField
                          label="Street Address"
                          value={addressForm.street}
                          onChange={(e) => setAddressForm({ ...addressForm, street: e.target.value })}
                          required
                          fullWidth
                          size="small"
                        />
                      </Grid>
                      <Grid item xs={12} sm={6}>
                        <TextField
                          label="City"
                          value={addressForm.city}
                          onChange={(e) => setAddressForm({ ...addressForm, city: e.target.value })}
                          required
                          fullWidth
                          size="small"
                        />
                      </Grid>
                      <Grid item xs={12} sm={3}>
                        <TextField
                          label="State"
                          value={addressForm.state}
                          onChange={(e) => setAddressForm({ ...addressForm, state: e.target.value })}
                          required
                          fullWidth
                          size="small"
                        />
                      </Grid>
                      <Grid item xs={12} sm={3}>
                        <TextField
                          label="Zip Code"
                          value={addressForm.zipCode}
                          onChange={(e) => setAddressForm({ ...addressForm, zipCode: e.target.value })}
                          required
                          fullWidth
                          size="small"
                        />
                      </Grid>
                      <Grid item xs={12} sm={6}>
                        <TextField
                          label="Phone"
                          value={addressForm.phone}
                          onChange={(e) => setAddressForm({ ...addressForm, phone: e.target.value })}
                          fullWidth
                          size="small"
                        />
                      </Grid>
                      <Grid item xs={12} sm={6}>
                        <TextField
                          label="Email"
                          value={addressForm.email}
                          onChange={(e) => setAddressForm({ ...addressForm, email: e.target.value })}
                          fullWidth
                          type="email"
                          size="small"
                        />
                      </Grid>
                      <Grid item xs={12} sx={{ display: 'flex', gap: 2 }}>
                        <Button variant="contained" color="primary" type="submit" sx={{ color: '#FFF' }}>
                          Save Address
                        </Button>
                        <Button variant="text" color="inherit" onClick={() => setShowAddressForm(false)}>
                          Cancel
                        </Button>
                      </Grid>
                    </Grid>
                  </form>
                </Card>
              )}

              {/* Saved Addresses List */}
              {user.addresses.length === 0 ? (
                <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                  No addresses saved yet. Add one to make checkout faster!
                </Typography>
              ) : (
                <Grid container spacing={3}>
                  {user.addresses.map((addr, idx) => (
                    <Grid item xs={12} sm={6} key={idx}>
                      <Card sx={{ p: 3, border: '1px solid #E2E8F0', borderRadius: 4, height: '100%', position: 'relative' }}>
                        <IconButton
                          color="error"
                          onClick={() => dispatch(removeAddress(idx))}
                          sx={{ position: 'absolute', top: 12, right: 12 }}
                        >
                          <FiTrash2 size={16} />
                        </IconButton>
                        <Typography sx={{ fontWeight: 700, mb: 1 }}>{addr.name}</Typography>
                        <Typography variant="body2" sx={{ color: 'text.secondary', lineHeight: 1.5 }}>
                          {addr.street}<br />
                          {addr.city}, {addr.state} {addr.zipCode}<br />
                          Phone: {addr.phone || 'N/A'}<br />
                          Email: {addr.email || 'N/A'}
                        </Typography>
                      </Card>
                    </Grid>
                  ))}
                </Grid>
              )}
            </Stack>
          )}
        </Grid>
      </Grid>
    </Container>
  );
}
