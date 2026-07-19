// @ts-nocheck
'use client';

import React, { useState, useEffect, useRef } from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Button,
  Badge,
  Box,
  InputBase,
  Menu,
  MenuItem,
  Stack,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Fade,
  Divider,
} from '@mui/material';
import {
  FiShoppingCart,
  FiHeart,
  FiUser,
  FiSearch,
  FiMenu,
  FiX,
  FiTrendingUp,
  FiClock,
} from 'react-icons/fi';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '@/store';
import { logout } from '@/store/slices/authSlice';
import { useCart } from '@/hooks/useCart';
import { useWishlist } from '@/hooks/useWishlist';
import CartDrawer from './CartDrawer';
import { mockProducts } from '@/services/mockData';
import { Product } from '@/types';

export default function Header() {
  const router = useRouter();
  const dispatch = useDispatch();
  const { items: cartItems } = useCart();
  const { items: wishlistItems } = useWishlist();
  const { user, isLoggedIn } = useSelector((state: RootState) => state.auth);

  // States
  const [cartOpen, setCartOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchFocused, setSearchFocused] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<Product[]>([]);
  const [recentSearches, setRecentSearches] = useState<string[]>([
    'Tired Developer',
    'Board Games',
    'Soft Toys',
  ]);
  const [userMenuAnchor, setUserMenuAnchor] = useState<null | HTMLElement>(null);

  const searchRef = useRef<HTMLDivElement>(null);

  // Cart total items
  const cartBadgeCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  // Handle Search Input
  useEffect(() => {
    if (searchQuery.trim() === '') {
      setSearchResults([]);
      return;
    }

    const filtered = mockProducts.filter((product) =>
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()))
    );
    setSearchResults(filtered.slice(0, 5));
  }, [searchQuery]);

  // Click Outside Search
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setSearchFocused(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      // Add to recent
      if (!recentSearches.includes(searchQuery)) {
        setRecentSearches([searchQuery, ...recentSearches.slice(0, 4)]);
      }
      setSearchFocused(false);
      router.push(`/products?search=${encodeURIComponent(searchQuery)}`);
    }
  };

  const handleSuggestionClick = (query: string) => {
    setSearchQuery(query);
    setSearchFocused(false);
    router.push(`/products?search=${encodeURIComponent(query)}`);
  };

  const handleUserMenuClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    setUserMenuAnchor(event.currentTarget);
  };

  const handleUserMenuClose = () => {
    setUserMenuAnchor(null);
  };

  const handleLogout = () => {
    dispatch(logout());
    handleUserMenuClose();
    router.push('/');
  };

  const navLinks = [
    { title: 'Shop Toys', path: '/products' },
    { title: 'Track Order', path: '/track-order' },
    { title: 'About Us', path: '/about' },
    { title: 'Contact Us', path: '/contact' },
  ];

  return (
    <>
      <AppBar position="fixed" sx={{ height: { xs: 64, md: 80 }, bgcolor: 'rgba(255, 255, 255, 0.88)', backdropFilter: 'blur(16px)', WebkitBackdropFilter: 'blur(16px)', color: 'text.primary', borderBottom: '1px solid rgba(226, 232, 240, 0.6)', boxShadow: '0 4px 20px rgba(0, 0, 0, 0.03)', zIndex: 1100, display: 'flex', justifyContent: 'center' }}>
        <Toolbar sx={{ justifyContent: 'space-between', minHeight: { xs: 64, md: 80 } }}>
          {/* Logo */}
          <Link href="/" style={{ textDecoration: 'none', color: 'inherit' }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, cursor: 'pointer' }}>
              <Box component="img" src="/logo.png" sx={{ width: { xs: 38, md: 46 }, height: { xs: 38, md: 46 }, borderRadius: '50%', border: '2px solid #FF7A00', objectFit: 'cover' }} />
              <Box>
                <Typography variant="h6" sx={{ fontFamily: 'var(--font-poppins)', fontWeight: 800, color: 'primary.main', display: 'flex', alignItems: 'center', lineHeight: 1.1, whiteSpace: 'nowrap' }}>
                  Sarcastic
                </Typography>
                <Typography variant="caption" sx={{ fontFamily: 'var(--font-nunito)', fontWeight: 700, color: 'secondary.dark', fontSize: 11, tracking: '0.1em', display: 'block', mt: -0.2, whiteSpace: 'nowrap' }}>
                  SHOPPY
                </Typography>
              </Box>
            </Box>
          </Link>

          {/* Desktop Navigation Links */}
          <Stack direction="row" spacing={3} sx={{ display: { xs: 'none', md: 'flex' } }}>
            {navLinks.map((link) => (
              <Link key={link.path} href={link.path} passHref style={{ textDecoration: 'none' }}>
                <Typography sx={{ color: 'text.primary', fontWeight: 600, fontFamily: 'var(--font-poppins)', fontSize: 15, position: 'relative', '&:hover': { color: 'primary.main' } }}>
                  {link.title}
                </Typography>
              </Link>
            ))}
          </Stack>

          {/* Search bar & Icons */}
          <Stack direction="row" alignItems="center" spacing={{ xs: 1.5, md: 2.5 }}>
            {/* Search Input Container */}
            <Box ref={searchRef} sx={{ position: 'relative', display: { xs: 'none', sm: 'block' } }}>
              <form onSubmit={handleSearchSubmit}>
                <Box sx={{ display: 'flex', alignItems: 'center', bgcolor: '#F1F5F9', borderRadius: 20, px: 2, py: 0.8, width: { sm: 200, md: 280 }, border: searchFocused ? '2px solid #FF7A00' : '2px solid transparent', transition: 'all 0.2s' }}>
                  <FiSearch color="#64748B" size={18} style={{ marginRight: 8 }} />
                  <InputBase
                    placeholder="Search funny toys..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    onFocus={() => setSearchFocused(true)}
                    sx={{ width: '100%', fontSize: 14, fontFamily: 'var(--font-nunito)', fontWeight: 600 }}
                  />
                  {searchQuery && (
                    <IconButton size="small" onClick={() => setSearchQuery('')} sx={{ p: 0 }}>
                      <FiX size={14} />
                    </IconButton>
                  )}
                </Box>
              </form>

              {/* Instant Search Dropdown Panel */}
              <Fade in={searchFocused}>
                <Box
                  sx={{
                    position: 'absolute',
                    top: '100%',
                    right: 0,
                    width: 320,
                    bgcolor: '#FFF',
                    borderRadius: 4,
                    boxShadow: '0 12px 30px rgba(0,0,0,0.1)',
                    border: '1px solid #E2E8F0',
                    mt: 1.5,
                    p: 2,
                    zIndex: 1000,
                    display: searchFocused ? 'block' : 'none',
                  }}
                >
                  {/* Results */}
                  {searchQuery.trim() !== '' ? (
                    <Box>
                      <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 600, display: 'block', mb: 1 }}>
                        SUGGESTED TOYS
                      </Typography>
                      {searchResults.length === 0 ? (
                        <Typography variant="body2" sx={{ color: 'text.secondary', py: 1 }}>
                          No sarcastic toys match this. Try "Teddy".
                        </Typography>
                      ) : (
                        <List disablePadding>
                          {searchResults.map((product) => (
                            <ListItem key={product.id} disablePadding sx={{ mb: 1 }}>
                              <ListItemButton
                                onClick={() => {
                                  setSearchFocused(false);
                                  router.push(`/products/${product.id}`);
                                }}
                                sx={{ p: 0.8, borderRadius: 2 }}
                              >
                                <ListItemText
                                  primary={product.name}
                                  secondary={product.category}
                                  primaryTypographyProps={{ variant: 'body2', sx: { fontWeight: 600 } }}
                                  secondaryTypographyProps={{ variant: 'caption' }}
                                />
                              </ListItemButton>
                            </ListItem>
                          ))}
                        </List>
                      )}
                    </Box>
                  ) : (
                    <Box>
                      {/* Popular Searches */}
                      <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 600, display: 'block', mb: 1.5 }}>
                        <FiTrendingUp style={{ marginRight: 6, verticalAlign: 'middle' }} /> POPULAR SEARCHES
                      </Typography>
                      <Stack direction="row" spacing={1} useFlexGap flexWrap="wrap" sx={{ mb: 2 }}>
                        {['Developer', 'Cactus Plush', 'Wooden Broccoli', 'Chess Set'].map((word) => (
                          <Button
                            key={word}
                            variant="outlined"
                            size="small"
                            onClick={() => handleSuggestionClick(word)}
                            sx={{
                              borderRadius: 4,
                              fontSize: 12,
                              py: 0.4,
                              px: 1.2,
                              color: 'text.primary',
                              borderColor: '#E2E8F0',
                              '&:hover': { bgcolor: 'rgba(255, 122, 0, 0.05)', borderColor: 'primary.main' },
                            }}
                          >
                            {word}
                          </Button>
                        ))}
                      </Stack>

                      <Divider sx={{ my: 1.5 }} />

                      {/* Recent Searches */}
                      <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 600, display: 'block', mb: 1.5 }}>
                        <FiClock style={{ marginRight: 6, verticalAlign: 'middle' }} /> RECENT SEARCHES
                      </Typography>
                      <List disablePadding>
                        {recentSearches.map((term) => (
                          <ListItem key={term} disablePadding>
                            <ListItemButton onClick={() => handleSuggestionClick(term)} sx={{ py: 0.5, px: 1, borderRadius: 2 }}>
                              <ListItemText primary={term} primaryTypographyProps={{ variant: 'body2' }} />
                            </ListItemButton>
                          </ListItem>
                        ))}
                      </List>
                    </Box>
                  )}
                </Box>
              </Fade>
            </Box>

            {/* Wishlist Icon */}
            <Link href="/wishlist" passHref>
              <IconButton color="inherit" sx={{ display: { xs: 'none', sm: 'inline-flex' } }}>
                <Badge badgeContent={wishlistItems.length} color="secondary" sx={{ '& .MuiBadge-badge': { color: '#000', fontWeight: 700 } }}>
                  <FiHeart size={22} />
                </Badge>
              </IconButton>
            </Link>

            {/* Cart Icon */}
            <IconButton color="inherit" onClick={() => setCartOpen(true)}>
              <Badge badgeContent={cartBadgeCount} color="primary" sx={{ '& .MuiBadge-badge': { fontWeight: 700 } }}>
                <FiShoppingCart size={22} />
              </Badge>
            </IconButton>

            {/* User Profile / Admin Icon */}
            {isLoggedIn ? (
              <>
                <IconButton color="inherit" onClick={handleUserMenuClick}>
                  <Box sx={{ width: 34, height: 34, borderRadius: '50%', bgcolor: 'primary.main', color: '#FFF', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14, fontWeight: 700, border: '2px solid #FEF3C7' }}>
                    {user?.name.split(' ').map((n) => n[0]).join('')}
                  </Box>
                </IconButton>
                <Menu
                  anchorEl={userMenuAnchor}
                  open={Boolean(userMenuAnchor)}
                  onClose={handleUserMenuClose}
                  slotProps={{ paper: { sx: { width: 180, borderRadius: 3, boxShadow: '0 8px 24px rgba(0,0,0,0.06)' } } }}
                >
                  <MenuItem onClick={() => { handleUserMenuClose(); router.push('/profile'); }}>My Profile</MenuItem>
                  <MenuItem onClick={() => { handleUserMenuClose(); router.push('/admin'); }}>Admin Panel</MenuItem>
                  <Divider sx={{ my: 1 }} />
                  <MenuItem onClick={handleLogout} sx={{ color: 'error.main' }}>Sign Out</MenuItem>
                </Menu>
              </>
            ) : (
              <Link href="/login" passHref style={{ textDecoration: 'none' }}>
                <Button variant="contained" color="primary" startIcon={<FiUser />} sx={{ color: '#FFF', display: { xs: 'none', sm: 'flex' } }}>
                  Log In
                </Button>
              </Link>
            )}

            {/* Mobile Menu Hamburger */}
            <IconButton
              color="inherit"
              onClick={() => setMobileMenuOpen(true)}
              sx={{ display: { xs: 'inline-flex', md: 'none' } }}
            >
              <FiMenu size={24} />
            </IconButton>
          </Stack>
        </Toolbar>
      </AppBar>

      {/* Cart Drawer Container */}
      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />

      {/* Mobile Sidebar Navigation Drawer */}
      <Drawer anchor="right" open={mobileMenuOpen} onClose={() => setMobileMenuOpen(false)}>
        <Box sx={{ width: 280, p: 3, display: 'flex', flexDirection: 'column', height: '100%', bgcolor: '#FFF' }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
            <Typography variant="h6" sx={{ fontFamily: 'var(--font-poppins)', fontWeight: 700, color: 'primary.main' }}>
              🤖 Sarcastic Shoppy
            </Typography>
            <IconButton onClick={() => setMobileMenuOpen(false)}>
              <FiX size={20} />
            </IconButton>
          </Box>

          <List sx={{ mb: 'auto' }}>
            {navLinks.map((link) => (
              <ListItem key={link.path} disablePadding sx={{ mb: 1.5 }}>
                <Link href={link.path} passHref style={{ textDecoration: 'none', width: '100%' }} onClick={() => setMobileMenuOpen(false)}>
                  <ListItemButton sx={{ borderRadius: 3 }}>
                    <ListItemText primary={link.title} primaryTypographyProps={{ style: { fontWeight: 600, fontFamily: 'var(--font-poppins)' } }} />
                  </ListItemButton>
                </Link>
              </ListItem>
            ))}
            <ListItem disablePadding sx={{ mb: 1.5 }}>
              <Link href="/wishlist" passHref style={{ textDecoration: 'none', width: '100%' }} onClick={() => setMobileMenuOpen(false)}>
                <ListItemButton sx={{ borderRadius: 3 }}>
                  <ListItemText primary={`Wishlist (${wishlistItems.length})`} primaryTypographyProps={{ style: { fontWeight: 600, fontFamily: 'var(--font-poppins)' } }} />
                </ListItemButton>
              </Link>
            </ListItem>
          </List>

          <Box sx={{ mt: 'auto' }}>
            {isLoggedIn ? (
              <Stack spacing={1.5}>
                <Button variant="outlined" color="primary" fullWidth onClick={() => { setMobileMenuOpen(false); router.push('/profile'); }}>
                  My Profile
                </Button>
                <Button variant="contained" color="error" fullWidth onClick={() => { setMobileMenuOpen(false); handleLogout(); }}>
                  Sign Out
                </Button>
              </Stack>
            ) : (
              <Link href="/login" passHref style={{ textDecoration: 'none' }} onClick={() => setMobileMenuOpen(false)}>
                <Button variant="contained" color="primary" fullWidth sx={{ color: '#FFF' }}>
                  Log In
                </Button>
              </Link>
            )}
          </Box>
        </Box>
      </Drawer>
    </>
  );
}
