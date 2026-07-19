import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@/store';
import {
  addToCart as addToCartAction,
  incrementQuantity as incrementQuantityAction,
  decrementQuantity as decrementQuantityAction,
  removeFromCart as removeFromCartAction,
  applyCoupon as applyCouponAction,
  clearCart as clearCartAction,
} from '@/store/slices/cartSlice';
import { CartItem, Product, Coupon } from '@/types';

export function useCart() {
  const dispatch = useDispatch();
  const cart = useSelector((state: RootState) => state.cart);
  const items = cart.items;
  const coupon = cart.coupon;
  const shippingCharge = cart.shippingCharge;
  const taxRate = cart.taxRate;

  // Calculate pricing
  const subtotal = items.reduce((sum, item) => sum + item.product.discountPrice * item.quantity, 0);

  let discount = 0;
  if (coupon) {
    if (coupon.discountType === 'percentage') {
      discount = subtotal * (coupon.value / 100);
    } else if (coupon.discountType === 'fixed') {
      discount = coupon.value;
    }
  }

  // If subtotal is 0, shipping should be 0. Otherwise, free shipping above ₹1500.
  const shipping = subtotal > 1500 || subtotal === 0 ? 0 : shippingCharge;
  const tax = (subtotal - discount) * taxRate;
  const grandTotal = Math.max(0, subtotal - discount + shipping + tax);

  const addToCart = (product: Product, quantity = 1, color?: string, size?: string) => {
    dispatch(addToCartAction({ product, quantity, selectedColor: color, selectedSize: size }));
  };

  const incrementQty = (id: string, color?: string, size?: string) => {
    dispatch(incrementQuantityAction({ id, color, size }));
  };

  const decrementQty = (id: string, color?: string, size?: string) => {
    dispatch(decrementQuantityAction({ id, color, size }));
  };

  const removeFromCart = (id: string, color?: string, size?: string) => {
    dispatch(removeFromCartAction({ id, color, size }));
  };

  const applyCoupon = (coupon: Coupon | null) => {
    dispatch(applyCouponAction(coupon));
  };

  const clearCart = () => {
    dispatch(clearCartAction());
  };

  return {
    items,
    coupon,
    subtotal,
    discount,
    shipping,
    tax,
    grandTotal,
    addToCart,
    incrementQty,
    decrementQty,
    removeFromCart,
    applyCoupon,
    clearCart,
  };
}
