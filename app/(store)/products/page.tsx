// @ts-nocheck
'use client';

import React, { useState, useMemo, useEffect } from 'react';
import {
  Box,
  Container,
  Typography,
  Stack,
  TextField,
  FormControl,
  Select,
  InputLabel,
  Slider,
  Checkbox,
  FormControlLabel,
  RadioGroup,
  Radio,
  Rating,
  FormGroup,
  Button,
  IconButton,
  Pagination,
  Card,
  CardMedia,
  CardContent,
  Chip,
} from '@mui/material';
import Grid from '@mui/material/Grid';
import { FiGrid, FiList, FiFilter, FiX, FiShoppingBag, FiHeart, FiCheck } from 'react-icons/fi';
import { useSearchParams, useRouter } from 'next/navigation';
import ProductCard from '@/components/products/ProductCard';
import { useSelector } from 'react-redux';
import { RootState } from '@/store';
import { Product } from '@/types';
import { categories as mockCategories } from '@/services/mockData';
import Link from 'next/link';
import { useCart } from '@/hooks/useCart';
import { useWishlist } from '@/hooks/useWishlist';

const AGE_GROUPS = ['0-2 years', '3-5 years', '6-8 years', '9+ years'];
const GENDERS = ['Boys', 'Girls', 'Unisex'];
const BRANDS = ['DevToys', 'Sigh & Cuddle', 'Reality Check', 'GreenThumb', 'Sarcastic Brands', 'OldSchool'];

