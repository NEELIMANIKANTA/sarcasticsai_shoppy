import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Order } from '@/types';

interface OrderState {
  orders: Order[];
}

const initialState: OrderState = {
  orders: [
    {
      id: 'SS-98765',
      items: [
        {
          product: {
            id: '1',
            name: 'Tired Developer Action Figure',
            description: 'Comes with a tiny coffee mug, a miniature glowing laptop, and three existential crisis speech bubbles.',
            price: 39.99,
            discountPrice: 29.99,
            offerPercentage: 25,
            category: 'Action Figures',
            subCategory: 'Tech Life',
            brand: 'DevToys',
            ageGroup: '9+ years',
            gender: 'Unisex',
            rating: 4.8,
            reviewCount: 142,
            stock: 12,
            images: [
              'https://images.unsplash.com/photo-1559251606-c623743a6d76?w=600&auto=format&fit=crop&q=80'
            ],
            colors: ['Classic Denim'],
            sizes: ['Standard 6"'],
            isTrending: true,
            isFeatured: true,
            isNewArrival: false,
            isBestSeller: true,
            isGift: true,
            tags: ['developer', 'action figure'],
            createdDate: '2026-01-10'
          },
          quantity: 1,
          selectedColor: 'Classic Denim',
          selectedSize: 'Standard 6"'
        },
        {
          product: {
            id: '7',
            name: 'Huggable Sarcastic Cactus Plush',
            description: 'This cute little plush cactus is made with the softest hypoallergenic fleece.',
            price: 24.99,
            discountPrice: 19.99,
            offerPercentage: 20,
            category: 'Soft Toys',
            subCategory: 'Desert Friends',
            brand: 'Sigh & Cuddle',
            ageGroup: '3-5 years',
            gender: 'Unisex',
            rating: 4.7,
            reviewCount: 110,
            stock: 30,
            images: [
              'https://images.unsplash.com/photo-1559251606-c623743a6d76?w=600&auto=format&fit=crop&q=80'
            ],
            colors: ['Mint Green'],
            sizes: ['10 inch'],
            isTrending: true,
            isFeatured: false,
            isNewArrival: false,
            isBestSeller: true,
            isGift: true,
            tags: ['cactus', 'plush'],
            createdDate: '2025-10-05'
          },
          quantity: 2,
          selectedColor: 'Mint Green',
          selectedSize: '10 inch'
        }
      ],
      shippingAddress: {
        name: 'Jane Doe',
        street: '123 Funland Ave, Carousel Suite 10',
        city: 'Toytown',
        state: 'CA',
        zipCode: '90210',
        phone: '+1 234 567 8900',
        email: 'jane@example.com'
      },
      paymentMethod: 'Credit Card',
      subtotal: 69.97,
      tax: 5.60,
      shipping: 0,
      discount: 7.00,
      grandTotal: 68.57,
      status: 'Shipped',
      orderDate: '2026-07-18T10:00:00.000Z',
      expectedDeliveryDate: '2026-07-22'
    }
  ]
};

const orderSlice = createSlice({
  name: 'orders',
  initialState,
  reducers: {
    placeOrder(state, action: PayloadAction<Order>) {
      state.orders.unshift(action.payload);
    },
    updateOrderStatus(state, action: PayloadAction<{ orderId: string; status: Order['status'] }>) {
      const order = state.orders.find((o) => o.id === action.payload.orderId);
      if (order) {
        order.status = action.payload.status;
      }
    }
  }
});

export const { placeOrder, updateOrderStatus } = orderSlice.actions;
export default orderSlice.reducer;
