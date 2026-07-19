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
  Button,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  FormControl,
  Select,
  MenuItem,
  InputLabel,
  Stack,
  Typography,
  Avatar,
  Alert,
  Box,
  Card,
} from '@mui/material';
import Grid from '@mui/material/Grid';
import { FiPlus, FiEdit2, FiTrash2, FiSearch, FiSliders, FiUpload } from 'react-icons/fi';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '@/store';
import { adminAddProduct, adminEditProduct, adminDeleteProduct, adminAddCategory, adminApplyCategoryDiscount } from '@/store/slices/adminSlice';
import { Product } from '@/types';
import { categories as mockCategories } from '@/services/mockData';

export default function AdminProductsPage() {
  const dispatch = useDispatch();
  const { products, categories } = useSelector((state: RootState) => state.admin);
  const categoriesList = categories && categories.length > 0 ? categories : mockCategories;

  // States
  const [searchQuery, setSearchQuery] = useState('');
  const [editorOpen, setEditorOpen] = useState(false);
  const [activeProduct, setActiveProduct] = useState<Partial<Product> | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  // States for adding category
  const [newCatName, setNewCatName] = useState('');
  const [newCatIcon, setNewCatIcon] = useState('🧸');

  // States for bulk category discount
  const [bulkCat, setBulkCat] = useState('');
  const [bulkPercent, setBulkPercent] = useState<number | ''>('');

  const handleAddCategorySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCatName.trim()) return;
    const colorsList = ['#FF7A00', '#FFD54A', '#3BC9DB', '#E03131', '#9C36B5', '#0CA678', '#F76707', '#37B24D', '#1C7ED6', '#7048E8'];
    const randomColor = colorsList[Math.floor(Math.random() * colorsList.length)];
    dispatch(adminAddCategory({
      name: newCatName.trim(),
      icon: newCatIcon.trim() || '🧸',
      color: randomColor
    }));
    setNewCatName('');
    setNewCatIcon('🧸');
    setSuccessMsg('Category added successfully.');
    setTimeout(() => setSuccessMsg(null), 3000);
  };

  const handleApplyBulkDiscount = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bulkCat || typeof bulkPercent !== 'number') return;
    dispatch(adminApplyCategoryDiscount({
      category: bulkCat,
      percentage: bulkPercent
    }));
    setBulkCat('');
    setBulkPercent('');
    setSuccessMsg(`Applied ${bulkPercent}% discount to all products in ${bulkCat}.`);
    setTimeout(() => setSuccessMsg(null), 3000);
  };

  // Filter products by search
  const filteredProducts = products.filter((p) =>
    p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        if (activeProduct) {
          setActiveProduct({
            ...activeProduct,
            images: [reader.result as string]
          });
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleOpenAdd = () => {
    setActiveProduct({
      id: `p-${Date.now()}`,
      name: '',
      description: '',
      price: 0,
      discountPrice: 0,
      offerPercentage: 0,
      category: 'Action Figures',
      subCategory: 'Toys',
      brand: 'Sarcastic Brands',
      ageGroup: '6-8 years',
      gender: 'Unisex',
      rating: 5.0,
      reviewCount: 0,
      stock: 20,
      images: ['https://images.unsplash.com/photo-1559251606-c623743a6d76?w=600&auto=format&fit=crop&q=80'],
      colors: ['Classic Red'],
      sizes: ['Standard Size'],
      isTrending: false,
      isFeatured: false,
      isNewArrival: true,
      isBestSeller: false,
      isGift: false,
      tags: ['toy'],
      createdDate: new Date().toISOString().split('T')[0]
    });
    setEditorOpen(true);
  };

  const handleOpenEdit = (product: Product) => {
    setActiveProduct(product);
    setEditorOpen(true);
  };

  const handleDelete = (id: string) => {
    dispatch(adminDeleteProduct(id));
    setSuccessMsg('Product deleted successfully.');
    setTimeout(() => setSuccessMsg(null), 3000);
  };

  const handleEditorSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeProduct) return;

    // Check if adding or editing
    const exists = products.some((p) => p.id === activeProduct.id);

    // Calc offer percentage if missing
    const calculatedPercentage = activeProduct.price && activeProduct.discountPrice && activeProduct.price > activeProduct.discountPrice
      ? Math.round(((activeProduct.price - activeProduct.discountPrice) / activeProduct.price) * 100)
      : 0;

    const finalProduct = {
      ...activeProduct,
      offerPercentage: calculatedPercentage
    } as Product;

    if (exists) {
      dispatch(adminEditProduct(finalProduct));
      setSuccessMsg('Product details modified successfully.');
    } else {
      dispatch(adminAddProduct(finalProduct));
      setSuccessMsg('New product added to inventory.');
    }

    setEditorOpen(false);
    setActiveProduct(null);
    setTimeout(() => setSuccessMsg(null), 3000);
  };

  const handleFormChange = (field: keyof Product, value: any) => {
    if (!activeProduct) return;
    setActiveProduct({ ...activeProduct, [field]: value });
  };

  return (
    <Box>
      <Stack direction={{ xs: 'column', sm: 'row' }} justifyContent="space-between" alignItems={{ xs: 'flex-start', sm: 'center' }} spacing={2} sx={{ mb: 4 }}>
        <Typography variant="h4" sx={{ fontFamily: 'var(--font-poppins)', fontWeight: 800 }}>
          Manage Products ({products.length})
        </Typography>
        <Button variant="contained" color="primary" startIcon={<FiPlus />} onClick={handleOpenAdd} sx={{ color: '#FFF' }}>
          Add Toy Product
        </Button>
      </Stack>

      {successMsg && <Alert severity="success" sx={{ mb: 3, borderRadius: 3 }}>{successMsg}</Alert>}

      {/* Category & Bulk Discount Center */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        {/* Add Category Card */}
        <Grid item xs={12} md={6}>
          <Card sx={{ p: 3, border: '1px solid #E2E8F0', borderRadius: 4, height: '100%', boxShadow: 'none' }}>
            <Typography variant="subtitle1" sx={{ fontFamily: 'var(--font-poppins)', fontWeight: 800, mb: 2 }}>
              Add New Category
            </Typography>
            <form onSubmit={handleAddCategorySubmit}>
              <Stack direction="row" spacing={2}>
                <TextField
                  label="Category Name"
                  value={newCatName}
                  onChange={(e) => setNewCatName(e.target.value)}
                  size="small"
                  required
                  fullWidth
                />
                <TextField
                  label="Emoji Icon"
                  value={newCatIcon}
                  onChange={(e) => setNewCatIcon(e.target.value)}
                  size="small"
                  sx={{ width: 100 }}
                />
                <Button type="submit" variant="contained" color="primary" sx={{ color: '#FFF', px: 3 }}>
                  Add
                </Button>
              </Stack>
            </form>
          </Card>
        </Grid>

        {/* Bulk Discount Card */}
        <Grid item xs={12} md={6}>
          <Card sx={{ p: 3, border: '1px solid #E2E8F0', borderRadius: 4, height: '100%', boxShadow: 'none' }}>
            <Typography variant="subtitle1" sx={{ fontFamily: 'var(--font-poppins)', fontWeight: 800, mb: 2 }}>
              Category Bulk Discount
            </Typography>
            <form onSubmit={handleApplyBulkDiscount}>
              <Stack direction="row" spacing={2}>
                <FormControl fullWidth size="small">
                  <InputLabel>Category</InputLabel>
                  <Select
                    value={bulkCat}
                    label="Category"
                    onChange={(e) => setBulkCat(e.target.value)}
                    required
                  >
                    {categoriesList.map((c) => (
                      <MenuItem key={c.name} value={c.name}>{c.name}</MenuItem>
                    ))}
                  </Select>
                </FormControl>
                <TextField
                  label="Discount %"
                  type="number"
                  value={bulkPercent}
                  onChange={(e) => setBulkPercent(parseInt(e.target.value) || '')}
                  size="small"
                  required
                  fullWidth
                />
                <Button type="submit" variant="contained" color="secondary" sx={{ color: '#FFF', px: 3, whiteSpace: 'nowrap' }}>
                  Apply
                </Button>
              </Stack>
            </form>
          </Card>
        </Grid>
      </Grid>

      {/* Search Filter input */}
      <Card sx={{ p: 2, mb: 4, border: '1px solid #E2E8F0', borderRadius: 4 }}>
        <Stack direction="row" spacing={1.5} alignItems="center">
          <FiSearch color="#64748B" size={20} />
          <TextField
            placeholder="Search products by name or category..."
            variant="standard"
            fullWidth
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            slotProps={{
              input: {
                disableUnderline: true,
              },
            }}
          />
        </Stack>
      </Card>

      {/* Products Table */}
      <TableContainer component={Paper} sx={{ borderRadius: 4, border: '1px solid #E2E8F0', boxShadow: 'none' }}>
        <Table>
          <TableHead sx={{ bgcolor: '#F8FAFC' }}>
            <TableRow>
              <TableCell sx={{ fontWeight: 700 }}>Image</TableCell>
              <TableCell sx={{ fontWeight: 700 }}>Name</TableCell>
              <TableCell sx={{ fontWeight: 700 }}>Category</TableCell>
              <TableCell sx={{ fontWeight: 700 }}>Original Price</TableCell>
              <TableCell sx={{ fontWeight: 700 }}>Sale Price</TableCell>
              <TableCell sx={{ fontWeight: 700 }}>Stock Level</TableCell>
              <TableCell sx={{ fontWeight: 700, textAlign: 'center' }}>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {filteredProducts.length === 0 ? (
              <TableRow>
                <TableCell colSpan={7} sx={{ textAlign: 'center', py: 6 }}>
                  No toys match your filter search.
                </TableCell>
              </TableRow>
            ) : (
              filteredProducts.map((p) => (
                <TableRow key={p.id} hover>
                  <TableCell>
                    <Avatar variant="rounded" src={p.images[0]} sx={{ width: 44, height: 44, bgcolor: '#FEF3C7' }} />
                  </TableCell>
                  <TableCell sx={{ fontWeight: 700 }}>{p.name}</TableCell>
                  <TableCell>{p.category}</TableCell>
                  <TableCell>₹{p.price}</TableCell>
                  <TableCell sx={{ color: 'primary.main', fontWeight: 700 }}>₹{p.discountPrice}</TableCell>
                  <TableCell sx={{ fontWeight: 700, color: p.stock <= 10 ? 'error.main' : 'text.primary' }}>
                    {p.stock} units
                  </TableCell>
                  <TableCell>
                    <Stack direction="row" spacing={1} justifyContent="center">
                      <IconButton color="primary" onClick={() => handleOpenEdit(p)}>
                        <FiEdit2 size={16} />
                      </IconButton>
                      <IconButton color="error" onClick={() => handleDelete(p.id)}>
                        <FiTrash2 size={16} />
                      </IconButton>
                    </Stack>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Editor Dialog Popup */}
      <Dialog
        open={editorOpen}
        onClose={() => setEditorOpen(false)}
        maxWidth="md"
        fullWidth
        PaperProps={{ sx: { borderRadius: 4 } }}
      >
        {activeProduct && (
          <form onSubmit={handleEditorSave}>
            <DialogTitle sx={{ fontFamily: 'var(--font-poppins)', fontWeight: 800 }}>
              {products.some((p) => p.id === activeProduct.id) ? 'Edit Product Details' : 'Create New Product'}
            </DialogTitle>
            <DialogContent sx={{ p: 4 }}>
              <Grid container spacing={3}>
                <Grid item xs={12} sm={6}>
                  <Stack spacing={0.8}>
                    <Typography variant="body2" sx={{ fontWeight: 700, color: '#1E293B' }}>Product Name *</Typography>
                    <TextField
                      placeholder="e.g. Tired Developer Action Figure"
                      value={activeProduct.name}
                      onChange={(e) => handleFormChange('name', e.target.value)}
                      required
                      fullWidth
                      size="small"
                      sx={{ '& .MuiOutlinedInput-root': { borderRadius: 3 } }}
                    />
                  </Stack>
                </Grid>
                <Grid item xs={12} sm={6}>
                  <Stack spacing={0.8}>
                    <Typography variant="body2" sx={{ fontWeight: 700, color: '#1E293B' }}>Category *</Typography>
                    <Select
                      value={activeProduct.category}
                      onChange={(e) => handleFormChange('category', e.target.value)}
                      size="small"
                      fullWidth
                      sx={{ borderRadius: 3 }}
                    >
                      {categoriesList.map((c) => (
                        <MenuItem key={c.name} value={c.name}>{c.name}</MenuItem>
                      ))}
                    </Select>
                  </Stack>
                </Grid>
                <Grid item xs={12} sm={3}>
                  <Stack spacing={0.8}>
                    <Typography variant="body2" sx={{ fontWeight: 700, color: '#1E293B' }}>Original Price *</Typography>
                    <TextField
                      type="number"
                      value={activeProduct.price ?? 0}
                      onChange={(e) => {
                        const val = parseFloat(e.target.value) || 0;
                        const percentage = activeProduct.offerPercentage || 0;
                        const calculatedDiscountPrice = Math.round(val * (1 - percentage / 100));
                        setActiveProduct({
                          ...activeProduct,
                          price: val,
                          discountPrice: calculatedDiscountPrice
                        });
                      }}
                      required
                      fullWidth
                      size="small"
                      sx={{ '& .MuiOutlinedInput-root': { borderRadius: 3 } }}
                    />
                  </Stack>
                </Grid>
                <Grid item xs={12} sm={3}>
                  <Stack spacing={0.8}>
                    <Typography variant="body2" sx={{ fontWeight: 700, color: '#1E293B' }}>Discount % *</Typography>
                    <TextField
                      type="number"
                      value={activeProduct.offerPercentage ?? 0}
                      onChange={(e) => {
                        const val = parseInt(e.target.value) || 0;
                        const originalPrice = activeProduct.price || 0;
                        const calculatedDiscountPrice = Math.round(originalPrice * (1 - val / 100));
                        setActiveProduct({
                          ...activeProduct,
                          discountPrice: calculatedDiscountPrice,
                          offerPercentage: val
                        });
                      }}
                      required
                      fullWidth
                      size="small"
                      sx={{ '& .MuiOutlinedInput-root': { borderRadius: 3 } }}
                    />
                  </Stack>
                </Grid>
                <Grid item xs={12} sm={3}>
                  <Stack spacing={0.8}>
                    <Typography variant="body2" sx={{ fontWeight: 700, color: '#1E293B' }}>Discounted Price *</Typography>
                    <TextField
                      type="number"
                      value={activeProduct.discountPrice ?? 0}
                      onChange={(e) => {
                        const val = parseFloat(e.target.value) || 0;
                        const originalPrice = activeProduct.price || 0;
                        const calculatedPercentage = originalPrice > 0 ? Math.round(((originalPrice - val) / originalPrice) * 100) : 0;
                        setActiveProduct({
                          ...activeProduct,
                          discountPrice: val,
                          offerPercentage: calculatedPercentage
                        });
                      }}
                      required
                      fullWidth
                      size="small"
                      sx={{ '& .MuiOutlinedInput-root': { borderRadius: 3 } }}
                    />
                  </Stack>
                </Grid>
                <Grid item xs={12} sm={3}>
                  <Stack spacing={0.8}>
                    <Typography variant="body2" sx={{ fontWeight: 700, color: '#1E293B' }}>Inventory Stock *</Typography>
                    <TextField
                      type="number"
                      value={activeProduct.stock ?? 0}
                      onChange={(e) => handleFormChange('stock', parseInt(e.target.value) || 0)}
                      required
                      fullWidth
                      size="small"
                      sx={{ '& .MuiOutlinedInput-root': { borderRadius: 3 } }}
                    />
                  </Stack>
                </Grid>
                <Grid item xs={12} sm={4}>
                  <Stack spacing={0.8}>
                    <Typography variant="body2" sx={{ fontWeight: 700, color: '#1E293B' }}>Brand Name *</Typography>
                    <TextField
                      placeholder="e.g. Sarcastic Brands"
                      value={activeProduct.brand}
                      onChange={(e) => handleFormChange('brand', e.target.value)}
                      required
                      fullWidth
                      size="small"
                      sx={{ '& .MuiOutlinedInput-root': { borderRadius: 3 } }}
                    />
                  </Stack>
                </Grid>
                <Grid item xs={12} sm={4}>
                  <Stack spacing={0.8}>
                    <Typography variant="body2" sx={{ fontWeight: 700, color: '#1E293B' }}>Age Group *</Typography>
                    <Select
                      value={activeProduct.ageGroup}
                      onChange={(e) => handleFormChange('ageGroup', e.target.value)}
                      size="small"
                      fullWidth
                      sx={{ borderRadius: 3 }}
                    >
                      <MenuItem value="0-2 years">0-2 years</MenuItem>
                      <MenuItem value="3-5 years">3-5 years</MenuItem>
                      <MenuItem value="6-8 years">6-8 years</MenuItem>
                      <MenuItem value="9+ years">9+ years</MenuItem>
                    </Select>
                  </Stack>
                </Grid>
                <Grid item xs={12} sm={4}>
                  <Stack spacing={0.8}>
                    <Typography variant="body2" sx={{ fontWeight: 700, color: '#1E293B' }}>Gender Suitability *</Typography>
                    <Select
                      value={activeProduct.gender}
                      onChange={(e) => handleFormChange('gender', e.target.value)}
                      size="small"
                      fullWidth
                      sx={{ borderRadius: 3 }}
                    >
                      <MenuItem value="Boys">Boys</MenuItem>
                      <MenuItem value="Girls">Girls</MenuItem>
                      <MenuItem value="Unisex">Unisex</MenuItem>
                    </Select>
                  </Stack>
                </Grid>
                <Grid item xs={12}>
                  <Stack spacing={0.8}>
                    <Typography variant="body2" sx={{ fontWeight: 700, color: '#1E293B' }}>Product Image *</Typography>
                    <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} alignItems="center">
                      <TextField
                        placeholder="https://images.unsplash.com/..."
                        value={activeProduct.images ? activeProduct.images[0] : ''}
                        onChange={(e) => handleFormChange('images', [e.target.value])}
                        required
                        fullWidth
                        size="small"
                        sx={{ '& .MuiOutlinedInput-root': { borderRadius: 3 } }}
                      />
                      <Button
                        variant="outlined"
                        component="label"
                        startIcon={<FiUpload />}
                        sx={{
                          borderColor: '#FF7A00',
                          color: '#FF7A00',
                          textTransform: 'none',
                          fontWeight: 700,
                          height: 40,
                          whiteSpace: 'nowrap',
                          borderRadius: 3,
                          px: 3,
                          '&:hover': {
                            borderColor: '#FF7A00',
                            bgcolor: 'rgba(255,122,0,0.05)',
                          },
                        }}
                      >
                        Upload Image
                        <input
                          type="file"
                          accept="image/*"
                          hidden
                          onChange={handleImageUpload}
                        />
                      </Button>
                    </Stack>
                  </Stack>
                </Grid>
                <Grid item xs={12}>
                  <Stack spacing={0.8}>
                    <Typography variant="body2" sx={{ fontWeight: 700, color: '#1E293B' }}>Description Details *</Typography>
                    <TextField
                      placeholder="Enter product description..."
                      value={activeProduct.description}
                      onChange={(e) => handleFormChange('description', e.target.value)}
                      required
                      fullWidth
                      multiline
                      rows={4}
                      size="small"
                      sx={{ '& .MuiOutlinedInput-root': { borderRadius: 3 } }}
                    />
                  </Stack>
                </Grid>
              </Grid>
            </DialogContent>
            <DialogActions sx={{ px: 4, pb: 4 }}>
              <Button onClick={() => setEditorOpen(false)} variant="text" color="inherit">Cancel</Button>
              <Button type="submit" variant="contained" color="primary" sx={{ color: '#FFF' }}>Save Product</Button>
            </DialogActions>
          </form>
        )}
      </Dialog>
    </Box>
  );
}