export default function ProductsPage() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const { products, categories } = useSelector((state: RootState) => state.admin);
  const categoriesList = categories && categories.length > 0 ? categories : mockCategories;

  // Search parameters from header
  const initialSearch = searchParams.get('search') || '';
  const initialCategory = searchParams.get('category') || '';
  const initialSort = searchParams.get('sort') || 'Newest';

  // Filter States
  const [search, setSearch] = useState(initialSearch);
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [priceRange, setPriceRange] = useState<number[]>([0, 10000]);
  const [selectedAge, setSelectedAge] = useState<string>('');
  const [selectedGender, setSelectedGender] = useState<string>('');
  const [selectedBrand, setSelectedBrand] = useState<string>('');
  const [onlyInStock, setOnlyInStock] = useState(false);
  const [minRating, setMinRating] = useState<number | null>(null);
  const [sortBy, setSortBy] = useState(initialSort);

  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [page, setPage] = useState(1);
  const itemsPerPage = 6;



  // Synchronization with Search Parameters
  useEffect(() => {
    setSearch(searchParams.get('search') || '');
  }, [searchParams]);

  // Sync Category from Header
  useEffect(() => {
    setSelectedCategory(searchParams.get('category') || '');
  }, [searchParams]);

  // Reset Filters
  const handleResetFilters = () => {
    setSearch('');
    setSelectedCategory('');
    setPriceRange([0, 10000]);
    setSelectedAge('');
    setSelectedGender('');
    setSelectedBrand('');
    setOnlyInStock(false);
    setMinRating(null);
    setSortBy('Newest');
    setPage(1);
    router.push('/products');
  };

  // Filter Products
  const filteredProducts = useMemo(() => {
    let result = [...products];

    // Search query filter
    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.tags.some((t) => t.toLowerCase().includes(q))
      );
    }

    // Category filter
    if (selectedCategory) {
      result = result.filter((p) => p.category === selectedCategory);
    }

    // Price filter
    result = result.filter((p) => p.discountPrice >= priceRange[0] && p.discountPrice <= priceRange[1]);

    // Age filter
    if (selectedAge) {
      result = result.filter((p) => p.ageGroup === selectedAge);
    }

    // Gender filter
    if (selectedGender) {
      result = result.filter((p) => p.gender === selectedGender);
    }

    // Brand filter
    if (selectedBrand) {
      result = result.filter((p) => p.brand === selectedBrand);
    }

    // In Stock filter
    if (onlyInStock) {
      result = result.filter((p) => p.stock > 0);
    }

    // Rating filter
    if (minRating !== null) {
      result = result.filter((p) => p.rating >= minRating);
    }

    // Sorting
    if (sortBy === 'Newest') {
      result.sort((a, b) => new Date(b.createdDate).getTime() - new Date(a.createdDate).getTime());
    } else if (sortBy === 'Price Low-High') {
      result.sort((a, b) => a.discountPrice - b.discountPrice);
    } else if (sortBy === 'Price High-Low') {
      result.sort((a, b) => b.discountPrice - a.discountPrice);
    } else if (sortBy === 'Popularity') {
      result.sort((a, b) => b.reviewCount - a.reviewCount);
    } else if (sortBy === 'Best Selling') {
      result.sort((a, b) => (b.isBestSeller ? 1 : 0) - (a.isBestSeller ? 1 : 0));
    }

    return result;
  }, [search, selectedCategory, priceRange, selectedAge, selectedGender, selectedBrand, onlyInStock, minRating, sortBy]);

  // Paginated Products
  const paginatedProducts = useMemo(() => {
    const start = (page - 1) * itemsPerPage;
    return filteredProducts.slice(start, start + itemsPerPage);
  }, [filteredProducts, page]);

  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);

  return (
    <Container maxWidth="lg" sx={{ py: 6 }}>
      {/* Header Info */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h3" sx={{ fontFamily: 'var(--font-poppins)', fontWeight: 800, mb: 1 }}>
          The Sarcastic Toy Store
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
          Showing {filteredProducts.length} unique toys that fit your search parameters.
        </Typography>
      </Box>

      <Box
        sx={{
          display: 'flex',
          flexDirection: { xs: 'column', md: 'row' },
          gap: 4,
          alignItems: 'flex-start',
          width: '100%',
        }}
      >
        {/* Sidebar Filters */}
        <Box sx={{ width: { xs: '100%', md: '280px' }, flexShrink: 0, position: 'sticky', top: 100 }}>
          <Card sx={{ p: 3, border: '1px solid #E2E8F0', borderRadius: 4, position: 'sticky', top: 100 }}>
            <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 3 }}>
              <Typography variant="subtitle1" sx={{ fontFamily: 'var(--font-poppins)', fontWeight: 700, display: 'flex', alignItems: 'center', gap: 1 }}>
                <FiFilter color="#FF7A00" /> Filters
              </Typography>
              <Button size="small" onClick={handleResetFilters} sx={{ fontWeight: 600 }}>
                Reset All
              </Button>
            </Stack>

            <Stack spacing={3}>
              {/* Live search */}
              <TextField
                label="Search Keywords"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                variant="outlined"
                size="small"
                fullWidth
              />

              {/* Categories */}
              <FormControl fullWidth size="small">
                <InputLabel htmlFor="select-category" shrink sx={{ bgcolor: '#FFFFFF', px: 0.8, ml: -0.5 }}>Category</InputLabel>
                <Select
                  native
                  value={selectedCategory}
                  label="Category"
                  inputProps={{
                    name: 'category',
                    id: 'select-category',
                  }}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                >
                  <option value="">All Categories</option>
                  {categoriesList.map((c) => (
                    <option key={c.name} value={c.name}>{c.name}</option>
                  ))}
                </Select>
              </FormControl>

              {/* Price Slider */}
              <Box>
                <Typography variant="body2" sx={{ fontWeight: 700, mb: 1 }}>
                  Price Range (₹{new Intl.NumberFormat('en-IN').format(priceRange[0])} - ₹{new Intl.NumberFormat('en-IN').format(priceRange[1])})
                </Typography>
                <Slider
                  value={priceRange}
                  onChange={(_, val) => setPriceRange(val as number[])}
                  valueLabelDisplay="auto"
                  min={0}
                  max={10000}
                  step={100}
                  sx={{ color: 'primary.main' }}
                />
              </Box>

              {/* Age Group */}
              <FormControl fullWidth size="small">
                <InputLabel htmlFor="select-age" shrink sx={{ bgcolor: '#FFFFFF', px: 0.8, ml: -0.5 }}>Age Group</InputLabel>
                <Select
                  native
                  value={selectedAge}
                  label="Age Group"
                  inputProps={{
                    name: 'age',
                    id: 'select-age',
                  }}
                  onChange={(e) => setSelectedAge(e.target.value)}
                >
                  <option value="">All Ages</option>
                  {AGE_GROUPS.map((age) => (
                    <option key={age} value={age}>{age}</option>
                  ))}
                </Select>
              </FormControl>

              {/* Gender */}
              <Box>
                <Typography variant="body2" sx={{ fontWeight: 700, mb: 1 }}>Gender Suitability</Typography>
                <RadioGroup value={selectedGender} onChange={(e) => setSelectedGender(e.target.value)}>
                  <FormControlLabel value="" control={<Radio size="small" />} label="All Genders" />
                  {GENDERS.map((g) => (
                    <FormControlLabel key={g} value={g} control={<Radio size="small" />} label={g} />
                  ))}
                </RadioGroup>
              </Box>

              {/* Brands */}
              <FormControl fullWidth size="small">
                <InputLabel htmlFor="select-brand" shrink sx={{ bgcolor: '#FFFFFF', px: 0.8, ml: -0.5 }}>Brand</InputLabel>
                <Select
                  native
                  value={selectedBrand}
                  label="Brand"
                  inputProps={{
                    name: 'brand',
                    id: 'select-brand',
                  }}
                  onChange={(e) => setSelectedBrand(e.target.value)}
                >
                  <option value="">All Brands</option>
                  {BRANDS.map((b) => (
                    <option key={b} value={b}>{b}</option>
                  ))}
                </Select>
              </FormControl>

              {/* Stock Status */}
              <FormGroup>
                <FormControlLabel
                  control={<Checkbox checked={onlyInStock} onChange={(e) => setOnlyInStock(e.target.checked)} size="small" />}
                  label="Only In Stock"
                />
              </FormGroup>

              {/* Minimum Rating */}
              <Box>
                <Typography variant="body2" sx={{ fontWeight: 700, mb: 1 }}>Minimum Rating</Typography>
                <Stack spacing={1}>
                  {[5, 4, 3, 2].map((rating) => (
                    <Button
                      key={rating}
                      variant={minRating === rating ? 'contained' : 'outlined'}
                      size="small"
                      onClick={() => setMinRating(minRating === rating ? null : rating)}
                      sx={{
                        justifyContent: 'flex-start',
                        borderRadius: 3,
                        color: minRating === rating ? '#FFF' : 'text.primary',
                        borderColor: '#E2E8F0'
                      }}
                    >
                      <Rating value={rating} readOnly size="small" sx={{ mr: 1 }} />
                      <Typography variant="caption" sx={{ fontWeight: 600 }}>& Up</Typography>
                    </Button>
                  ))}
                </Stack>
              </Box>
            </Stack>
          </Card>
        </Box>

        {/* Product Grid and Sorting */}
        <Box sx={{ flexGrow: 1, minWidth: 0 }}>
          {/* Top Sort Filter Header */}
          <Card sx={{ p: 2, mb: 4, display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 2, border: '1px solid #E2E8F0', borderRadius: 4 }}>
            <Stack direction="row" spacing={1} alignItems="center">
              <IconButton onClick={() => setViewMode('grid')} color={viewMode === 'grid' ? 'primary' : 'default'}>
                <FiGrid />
              </IconButton>
              <IconButton onClick={() => setViewMode('list')} color={viewMode === 'list' ? 'primary' : 'default'}>
                <FiList />
              </IconButton>
              <Typography variant="body2" sx={{ color: 'text.secondary', pl: 1 }}>
                Showing {filteredProducts.length === 0 ? 0 : (page - 1) * itemsPerPage + 1} - {Math.min(page * itemsPerPage, filteredProducts.length)} of {filteredProducts.length} items
              </Typography>
            </Stack>

            <FormControl size="small" sx={{ minWidth: 160 }}>
              <InputLabel htmlFor="select-sort-by" shrink sx={{ bgcolor: '#FFFFFF', px: 0.8, ml: -0.5 }}>Sort By</InputLabel>
              <Select
                native
                value={sortBy}
                label="Sort By"
                inputProps={{
                  name: 'sortBy',
                  id: 'select-sort-by',
                }}
                onChange={(e) => setSortBy(e.target.value)}
              >
                <option value="Newest">Newest Arrivals</option>
                <option value="Price Low-High">Price: Low to High</option>
                <option value="Price High-Low">Price: High to Low</option>
                <option value="Popularity">Popularity</option>
                <option value="Best Selling">Best Selling</option>
              </Select>
            </FormControl>
          </Card>

          {/* Product Items Display */}
          {filteredProducts.length === 0 ? (
            <Box sx={{ py: 12, textAlign: 'center' }}>
              <Typography variant="h4" sx={{ mb: 2 }}>🕵️‍♂️</Typography>
              <Typography variant="h6" sx={{ fontFamily: 'var(--font-poppins)', fontWeight: 700, mb: 1 }}>
                No toys found matching filters!
              </Typography>
              <Typography variant="body2" sx={{ color: 'text.secondary', mb: 3 }}>
                "We searched everywhere, even under the developer's bed. Nothing matched."
              </Typography>
              <Button variant="contained" onClick={handleResetFilters} sx={{ color: '#FFF' }}>
                Clear All Filters
              </Button>
            </Box>
          ) : viewMode === 'grid' ? (
            <Box
              sx={{
                display: 'grid',
                gridTemplateColumns: {
                  xs: '1fr',
                  sm: 'repeat(2, 1fr)',
                  md: 'repeat(3, 1fr)',
                },
                gap: 3,
                width: '100%',
              }}
            >
              {paginatedProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </Box>
          ) : (
            <Stack spacing={3.5}>
              {paginatedProducts.map((product) => (
                <ListProductCard key={product.id} product={product} />
              ))}
            </Stack>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <Box sx={{ display: 'flex', justifyContent: 'center', mt: 6 }}>
              <Pagination
                count={totalPages}
                page={page}
                onChange={(_, val) => { setPage(val); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                color="primary"
                size="large"
              />
            </Box>
          )}
        </Box>
      </Box>
    </Container>
  );
}

// Custom List View card layout
function ListProductCard({ product }: { product: Product }) {
  const { addToCart } = useCart();
  const { toggleWishlist, isWishlisted } = useWishlist();
  const [isAdded, setIsAdded] = useState(false);

  const isFavorite = isWishlisted(product.id);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    addToCart(product, 1, product.colors[0], product.sizes[0]);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
  };

  return (
    <Card sx={{ display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, border: '1px solid #E2E8F0', borderRadius: 4, overflow: 'hidden' }}>
      <Box sx={{ position: 'relative', width: { xs: '100%', sm: 220 }, height: 220, bgcolor: '#FEF3C7' }}>
        <img
          src={product.images[0]}
          alt={product.name}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
        {product.offerPercentage > 0 && (
          <Chip
            label={`${product.offerPercentage}% OFF`}
            size="small"
            sx={{ position: 'absolute', top: 12, left: 12, bgcolor: '#FF7A00', color: '#FFF', fontWeight: 700, borderRadius: 2 }}
          />
        )}
      </Box>

      <CardContent sx={{ flex: 1, p: 3, display: 'flex', flexDirection: 'column' }}>
        <Stack direction="row" justifyContent="space-between" alignItems="flex-start" sx={{ mb: 1 }}>
          <Box>
            <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 600, textTransform: 'uppercase' }}>
              {product.category}
            </Typography>
            <Link href={`/products/${product.id}`} passHref style={{ textDecoration: 'none', color: 'inherit' }}>
              <Typography variant="h6" sx={{ fontFamily: 'var(--font-poppins)', fontWeight: 800, '&:hover': { color: 'primary.main' } }}>
                {product.name}
              </Typography>
            </Link>
          </Box>

          <IconButton onClick={() => toggleWishlist(product)} sx={{ color: isFavorite ? '#E03131' : 'text.secondary' }}>
            <FiHeart size={18} fill={isFavorite ? '#E03131' : 'transparent'} />
          </IconButton>
        </Stack>

        <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 1.5 }}>
          <Rating value={product.rating} readOnly size="small" precision={0.1} />
          <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 600 }}>({product.reviewCount})</Typography>
        </Stack>

        <Typography variant="body2" sx={{ color: 'text.secondary', mb: 2, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
          {product.description}
        </Typography>

        <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mt: 'auto' }}>
          <Stack direction="row" spacing={1} alignItems="baseline">
            <Typography sx={{ fontWeight: 800, fontSize: '1.25rem', color: 'primary.main' }}>
              ${product.discountPrice}
            </Typography>
            {product.price > product.discountPrice && (
              <Typography variant="body2" sx={{ textDecoration: 'line-through', color: 'text.secondary' }}>
                ${product.price}
              </Typography>
            )}
          </Stack>

          <Button
            variant="contained"
            color={isAdded ? 'success' : 'primary'}
            disabled={product.stock === 0}
            onClick={handleAddToCart}
            startIcon={isAdded ? <FiCheck /> : <FiShoppingBag />}
            sx={{ color: '#FFF' }}
          >
            {isAdded ? 'Added' : 'Add to Bag'}
          </Button>
        </Stack>
      </CardContent>
    </Card>
  );
}
