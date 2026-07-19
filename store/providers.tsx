'use client';

import React, { useEffect } from 'react';
import { Provider, useDispatch, useSelector } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { store, persistor, RootState } from './index';
import { adminResetInventory } from './slices/adminSlice';
import theme from '@/theme';

function AppInitializer({ children }: { children: React.ReactNode }) {
  const dispatch = useDispatch();
  const { products } = useSelector((state: RootState) => state.admin);

  useEffect(() => {
    // Automatically reset old local storage data if it contains the USD price model (e.g. price < 200)
    if (products && products.some((p) => p.price < 200)) {
      dispatch(adminResetInventory());
    }
  }, [products, dispatch]);

  return <>{children}</>;
}

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <AppInitializer>
          <ThemeProvider theme={theme}>
            <CssBaseline />
            {children}
          </ThemeProvider>
        </AppInitializer>
      </PersistGate>
    </Provider>
  );
}
