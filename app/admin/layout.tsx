// @ts-nocheck
'use client';

import React, { useState } from 'react';
import { Box, Drawer, List, ListItem, ListItemButton, ListItemText, ListItemIcon, AppBar, Toolbar, Typography, Button, IconButton, Divider, Avatar } from '@mui/material';
import { FiHome, FiTrendingUp, FiShoppingBag, FiLayers, FiUsers, FiDollarSign, FiGift, FiMenu, FiLogOut } from 'react-icons/fi';
import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';

const sidebarWidth = 240;

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const menuItems = [
    { text: 'Dashboard', path: '/admin', icon: FiHome },
    { text: 'Products Management', path: '/admin/products', icon: FiShoppingBag },
    { text: 'Orders Management', path: '/admin/orders', icon: FiLayers },
    { text: 'Customers Directory', path: '/admin/customers', icon: FiUsers },
  ];

  const drawerContent = (
    <Box sx={{ display: 'flex', flexDirection: 'column', height: '100%', bgcolor: '#1E293B', color: '#FFF' }}>
      <Box sx={{ p: 3, display: 'flex', alignItems: 'center', gap: 1 }}>
        <Avatar
          src="/logo.png"
          alt="Sarcastic Shoppy Mascot Logo"
          sx={{
            width: 36,
            height: 36,
            bgcolor: '#FFF',
            border: '2px solid #FF7A00',
          }}
        />
        <Box>
          <Typography variant="h6" sx={{ fontFamily: 'var(--font-poppins)', fontWeight: 800, color: 'primary.main', lineHeight: 1.1 }}>
            Admin Shoppy
          </Typography>
          <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)', fontWeight: 600 }}>
            Control Center
          </Typography>
        </Box>
      </Box>

      <Divider sx={{ bgcolor: 'rgba(255,255,255,0.1)' }} />

      <List sx={{ mt: 2, flexGrow: 1 }}>
        {menuItems.map((item) => {
          const MenuIcon = item.icon;
          const isActive = pathname === item.path;
          return (
            <ListItem key={item.text} disablePadding sx={{ mb: 0.5 }}>
              <ListItemButton
                onClick={() => {
                  setMobileOpen(false);
                  router.push(item.path);
                }}
                sx={{
                  mx: 1.5,
                  borderRadius: 3,
                  bgcolor: isActive ? 'primary.main' : 'transparent',
                  color: isActive ? '#FFF' : 'rgba(255,255,255,0.8)',
                  '&:hover': {
                    bgcolor: isActive ? 'primary.main' : 'rgba(255,255,255,0.05)',
                  },
                }}
              >
                <ListItemIcon sx={{ color: 'inherit', minWidth: 40 }}>
                  <MenuIcon size={18} />
                </ListItemIcon>
                <ListItemText primary={<Typography sx={{ fontWeight: 600, fontSize: '14px', fontFamily: 'inherit' }}>{item.text}</Typography>} />
              </ListItemButton>
            </ListItem>
          );
        })}
      </List>

      <Divider sx={{ bgcolor: 'rgba(255,255,255,0.1)' }} />

      <Box sx={{ p: 2 }}>
        <Link href="/" passHref style={{ textDecoration: 'none' }}>
          <Button variant="outlined" color="primary" fullWidth sx={{ borderRadius: 3, borderColor: 'primary.main', color: '#FF7A00', '&:hover': { bgcolor: 'rgba(255,122,0,0.05)' } }}>
            Back to Shop
          </Button>
        </Link>
      </Box>
    </Box>
  );

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: '#F8FAFC' }}>
      {/* Top Navbar */}
      <AppBar
        position="fixed"
        sx={{
          width: { md: `calc(100% - ${sidebarWidth}px)` },
          ml: { md: `${sidebarWidth}px` },
          bgcolor: '#FFF',
          color: 'text.primary',
          borderBottom: '1px solid #E2E8F0',
          boxShadow: 'none',
        }}
      >
        <Toolbar sx={{ justifyContent: 'space-between' }}>
          <IconButton
            color="inherit"
            edge="start"
            onClick={() => setMobileOpen(!mobileOpen)}
            sx={{ mr: 2, display: { md: 'none' } }}
          >
            <FiMenu />
          </IconButton>
          <Typography variant="h6" sx={{ fontFamily: 'var(--font-poppins)', fontWeight: 700 }}>
            Sarcastic Control Dashboard
          </Typography>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
            <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>Admin Mode</Typography>
            <Box sx={{ width: 10, height: 10, borderRadius: '50%', bgcolor: 'success.main' }} />
          </Box>
        </Toolbar>
      </AppBar>

      {/* Sidebar navigation drawer */}
      <Box component="nav" sx={{ width: { md: sidebarWidth }, flexShrink: { md: 0 } }}>
        {/* Mobile Drawer */}
        <Drawer
          variant="temporary"
          open={mobileOpen}
          onClose={() => setMobileOpen(false)}
          ModalProps={{ keepMounted: true }}
          sx={{
            display: { xs: 'block', md: 'none' },
            '& .MuiDrawer-paper': { boxSizing: 'border-box', width: sidebarWidth },
          }}
        >
          {drawerContent}
        </Drawer>
        {/* Desktop Drawer */}
        <Drawer
          variant="permanent"
          sx={{
            display: { xs: 'none', md: 'block' },
            '& .MuiDrawer-paper': { boxSizing: 'border-box', width: sidebarWidth, border: 'none' },
          }}
          open
        >
          {drawerContent}
        </Drawer>
      </Box>

      {/* Page Content Wrapper */}
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: { xs: 3, md: 5 },
          width: { md: `calc(100% - ${sidebarWidth}px)` },
          mt: '64px',
        }}
      >
        {children}
      </Box>
    </Box>
  );
}
