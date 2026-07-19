// @ts-nocheck
'use client';

import React, { useState } from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  TextField,
  Typography,
  Card,
  Stack,
  Avatar,
  Box,
} from '@mui/material';
import { FiSearch, FiUsers } from 'react-icons/fi';

const MOCK_CUSTOMERS = [
  { name: 'Jane Doe', email: 'jane@example.com', phone: '+1 234 567 8900', orders: 3, joined: '2025-10-15', avatar: 'JD' },
  { name: 'Marcus Brody', email: 'marcus@example.com', phone: '+1 800 555 TOYS', orders: 1, joined: '2026-01-20', avatar: 'MB' },
  { name: 'Priscilla Jenkins', email: 'priscilla@example.com', phone: '+1 310 999 8888', orders: 5, joined: '2025-12-05', avatar: 'PJ' },
  { name: 'Clarissa Webb', email: 'clarissa@example.com', phone: '+1 415 666 7777', orders: 2, joined: '2026-03-12', avatar: 'CW' }
];

export default function AdminCustomersPage() {
  const [search, setSearch] = useState('');

  const filteredCustomers = MOCK_CUSTOMERS.filter(
    (c) =>
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <Box>
      <Typography variant="h4" sx={{ fontFamily: 'var(--font-poppins)', fontWeight: 800, mb: 4 }}>
        Customers Directory
      </Typography>

      {/* Search Input */}
      <Card sx={{ p: 2, mb: 4, border: '1px solid #E2E8F0', borderRadius: 4 }}>
        <Stack direction="row" spacing={1.5} alignItems="center">
          <FiSearch color="#64748B" size={20} />
          <TextField
            placeholder="Search customers by name or email..."
            variant="standard"
            fullWidth
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            InputProps={{ disableUnderline: true }}
          />
        </Stack>
      </Card>

      {/* Customers Table */}
      <TableContainer component={Paper} sx={{ borderRadius: 4, border: '1px solid #E2E8F0', boxShadow: 'none' }}>
        <Table>
          <TableHead sx={{ bgcolor: '#F8FAFC' }}>
            <TableRow>
              <TableCell sx={{ fontWeight: 700 }}>Avatar</TableCell>
              <TableCell sx={{ fontWeight: 700 }}>Name</TableCell>
              <TableCell sx={{ fontWeight: 700 }}>Email Address</TableCell>
              <TableCell sx={{ fontWeight: 700 }}>Phone Number</TableCell>
              <TableCell sx={{ fontWeight: 700 }}>Total Orders</TableCell>
              <TableCell sx={{ fontWeight: 700 }}>Member Since</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {filteredCustomers.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} sx={{ textAlign: 'center', py: 6 }}>
                  No customer records match your search.
                </TableCell>
              </TableRow>
            ) : (
              filteredCustomers.map((c, idx) => (
                <TableRow key={idx} hover>
                  <TableCell>
                    <Avatar sx={{ bgcolor: 'secondary.main', color: 'text.primary', fontWeight: 700, width: 36, height: 36 }}>
                      {c.avatar}
                    </Avatar>
                  </TableCell>
                  <TableCell sx={{ fontWeight: 700 }}>{c.name}</TableCell>
                  <TableCell>{c.email}</TableCell>
                  <TableCell>{c.phone}</TableCell>
                  <TableCell sx={{ fontWeight: 700 }}>{c.orders} orders</TableCell>
                  <TableCell>{c.joined}</TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
}
