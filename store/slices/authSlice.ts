import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { User, Address } from '@/types';

interface AuthState {
  user: User | null;
  isLoggedIn: boolean;
  loading: boolean;
  error: string | null;
}

const initialState: AuthState = {
  user: {
    name: 'Jane Doe',
    email: 'jane@example.com',
    phone: '+1 234 567 8900',
    addresses: [
      {
        name: 'Jane Doe',
        street: '123 Funland Ave, Carousel Suite 10',
        city: 'Toytown',
        state: 'CA',
        zipCode: '90210',
        phone: '+1 234 567 8900',
        email: 'jane@example.com'
      }
    ]
  },
  isLoggedIn: true, // Default to true for ease of development/demo
  loading: false,
  error: null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    loginStart(state) {
      state.loading = true;
      state.error = null;
    },
    loginSuccess(state, action: PayloadAction<User>) {
      state.user = action.payload;
      state.isLoggedIn = true;
      state.loading = false;
    },
    loginFailure(state, action: PayloadAction<string>) {
      state.error = action.payload;
      state.loading = false;
    },
    logout(state) {
      state.user = null;
      state.isLoggedIn = false;
    },
    addAddress(state, action: PayloadAction<Address>) {
      if (state.user) {
        state.user.addresses.push(action.payload);
      }
    },
    removeAddress(state, action: PayloadAction<number>) {
      if (state.user) {
        state.user.addresses = state.user.addresses.filter((_, idx) => idx !== action.payload);
      }
    },
    updateProfile(state, action: PayloadAction<Partial<User>>) {
      if (state.user) {
        state.user = { ...state.user, ...action.payload };
      }
    }
  },
});

export const {
  loginStart,
  loginSuccess,
  loginFailure,
  logout,
  addAddress,
  removeAddress,
  updateProfile
} = authSlice.actions;

export default authSlice.reducer;
