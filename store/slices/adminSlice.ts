import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Product, Coupon } from '@/types';
import { mockProducts, mockCoupons } from '@/services/mockData';

interface Category {
  name: string;
  icon: string;
  color: string;
}

interface AdminState {
  products: Product[];
  coupons: Coupon[];
  categories: Category[];
}

const initialState: AdminState = {
  products: mockProducts,
  coupons: mockCoupons,
  categories: [
    { name: 'Action Figures', icon: '🤖', color: '#FF7A00' },
    { name: 'Remote Cars', icon: '🚗', color: '#FFD54A' },
    { name: 'Educational Toys', icon: '🧠', color: '#3BC9DB' },
    { name: 'Soft Toys', icon: '🧸', color: '#E03131' },
    { name: 'Board Games', icon: '🎲', color: '#9C36B5' },
    { name: 'Puzzles', icon: '🧩', color: '#0CA678' },
    { name: 'Baby Toys', icon: '🍼', color: '#F76707' },
    { name: 'Gift Items', icon: '🎁', color: '#37B24D' },
    { name: 'School Accessories', icon: '🎒', color: '#1C7ED6' },
    { name: 'Collectibles', icon: '🏆', color: '#7048E8' }
  ],
};

const adminSlice = createSlice({
  name: 'admin',
  initialState,
  reducers: {
    adminAddProduct(state, action: PayloadAction<Product>) {
      state.products.unshift(action.payload);
    },
    adminEditProduct(state, action: PayloadAction<Product>) {
      const idx = state.products.findIndex((p) => p.id === action.payload.id);
      if (idx > -1) {
        state.products[idx] = action.payload;
      }
    },
    adminDeleteProduct(state, action: PayloadAction<string>) {
      state.products = state.products.filter((p) => p.id !== action.payload);
    },
    adminAddCoupon(state, action: PayloadAction<Coupon>) {
      state.coupons.unshift(action.payload);
    },
    adminDeleteCoupon(state, action: PayloadAction<string>) {
      state.coupons = state.coupons.filter((c) => c.code !== action.payload);
    },
    adminAddCategory(state, action: PayloadAction<Category>) {
      if (!state.categories) {
        state.categories = [
          { name: 'Action Figures', icon: '🤖', color: '#FF7A00' },
          { name: 'Remote Cars', icon: '🚗', color: '#FFD54A' },
          { name: 'Educational Toys', icon: '🧠', color: '#3BC9DB' },
          { name: 'Soft Toys', icon: '🧸', color: '#E03131' },
          { name: 'Board Games', icon: '🎲', color: '#9C36B5' },
          { name: 'Puzzles', icon: '🧩', color: '#0CA678' },
          { name: 'Baby Toys', icon: '🍼', color: '#F76707' },
          { name: 'Gift Items', icon: '🎁', color: '#37B24D' },
          { name: 'School Accessories', icon: '🎒', color: '#1C7ED6' },
          { name: 'Collectibles', icon: '🏆', color: '#7048E8' }
        ];
      }
      const exists = state.categories.some(c => c.name.toLowerCase() === action.payload.name.toLowerCase());
      if (!exists) {
        state.categories.push(action.payload);
      }
    },
    adminApplyCategoryDiscount(state, action: PayloadAction<{ category: string; percentage: number }>) {
      const { category, percentage } = action.payload;
      state.products = state.products.map((p) => {
        if (p.category === category) {
          const discountPrice = Math.round(p.price * (1 - percentage / 100));
          return {
            ...p,
            discountPrice,
            offerPercentage: percentage
          };
        }
        return p;
      });
    },
    adminResetInventory(state) {
      state.products = mockProducts;
      state.coupons = mockCoupons;
    }
  }
});

export const {
  adminAddProduct,
  adminEditProduct,
  adminDeleteProduct,
  adminAddCoupon,
  adminDeleteCoupon,
  adminAddCategory,
  adminApplyCategoryDiscount,
  adminResetInventory
} = adminSlice.actions;

export default adminSlice.reducer;
