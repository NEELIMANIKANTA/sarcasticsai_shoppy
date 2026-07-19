import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { CartItem, Coupon } from '@/types';

interface CartState {
  items: CartItem[];
  coupon: Coupon | null;
  shippingCharge: number;
  taxRate: number;
}

const initialState: CartState = {
  items: [],
  coupon: null,
  shippingCharge: 150, // Default shipping charge in INR
  taxRate: 0.08, // 8% sales tax
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart(state, action: PayloadAction<CartItem>) {
      const { product, quantity, selectedColor, selectedSize } = action.payload;
      const existingIndex = state.items.findIndex(
        (item) =>
          item.product.id === product.id &&
          item.selectedColor === selectedColor &&
          item.selectedSize === selectedSize
      );

      if (existingIndex > -1) {
        state.items[existingIndex].quantity += quantity;
      } else {
        state.items.push(action.payload);
      }
    },
    incrementQuantity(state, action: PayloadAction<{ id: string; color?: string; size?: string }>) {
      const { id, color, size } = action.payload;
      const item = state.items.find(
        (item) =>
          item.product.id === id &&
          item.selectedColor === color &&
          item.selectedSize === size
      );
      if (item) {
        item.quantity += 1;
      }
    },
    decrementQuantity(state, action: PayloadAction<{ id: string; color?: string; size?: string }>) {
      const { id, color, size } = action.payload;
      const item = state.items.find(
        (item) =>
          item.product.id === id &&
          item.selectedColor === color &&
          item.selectedSize === size
      );
      if (item && item.quantity > 1) {
        item.quantity -= 1;
      }
    },
    removeFromCart(state, action: PayloadAction<{ id: string; color?: string; size?: string }>) {
      const { id, color, size } = action.payload;
      state.items = state.items.filter(
        (item) =>
          !(
            item.product.id === id &&
            item.selectedColor === color &&
            item.selectedSize === size
          )
      );
    },
    applyCoupon(state, action: PayloadAction<Coupon | null>) {
      state.coupon = action.payload;
    },
    clearCart(state) {
      state.items = [];
      state.coupon = null;
    },
  },
});

export const {
  addToCart,
  incrementQuantity,
  decrementQuantity,
  removeFromCart,
  applyCoupon,
  clearCart,
} = cartSlice.actions;

export default cartSlice.reducer;
